const routes=[
  [
    "Stone & steel",
    "Mutianyu to Olympic Green",
    "Leave central Beijing around 06:30. Arrange a driver with a return pickup and Olympic Green drop-off. Allow two hours each way and check winter cable car service."
  ],
  [
    "Inside Haidian tech",
    "Xierqi to Haidian Park",
    "Free public route, transport and meals extra. The offices are exterior stops unless a host confirms admission. If Xiaomi has no tour, shorten the campus walk and spend longer in the AI park."
  ],
  [
    "The imperial axis",
    "Dongcheng & Xicheng",
    "Book the square and the palace separately. If the palace is full, use the museum option for the second stop. Keep the late afternoon free for Jingshan."
  ],
  [
    "The imperial gardens",
    "Haidian lakes",
    "Visit Yuanmingyuan’s eastern ruins first, then take a taxi to the Summer Palace. Buy separate tickets and leave time to reach the bridge in low sunlight."
  ],
  [
    "New Year’s Eve",
    "Temple of Heaven to Houhai",
    "Start early at the prayer hall. Follow the hutongs north and west toward the lakes. Check early closures and arrange dinner before the holiday rush."
  ],
  [
    "New Year blessings",
    "First day · Yonghegong",
    "Check the temple’s morning slot and the Ditan fair notice before leaving. Expect crowd controls, one-way walking routes and station closures. Save time for a lantern-lit dinner."
  ],
  [
    "Fairs & lanterns",
    "Second day · South Beijing",
    "Start at Longtan, then cross to Liulichang and walk east through Dashilar to Qianmen. Check both fairs before leaving. The afternoon streets remain the focus if performances change."
  ]
]
const order=[8,9,10,11,29,30,31,32,0,1,2,3,12,13,14,15,4,22,21,23,36,33,18,19,34,35,6,37]
const places=[
  [
    "07:15",
    "Tiananmen Square",
    "天安门广场",
    "Start at the square while the sun rakes across the red walls of Tiananmen Gate. Leave time to reach the palace entrance.",
    "Frame the gate between the marble columns from the north side of the square.",
    "Walk via Tiananmen to Meridian Gate · 35–60 min plus checks"
  ],
  [
    "09:00",
    "Forbidden City",
    "故宫博物院",
    "Follow the central courtyards to the Hall of Supreme Harmony before the main tour groups spread out. Save time for the quieter side courts.",
    "Use a carved marble balustrade as a diagonal leading into the golden roofs.",
    "North exit to Beihai’s east gate · 15–25 min on foot"
  ],
  [
    "14:00",
    "Beihai Park",
    "北海公园",
    "Break for lunch, then follow the eastern bank. Afternoon light picks out the white dagoba above Jade Island.",
    "Let a willow branch frame the island and keep space for its reflection.",
    "East gate to Jingshan’s west gate · 10–15 min on foot"
  ],
  [
    "Sunset − 50 min",
    "Jingshan Park",
    "景山公园万春亭",
    "Climb to Wanchun Pavilion while the roofs still catch the sun. Stay as the courtyard shadows merge into the city.",
    "Face south and line up the palace gates. Turn west for the last light over Beihai.",
    "Finish at the south gate"
  ],
  [
    "08:00",
    "Temple of Heaven",
    "天坛公园祈年殿",
    "Walk past morning exercise groups to the Hall of Prayer for Good Harvests as the inner precinct opens.",
    "Stand low on the south terrace to separate the blue roof from the white railings.",
    "Take Line 5 from Tiantandongmen to Dongsi and change to Line 6 for Nanluoguxiang · allow 45–60 min"
  ],
  [
    "11:00",
    "Qianmen & Zhengyangmen",
    "前门大街牌楼",
    "Start at the arch by the tram terminus. Walk south along Qianmen Street before lunch, looking back at the arrow tower while the sun lights its façade.",
    "Use the tram tracks to lead the eye toward the gate. Wait for a carriage if the tram is running.",
    "Walk south to Dashilar · 10 min. For the museum, head north after lunch and allow 60–90 min for the walk and screening."
  ],
  [
    "15:00",
    "Dashilar",
    "大栅栏商业街",
    "Follow the old shopfronts for New Year gift boxes, candied hawthorn and festive window displays. Look for traditional street performances if announced.",
    "Look up for layers of carved wood and gold lettering above the crowds.",
    "Walk east to the Qianmen arch · allow 15–30 min"
  ],
  [
    "16:30 onwards",
    "Wangfujing Street",
    "王府井步行街",
    "Explore the pedestrian avenue from Wangfujing station after dark.",
    "Stand at the edge of the pedestrian zone and let the crowd blur against the bright façades.",
    "Finish near Jinyu Hutong station"
  ],
  [
    "08:45",
    "Mutianyu cable car ridge",
    "慕田峪长城十四号敌楼",
    "Take the enclosed cable car up to the ridge near Tower 14. Walk west while the air is cool and the stone steps are quiet.",
    "Shoot from below a rampart with the ascending path filling one corner.",
    "Walk west toward Tower 19 · 45–75 min"
  ],
  [
    "10:15",
    "Western watchtowers",
    "慕田峪长城十九号敌楼",
    "Pause near Tower 19 for a longer view of the wall crossing the hills. Turn back early if the higher steps are closed or slippery.",
    "Use a longer lens to stack the towers against the ridges. Stay inside the open section.",
    "Return to Tower 14, descend, lunch and drive south · allow 4–5 hours"
  ],
  [
    "After dusk",
    "Water Cube",
    "国家游泳中心",
    "Take a dinner break near Olympic Green before the evening walk. The aquatic centre’s bubble façade stands out best against a deep blue sky.",
    "Shoot across a corner to show two planes of the honeycomb skin.",
    "Cross the central promenade · 10–15 min"
  ],
  [
    "After dark",
    "Bird’s Nest",
    "国家体育场",
    "Circle the stadium exterior to see the steel ribbons change shape. Evening illumination varies with events.",
    "Try the waterside path for a reflection when accessible. Keep the full oval in frame.",
    "Return via Olympic Sports Center station"
  ],
  [
    "08:00",
    "Old Summer Palace",
    "圆明园大水法",
    "Enter Yuanmingyuan from the east. Head for the Dashuifa fountain ruins while the paths are quiet, then explore the nearby stone labyrinth.",
    "Frame the broken arches from the marked path. Early side light brings out the carving in the pale stone.",
    "Leave by the east gate around 10:00. Taxi to the Summer Palace’s east gate · allow 30–50 min including pickup."
  ],
  [
    "11:00",
    "Long Corridor",
    "颐和园长廊",
    "Follow the painted gallery west from its eastern end. Look for scenes from Chinese legends in the beams above the lake.",
    "Align the red columns around a single painted crossbeam.",
    "Break for lunch, then climb through the central complex · 20–35 min on foot"
  ],
  [
    "13:15",
    "Tower of Buddhist Incense",
    "颐和园佛香阁",
    "Climb Longevity Hill after lunch. Look back over the roofs for the first wide view of Kunming Lake.",
    "From below, set the tower above the gold roofline. From the terrace, frame the distant islands.",
    "Walk east along the shore and then south to the bridge · 45–65 min. Add the Marble Boat to the west only with ample daylight."
  ],
  [
    "Sunset − 60 min",
    "Seventeen Arch Bridge",
    "颐和园十七孔桥",
    "Reach the eastern shore before sunset or an hour before closing, whichever comes first. Low light can turn the arches gold in winter.",
    "Walk along the bank until the arches separate. The famous glow depends on season and clear skies.",
    "Walk north to New Palace Gate"
  ],
  [
    "09:00",
    "Lama Temple",
    "雍和宫",
    "Follow the courtyards as morning light catches the incense drifting between halls. Give worshippers space.",
    "Stay outside the halls and backlight the smoke against dark eaves. Follow posted photo rules.",
    "Walk west along Guozijian Street · 10 min"
  ],
  [
    "11:00",
    "Confucius Temple",
    "北京孔庙和国子监博物馆",
    "Move from the busy monastery into cypress shade. Look for the rows of stone tablets inside the scholarly compound.",
    "Use the trunks to frame red doors and patches of sunlight on the paving.",
    "Lunch, then walk north · 10–15 min"
  ],
  [
    "14:30",
    "Wudaoying Hutong",
    "五道营胡同",
    "Take a New Year couplet walk through the hutong. Look for paired red verses and upside-down 福 signs on grey doors. Stop for hot tea if a courtyard café is open.",
    "Frame a bicycle against grey brick and a splash of colour. Respect private courtyards.",
    "Walk south toward Beixinqiao · 20–30 min"
  ],
  [
    "17:30",
    "Guijie",
    "簋街",
    "Finish the first day with a Spring Festival dinner under the red lanterns. Book ahead for dumplings or a shared hotpot and confirm holiday hours.",
    "Look along the pavement for a repeating line of lanterns over the storefronts.",
    "Finish toward Dongzhimen"
  ],
  [
    "08:30",
    "Prince Gong’s Mansion",
    "恭王府博物馆",
    "Start early in the residence, then slip into the rear garden before the paths fill up.",
    "Use an open doorway to frame a second courtyard in the morning light.",
    "Walk northeast via the lake · 25–35 min"
  ],
  [
    "13:45",
    "Bell & Drum Towers",
    "北京钟鼓楼",
    "See both towers from the plaza while there is still light. Only climb if holiday admission is open.",
    "Use the grey rooftops to frame the Drum Tower. If the stairs are closed, shoot the two façades from the plaza.",
    "Walk south via Yandai Xiejie to Silver Ingot Bridge · 20–30 min"
  ],
  [
    "11:00",
    "Nanluoguxiang",
    "南锣鼓巷",
    "Start at the south entrance. Walk north past red doors and courtyard lanes and find lunch early. Many kitchens close early on New Year’s Eve.",
    "Look for the pattern of tiled eaves in the side light. Keep doorways clear and ask before photographing residents.",
    "Walk west along Gulou East Street · 15–25 min"
  ],
  [
    "Sunset − 40 min",
    "Houhai Lake",
    "什刹海后海",
    "Follow the public shore as the lanterns begin to glow. Stay off the ice. Reserve an early New Year’s Eve dinner before setting out.",
    "Put a willow at the edge of the frame and expose for the reflection rather than the sky.",
    "Finish near Shichahai station"
  ],
  [
    "10:30",
    "798 Art District",
    "798艺术区",
    "Start when galleries begin opening. Follow the old factory pipes between exhibitions and sculpture courtyards.",
    "Use the sawtooth windows and steel trusses to frame a small figure where photography is allowed.",
    "Taxi south · 30–50 min"
  ],
  [
    "14:00",
    "Taikoo Li Sanlitun",
    "三里屯太古里南区",
    "Take a late lunch around the open plazas. Afternoon sun bounces between the coloured glass buildings.",
    "Look down from a public upper walkway for patterns of people and coloured panels.",
    "Taxi to Jintaixizhao · 20–35 min"
  ],
  [
    "Sunset − 60 min",
    "CCTV Headquarters",
    "中央电视台总部大楼",
    "Walk the public pavement outside the loop as the glass turns warm. The opening changes dramatically with every few steps.",
    "Angle upward with a wide lens and leave a clean triangle of sky inside the loop.",
    "Walk to China World Mall North Zone · allow 20–30 min to reach level six"
  ],
  [
    "Blue hour",
    "China World Mall terrace",
    "国贸商城北区",
    "Try the public viewing area on level six of the North Zone as the office lights appear. Ask staff for the outdoor platform. If access is restricted, stay on the public sidewalks near Guomao Bridge.",
    "Frame the CCTV loop against the towers before the sky goes black. The photo shows the district in daylight, not the precise terrace view.",
    "Finish at Guomao station"
  ],
  [
    "09:00",
    "National Museum of China",
    "中国国家博物馆北门",
    "Choose a morning slot instead of the palace if its tickets sell out. Take the original passport used for the free booking to the north visitor entrance.",
    "Frame the colonnade from the square. Follow gallery signs for indoor photos.",
    "Lunch and taxi to Beihai’s east gate · allow 60–90 min with security detours"
  ],
  [
    "09:30",
    "Xiaomi headquarters",
    "小米科技园",
    "Start at 33 Xierqi Middle Road in Haidian. Check WeChat → 小米社区 → 园区参观 before travelling. Only count on an inside visit if the booking confirms passport entry and zero cost. Otherwise see the orange logo and campus from the public pavement.",
    "Frame the orange Mi sign against the glass grid from across the street. Follow posted photography restrictions.",
    "Taxi to Baidu on Shangdi 10th Street · allow 15–25 min"
  ],
  [
    "11:30",
    "Baidu headquarters",
    "百度大厦 上地十街",
    "Visit the original search company headquarters at 10 Shangdi 10th Street. Look for the wave in the glass façade from the public road. Leave time for lunch around Xierqi.",
    "A wide frame from the opposite pavement shows the curve. Keep cameras away from staff and checkpoints.",
    "Lunch and taxi to Lenovo’s west campus · allow 75–90 min"
  ],
  [
    "13:30",
    "Lenovo headquarters",
    "联想总部西区",
    "See the western campus from the street. The Future Center on the east campus normally takes groups only. Individuals can look for public events, but check price and passport eligibility before changing plans.",
    "Use the red logo as a focal point against the long horizontal bands. Stay outside staff gates.",
    "Taxi south to Haidian Park · allow 35–60 min"
  ],
  [
    "15:30",
    "Baidu AI park",
    "海淀公园",
    "End in the municipal park co-developed with Baidu. Walk the smart trail and look for interactive signs before daylight fades. Individual installations may be offline in winter.",
    "Use the long shadows on the paths to frame the smart park displays.",
    "Leave before dark via an open public gate"
  ],
  [
    "10:30",
    "Ditan Temple Fair",
    "地坛公园",
    "Look for the lantern avenue, folk crafts and traditional rituals. Check the fair notice for opening, gates and tickets. If it is closed, look for holiday paper cuts along nearby Andingmen streets.",
    "Stand at the end of a lantern row and shoot upward to keep the crowd below the frame.",
    "Lunch at the fair, then walk south to Wudaoying · 25–40 min"
  ],
  [
    "09:00",
    "Longtan Temple Fair",
    "龙潭公园西北门",
    "Start with the lakeside New Year fair. Check the stage board on arrival for folk performances, games and snack stalls. If closed, start with New Year sweets at Xianyukou instead.",
    "The photo shows the entrance. Inside, use the lake as a backdrop for bright costumes where photos are allowed.",
    "Taxi west to Liulichang · allow 40–65 min with road closures"
  ],
  [
    "12:30",
    "Changdian Temple Fair",
    "琉璃厂西街",
    "Walk from West to East Liulichang for traditional New Year prints, calligraphy and red paper blessings. If stalls are absent, look for open brush and paper studios along the same street.",
    "Ask before taking a close-up of a brush tracing the character 福 on red paper.",
    "Continue east to Dashilar · 15–25 min on foot"
  ],
  [
    "First morning slot",
    "Lama Temple blessings",
    "雍和宫",
    "Join the New Year prayer visit only with a confirmed morning ticket. Search 雍和宫游客信众服务 on WeChat and select passport. If sold out, start with the red couplets and blessing shops along the public approaches where open.",
    "Photograph incense rising against the eaves from outside the halls. Give worshippers space.",
    "Walk north to Ditan · allow 30–60 min for holiday diversions"
  ],
  [
    "Dusk",
    "Qianmen lantern walk",
    "前门大街",
    "Finish the second evening beneath the arch. Walk the pedestrian street as the lights come on, then head to Xianyukou for festive snacks if open. Holiday light displays vary.",
    "Arrive before the last blue leaves the sky. Centre the arch above the tram rails and expose for the bright signs.",
    "Use the nearest operating station. Check Qianmen access before heading back."
  ]
]