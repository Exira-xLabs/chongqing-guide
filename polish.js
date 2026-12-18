/* Final craft layer, shared by all three pages.
   Every feature checks its ground before acting and stays silent when the
   underlying page structure is not found. No page errors on any page. */
(() => {
  'use strict';
  const city = document.body.dataset.city;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileMQ = matchMedia('(max-width: 760px)');
  const data = city === 'chongqing' ? window.TRIP : city === 'chengdu' ? window.CHENGDU : null;
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------- one shared lightbox for every photo in the guide ---------- */
  const PHOTO_HOSTS = '.stop-photo, .cd-photo, .bonus-photo, .swap-cover, .rooftop-option';
  const PHOTO_IMGS = '.stop-photo img, .cd-photo img, .bonus-photo img, .swap-cover img, .rooftop-option img';
  let box, lbImg, lbTitle, lbMeta, lbCount, lastFocus = null;
  let gallery = [], galleryAt = 0;

  function buildLightbox() {
    box = document.createElement('dialog');
    box.id = 'lightbox';
    box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML =
      '<div class="lb-stage"><div class="lb-figure"><img alt=""></div>' +
      '<button class="lb-arrow lb-prev" type="button" aria-label="Previous photo">‹</button>' +
      '<button class="lb-arrow lb-next" type="button" aria-label="Next photo">›</button>' +
      '<button class="lb-close" type="button" aria-label="Close photo viewer">✕</button>' +
      '<span class="lb-hint">SWIPE OR USE ← →</span></div>' +
      '<div class="lb-caption"><div class="lb-text"><strong></strong><span></span></div>' +
      '<span class="lb-count"></span></div>';
    document.body.append(box);
    lbImg = box.querySelector('img');
    lbTitle = box.querySelector('.lb-text strong');
    lbMeta = box.querySelector('.lb-text span');
    lbCount = box.querySelector('.lb-count');
    box.querySelector('.lb-close').addEventListener('click', () => box.close());
    box.querySelector('.lb-prev').addEventListener('click', () => step(-1));
    box.querySelector('.lb-next').addEventListener('click', () => step(1));
    box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('lb-stage') || e.target.classList.contains('lb-figure')) box.close(); });
    box.addEventListener('close', () => { if (lastFocus) { lastFocus.focus(); lastFocus = null; } });
    box.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
    // swipe between photos on touch screens
    let x0 = null, y0 = null;
    box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    box.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 56 && Math.abs(dx) > 1.8 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
    });
  }

  function captionFor(img) {
    const card = img.closest('.stop-card, .cd-card, figure, .swap-card, .rooftop-option, article');
    const h = card && (card.querySelector('h4, h3, figcaption strong'));
    let title = h ? h.textContent.trim() : (img.alt || '');
    if (title.length > 90) title = title.slice(0, 88) + '…';
    const meta = [];
    const time = card && card.querySelector('.stop-time, .cd-time');
    if (time) meta.push(time.textContent.trim());
    const cat = card && card.querySelector('.stop-category');
    if (cat) meta.push(cat.textContent.trim());
    const cn = card && card.querySelector('.stop-cn, .cd-cn');
    return [title, cn ? cn.textContent : (meta.join(' · ') || 'Field guide photograph')];
  }

  function show(i) {
    galleryAt = (i + gallery.length) % gallery.length;
    const img = gallery[galleryAt];
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
    const [title, meta] = captionFor(img);
    lbTitle.textContent = title;
    lbMeta.textContent = meta;
    lbCount.innerHTML = `<b>${String(galleryAt + 1).padStart(2, '0')}</b> / ${String(gallery.length).padStart(2, '0')}`;
    const nav = gallery.length > 1 ? '' : 'none';
    box.querySelector('.lb-prev').style.display = nav;
    box.querySelector('.lb-next').style.display = nav;
    lbCount.style.display = nav;
  }
  function step(d) { show(galleryAt + d); }

  document.addEventListener('click', e => {
    const host = e.target.closest(PHOTO_HOSTS);
    if (city === "chongqing" || !host || e.target.closest('a, button')) return;
    const img = host.querySelector('img');
    if (!img || !img.src) return;
    // scope the gallery to the container the reader is in: the open sheet, or the day panel
    const scope = img.closest('dialog') || img.closest('#day-panel') || img.closest('#cd-panel') || document.querySelector('main') || document.body;
    gallery = [...scope.querySelectorAll(PHOTO_IMGS)].filter(i => i.src);
    if (!gallery.length) return;
    if (!box) buildLightbox();
    lastFocus = document.activeElement;
    show(gallery.indexOf(img));
    if (typeof box.showModal === 'function') box.showModal();
    box.querySelector('.lb-close').focus();
  });

  /* ---------- scroll-reveal choreography ---------- */
  const REVEALABLE = '.stop-card, .cd-card, .swap-card, .notes-grid article, .bonus-photo, .transit-row>div, .cd-legs>div, .day-note, .cd-plan-note, .rooftop-option';
  let io = null;
  if ('IntersectionObserver' in window && !reduced.matches) {
    io = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    }, { threshold: 0.06, rootMargin: '0px 0px -7% 0px' });
  }
  function scanReveal(root = document) {
    if (!io) return;
    root.querySelectorAll(`main ${REVEALABLE}`).forEach(el => {
      if (el.classList.contains('reveal')) return;
      if (el.closest('dialog')) return;
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) return el.classList.add('reveal', 'is-visible');
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- day change: entrance motion + announcement + rescan ---------- */
  const panel = $(city === 'chongqing' ? '#day-panel' : city === 'chengdu' ? '#cd-panel' : null);
  const live = document.createElement('div');
  live.className = 'sr-live';
  live.setAttribute('aria-live', 'polite');
  document.body.append(live);
  if (panel) {
    new MutationObserver(() => {
      if (!reduced.matches) {
        panel.classList.remove('day-swap');
        void panel.offsetWidth;
        panel.classList.add('day-swap');
      }
      const tabsRoot = document.querySelector(city === 'chongqing' ? '#day-tabs' : '#cd-tabs');
      const activeTab = tabsRoot && tabsRoot.querySelector('[aria-selected="true"]');
      const d = data && data.days.find(day => day.id === Number(activeTab?.dataset.day));
      if (d) live.textContent = `Day ${d.id}: ${d.title}`;
      scanReveal(panel);
      markVisitedCards();
      refreshChips();
    }).observe(panel, { childList: true });
  }

  /* ---------- explored chips: x of n per chapter, everywhere days are listed ---------- */
  const STORE = city === 'chongqing' ? 'cq27-visited' : city === 'chengdu' ? 'cd27-seen' : null;
  function visitedSet() {
    if (!STORE) return new Set();
    try { return new Set(JSON.parse(localStorage.getItem(STORE) || '[]')); } catch { return new Set(); }
  }
  function dayCounts() {
    const seen = visitedSet();
    return data ? data.days.map(d => ({ id: d.id, n: d.stops.filter(s => seen.has(s.slug)).length, total: d.stops.length })) : [];
  }
  function chip(n, total) { return n ? `✓ ${n}/${total}` : ''; }
  function refreshChips() {
    if (!data) return;
    const counts = dayCounts();
    const tabs = document.querySelectorAll(city === 'chongqing' ? '#day-tabs .day-tab' : '#cd-tabs .cd-day-tab');
    tabs.forEach(tab => {
      const c = counts.find(x => x.id === Number(tab.dataset.day));
      if (!c) return;
      let el = tab.querySelector('.tab-chip');
      const text = chip(c.n, c.total);
      if (!text) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement('span'); el.className = 'tab-chip'; tab.append(el); }
      el.textContent = text;
    });
    // chapter picker label (phones): "DAY 03 / 07 · 1/4"
    const label = document.querySelector('.chapter-picker .chapter-label small');
    if (label) {
      const m = label.textContent.match(/^DAY \d+ \/ \d+/);
      const active = document.querySelector('[aria-selected="true"]');
      const c = active && counts.find(x => x.id === Number(active.dataset.day));
      if (m) label.textContent = m[0] + (c && c.n ? ` · ${c.n}/${c.total}` : '');
    }
    // chapter sheet rows inside the overview sheet
    document.querySelectorAll('.chapter-sheet-row').forEach(row => {
      const c = counts.find(x => x.id === Number(row.dataset.overview));
      const copy = row.querySelector('.chapter-sheet-copy');
      if (!copy || !c) return;
      let el = copy.querySelector('.sheet-chip');
      if (!c.n) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement('span'); el.className = 'sheet-chip'; copy.append(el); }
      el.textContent = `${c.n} OF ${c.total} EXPLORED`;
    });
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-visit], [data-seen]')) setTimeout(() => { refreshChips(); markVisitedCards(); }, 30);
  }, true);

  /* ---------- visited cards show a quiet photo confirmation ---------- */
  function markVisitedCards() {
    if (!data) return;
    const seen = visitedSet();
    document.querySelectorAll('main .stop-card, main .cd-card').forEach(card => {
      const btn = card.querySelector('[data-visit], [data-seen]');
      if (!btn) return;
      card.classList.toggle('is-visited', btn.getAttribute('aria-pressed') === 'true');
    });
  }

  /* ---------- reading progress + back to top ---------- */
  const bar = document.createElement('div');
  bar.className = 'read-progress';
  bar.innerHTML = '<i></i>';
  const fill = bar.firstChild;
  const top = document.createElement('button');
  top.className = 'to-top';
  top.type = 'button';
  top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-7 7 7-7 7 7"/></svg>';
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' }));
  document.body.append(bar, top);
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      fill.style.width = max > 0 ? `${Math.min(100, scrollY / max * 100)}%` : '0';
      top.classList.toggle('show', scrollY > innerHeight * 1.15);
      ticking = false;
    });
  }, { passive: true });

  /* ---------- phone: swipe between chapters ---------- */
  if (panel && data) {
    let sx = null, sy = null, st = 0, on = null;
    addEventListener('touchstart', e => {
      if (!mobileMQ.matches || e.touches.length !== 1) return;
      on = e.target.closest('main');
      if (!on || e.target.closest('dialog, .route-bar, .days-nav, #cd-tabs, .chapter-picker, .mobile-nav, a, button, .route-view')) { on = null; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now();
    }, { passive: true });
    addEventListener('touchend', e => {
      if (sx === null || !on) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy, dt = Date.now() - st;
      sx = null; on = null;
      if (dt > 650 || Math.abs(dx) < 72 || Math.abs(dx) < 2 * Math.abs(dy)) return;
      if (city === "chongqing" && e.target.closest("#day-panel") && panel.querySelector('.scene')) { document.dispatchEvent(new CustomEvent('cq:step', {detail: dx < 0 ? 1 : -1})); return; }
      const active = document.querySelector('[aria-selected="true"]');
      const cur = Number(active?.dataset.day ?? data.days[0].id);
      const next = (cur - data.days[0].id + (dx < 0 ? 1 : -1) + data.days.length) % data.days.length + data.days[0].id;
      document.dispatchEvent(new CustomEvent('trip:select-day', { detail: { day: next } }));
    }, { passive: true });
  }

  /* ---------- phone: drag the sheets down to dismiss ---------- */
  const sheet = $(city === 'chongqing' ? '#modal' : city === 'chengdu' ? '#cd-modal' : null);
  if (sheet) {
    let y0 = null, dy = 0, t0 = 0, dragging = false;
    sheet.addEventListener('touchstart', e => {
      if (!mobileMQ.matches || !sheet.open || e.touches.length !== 1) return;
      const r = sheet.getBoundingClientRect();
      const head = e.target.closest('.modal-head, .dialog-top');
      const nearTop = e.touches[0].clientY - r.top < 64;
      if (!head && !nearTop) return;
      y0 = e.touches[0].clientY; t0 = Date.now(); dy = 0; dragging = true;
      sheet.classList.add('swipe-drag'); sheet.classList.remove('swipe-back');
    }, { passive: true });
    sheet.addEventListener('touchmove', e => {
      if (!dragging) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      sheet.style.transform = `translateY(${dy * 0.92}px)`;
    }, { passive: true });
    sheet.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      const v = dy / Math.max(1, Date.now() - t0);
      sheet.classList.remove('swipe-drag');
      if (dy > 110 || v > 0.55) { sheet.style.transform = ''; sheet.close(); return; }
      sheet.classList.add('swipe-back');
      sheet.style.transform = '';
    });
    sheet.addEventListener('close', () => { sheet.style.transform = ''; sheet.classList.remove('swipe-drag', 'swipe-back'); });
  }

  /* ---------- keyboard: [ and ] move between chapters ---------- */
  document.addEventListener('keydown', e => {
    if (!data || (e.key !== '[' && e.key !== ']')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t.closest && (t.closest('input, textarea, select, [contenteditable]') || document.querySelector('dialog[open]'))) return;
    const active = document.querySelector('[aria-selected="true"]');
    const cur = Number(active?.dataset.day ?? data.days[0].id);
    const next = (cur - data.days[0].id + (e.key === ']' ? 1 : -1) + data.days.length) % data.days.length + data.days[0].id;
    document.dispatchEvent(new CustomEvent('trip:select-day', { detail: { day: next } }));
  });

  /* ---------- portal: cursor glow follows the pointer over each city ---------- */
  if (document.body.dataset.page === 'cities' && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.city-choice').forEach(card => {
      const glow = document.createElement('div');
      glow.className = 'choice-glow';
      glow.style.setProperty('--glow', card.classList.contains('cd-choice') ? '#c5e59a' : '#65ffde');
      card.append(glow);
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        glow.style.setProperty('--mx', `${e.clientX - r.left}px`);
        glow.style.setProperty('--my', `${e.clientY - r.top}px`);
      }, { passive: true });
    });
  }

  /* ---------- images decode off the main thread ---------- */
  document.querySelectorAll('img').forEach(i => { i.decoding = 'async'; });

  /* ---------- first paint ---------- */
  scanReveal();
  markVisitedCards();
  refreshChips();
})();
