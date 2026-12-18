(() => {
  'use strict';
  const city = document.body.dataset.city;
  if (!city) return;
  const cq = city === 'chongqing';
  const dialog = document.querySelector(cq ? '#modal' : '#cd-modal');
  const overview = document.querySelector(cq ? '#all-days' : '#cd-overview');
  const icons = {
    guide: '<path d="M9 18l-6 3V5l6-3 6 3 6-3v16l-6 3-6-3z"/><path d="M9 2v16m6-13v16"/>',
    days: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2"/>',
    budget: '<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 9h18m-5 4h5m-14 3h3"/>',
    cities: '<path d="M3 21V8l6-4v17m0-9 6-4v13m0-15 6-3v18M2 21h20M5 10v1m0 4v1m6-1v1m6-7v1m0 4v1"/>'
  };
  const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[key]}</svg>`;
  const nav = document.createElement('nav');
  nav.className = 'mobile-nav';
  nav.setAttribute('aria-label', 'Pocket guide');
  nav.innerHTML = `<a href="${cq ? '#journey' : '#days'}" data-pocket="guide" aria-current="page">${icon('guide')}<span>My guide</span></a><button type="button" data-pocket="days" aria-haspopup="dialog">${icon('days')}<span>All days</span></button><button type="button" data-pocket="budget" aria-haspopup="dialog">${icon('budget')}<span>Budget</span></button><a href="index.html">${icon('cities')}<span>Cities</span></a>`;
  document.body.append(nav);
  nav.addEventListener('click', event => {
    const control = event.target.closest('[data-pocket]');
    if (!control) return;
    if (control.dataset.pocket === 'days') overview.click();
    if (control.dataset.pocket === 'budget') document.querySelector('[data-budget]').click();
  });
  // Native dialog focus handling stays intact; keep the background still on phones.
  new MutationObserver(() => {
    document.documentElement.classList.toggle('dialog-open', dialog.open);
  }).observe(dialog, { attributes: true, attributeFilter: ['open'] });

  // Match tab semantics to the actual phone layout and expose a horizontal swipe hint.
  const mobile = matchMedia('(max-width: 760px)');
  const tablist = document.querySelector(cq ? '#day-tabs' : '#cd-tabs');
  const days = (cq ? window.TRIP : window.CHENGDU).days;
  const first = days[0].id, last = days.at(-1).id;
  const chapterName = d => cq ? d.short.toLowerCase().replace(/(^|\/\s*)[a-z]/g, part => part.toUpperCase()) : d.short;
  const panel = document.querySelector(cq ? '#day-panel' : '#cd-panel');
  const picker = document.createElement('div');
  picker.className = 'chapter-picker';
  picker.setAttribute('role', 'group');
  picker.setAttribute('aria-label', 'Choose your day');
  const arrow = direction => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${direction === 'left' ? 'M14 6l-6 6 6 6' : 'M10 6l6 6-6 6'}"/></svg>`;
  picker.innerHTML = `<button class="chapter-step" type="button" data-step="-1" aria-label="Previous day">${arrow('left')}</button><button class="chapter-current" type="button" aria-haspopup="dialog" aria-controls="${dialog.id}"><span class="chapter-label"><small></small><strong></strong></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><button class="chapter-step" type="button" data-step="1" aria-label="Next day">${arrow('right')}</button>`;
  tablist.before(picker);
  function selectedDay() { return Number(tablist.querySelector('[aria-selected="true"]').dataset.day); }
  function syncPicker() {
    const current = days[selectedDay() - first];
    picker.querySelector('small').textContent = `DAY ${String(current.id).padStart(2, '0')} / ${String(last).padStart(2, '0')}`;
    picker.querySelector('strong').textContent = chapterName(current);
    picker.querySelector('.chapter-current').setAttribute('aria-label', `Choose a day. Current: day ${current.id}, ${current.short}`);
  }
  function chooseDay(n) {
    document.dispatchEvent(new CustomEvent('trip:select-day', { detail: { day: n } }));
    panel.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  picker.addEventListener('click', event => {
    const step = event.target.closest('[data-step]');
    if (step) chooseDay((selectedDay() - first + Number(step.dataset.step) + days.length) % days.length + first);
    if (event.target.closest('.chapter-current')) overview.click();
  });
  picker.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    chooseDay(event.key === 'Home' ? first : event.key === 'End' ? last : (selectedDay() - first + (event.key === 'ArrowRight' ? 1 : -1) + days.length) % days.length + first);
  });
  new MutationObserver(syncPicker).observe(tablist, { childList: true });
  syncPicker();

  // A calm, compact chapter index replaces the long overview cards on a phone.
  overview.addEventListener('click', () => {
    if (!mobile.matches) return;
    dialog.querySelectorAll('[data-overview]').forEach(button => {
      const d = days[Number(button.dataset.overview) - first];
      button.classList.add('chapter-sheet-row');
      button.setAttribute('aria-current', String(d.id === selectedDay()));
      const number = document.createElement('span');
      number.className = 'chapter-sheet-index';
      number.textContent = String(d.id).padStart(2, '0');
      const copy = document.createElement('span');
      copy.className = 'chapter-sheet-copy';
      const meta = document.createElement('small');
      const budget = Array.isArray(d.budget) ? (d.budget[0] === d.budget[1] ? `¥${d.budget[0]}` : `¥${d.budget[0]}–${d.budget[1]}`) : `¥${d.budget}`;
      meta.textContent = `${budget} / SELECTED ADMISSIONS`;
      const name = document.createElement('strong');
      name.textContent = chapterName(d);
      const stops = document.createElement('span');
      stops.textContent = d.stops.map(stop => stop.name).join(' · ');
      copy.append(meta, name, stops);
      const status = document.createElement('span');
      status.className = 'chapter-sheet-status';
      status.setAttribute('aria-hidden', 'true');
      status.textContent = d.id === selectedDay() ? '✓' : '↗';
      button.replaceChildren(number, copy, status);
    });
  });
  function orientation() {
    tablist.setAttribute('aria-orientation', cq || mobile.matches ? 'horizontal' : 'vertical');
  }
  orientation();
  mobile.addEventListener('change', orientation);
})();
