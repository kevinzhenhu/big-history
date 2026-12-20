/*
 * ===== 北美历史内容（中英文） =====
 * 年份规则同其他部分：公元前写负数。coord 为 [经度, 纬度]。t:2 为次要事件。
 */

/* ---------- 时期 ---------- */
window.AM_PERIODS = [
  { from: -1800, to: -1200, color: "#b08a4a", zh: "远古文明", en: "Early Cultures",
    zhSum: "中美洲的人们种植玉米、豆类和南瓜，开始定居村落生活；北美密西西比河下游的狩猎采集者修建波弗蒂角大土丘。",
    enSum: "Mesoamericans grew maize, beans and squash and settled in villages; on the lower Mississippi, hunter-gatherers built the great earthworks of Poverty Point." },
  { from: -1200, to: -400, color: "#3c6e9f", zh: "奥尔梅克文明", en: "Olmec Civilization",
    zhSum: "墨西哥湾沿岸的奥尔梅克人建造巨石头像和祭祀中心，被称为中美洲的“母文明”；玛雅低地出现最早的城市。",
    enSum: "On the Gulf coast of Mexico the Olmec carved colossal heads and built ceremonial centres — the 'mother culture' of Mesoamerica; the first Maya cities appeared in the lowlands." },
  { from: -400, to: 250, color: "#7d5ba6", zh: "前古典晚期", en: "Late Preclassic",
    zhSum: "萨波特克人在阿尔班山建城并使用文字和历法；玛雅低地出现埃尔米拉多尔等大城市，北美东部的霍普韦尔文化修筑土丘，特奥蒂瓦坎开始崛起。",
    enSum: "The Zapotecs built Monte Albán and used writing and calendars; great Maya cities such as El Mirador rose, the Hopewell built mounds in eastern North America, and Teotihuacan began to grow." },
  { from: 250, to: 900, color: "#d9472b", zh: "古典时期", en: "Classic Period",
    zhSum: "特奥蒂瓦坎成为美洲最大城市，玛雅城邦达到鼎盛，文字、数学和天文学高度发达。约900年玛雅南部城市衰落。",
    enSum: "Teotihuacan became the largest city in the Americas and Maya city-states flourished in writing, mathematics and astronomy. Around 900 the southern Maya cities collapsed." },
  { from: 900, to: 1428, color: "#5f7f6a", zh: "后古典时期", en: "Postclassic Period",
    zhSum: "托尔特克人称霸墨西哥中部，奇琴伊察兴起；北美密西西比文化的卡霍基亚成为大城，西南部普韦布洛人修建查科峡谷。维京人短暂抵达纽芬兰。",
    enSum: "The Toltecs dominated central Mexico and Chichén Itzá rose; Cahokia became a great town of the Mississippian culture and Ancestral Puebloans built Chaco Canyon. Vikings briefly reached Newfoundland." },
  { from: 1428, to: 1492, color: "#e2a228", zh: "阿兹特克帝国", en: "Aztec Empire",
    zhSum: "阿兹特克三方同盟以特诺奇蒂特兰为中心统治墨西哥中部，城市人口达二十万，是当时世界上最大的城市之一。",
    enSum: "The Aztec Triple Alliance ruled central Mexico from Tenochtitlan, a city of some 200,000 — among the largest in the world." },
  { from: 1492, to: 1607, color: "#8c5e3c", zh: "征服与殖民开端", en: "Conquest",
    zhSum: "哥伦布抵达加勒比后，西班牙人征服阿兹特克帝国，建立新西班牙；欧洲带来的疾病使原住民人口锐减。法英开始探索北美北部。",
    enSum: "After Columbus reached the Caribbean, Spaniards conquered the Aztecs and created New Spain; European diseases devastated Indigenous peoples. France and England began exploring the north." },
  { from: 1607, to: 1763, color: "#c8553d", zh: "殖民时代", en: "Colonial Era",
    zhSum: "英国、法国、荷兰在北美建立殖民地，西班牙经营墨西哥和加勒比。大西洋奴隶贸易把大量非洲人运往北美。七年战争后法国失去北美。",
    enSum: "Britain, France and the Netherlands planted colonies in North America while Spain ruled Mexico and the Caribbean. The slave trade brought many Africans; France lost North America after the Seven Years' War." },
  { from: 1763, to: 1826, color: "#2f6fb0", zh: "革命与独立", en: "Revolutions & Independence",
    zhSum: "美国独立战争建立了第一个现代共和国；海地奴隶革命成功建国；墨西哥和中美洲脱离西班牙独立。",
    enSum: "The American Revolution created the first modern republic; enslaved Haitians won independence; Mexico and Central America broke free from Spain." },
  { from: 1826, to: 1914, color: "#6d4fa3", zh: "扩张与国家建设", en: "Expansion & Nation-Building",
    zhSum: "美国向西扩张至太平洋，经历南北战争废除奴隶制并迅速工业化；加拿大成立自治领；墨西哥历经战争与改革，最终爆发革命。",
    enSum: "The United States expanded to the Pacific, abolished slavery through the Civil War and industrialised; Canada became a dominion; Mexico went through wars and reform and finally revolution." },
  { from: 1914, to: 1945, color: "#5b6b7a", zh: "大战与大萧条", en: "World Wars & Depression",
    zhSum: "巴拿马运河通航；美国参加两次世界大战并成为世界强国；1929年大萧条席卷北美，罗斯福推行新政。",
    enSum: "The Panama Canal opened; the United States fought in both world wars and became a world power; the 1929 crash brought the Great Depression, and Roosevelt launched the New Deal." },
  { from: 1945, to: 1991, color: "#40b39a", zh: "冷战", en: "Cold War",
    zhSum: "美苏对抗：古巴革命和古巴导弹危机让世界濒临核战；美国民权运动兴起，人类登上月球，越战引发社会动荡。",
    enSum: "The Cold War: the Cuban Revolution and missile crisis brought the world near nuclear war; the US civil rights movement rose, humans reached the Moon, and Vietnam divided society." },
  { from: 1991, to: 2026, color: "#d62f2f", zh: "当代北美", en: "Contemporary North America",
    zhSum: "北美自由贸易区建立，“9·11”事件改变世界；美国经历反恐战争、金融危机和疫情，北美在全球化、移民与气候问题中前行。",
    enSum: "NAFTA linked North America and 9/11 changed the world; the US went through the war on terror, financial crisis and pandemic as the continent faced globalisation, migration and climate change." }
];

/* ---------- 重大事件 ---------- */
window.AM_EVENTS = [
  { year: -1600, t: 2, coord: [-91.44, 30.64], zh: "波弗蒂角土丘", en: "Poverty Point Mounds", tlEn: "Poverty Point",
    zhPlace: "路易斯安那（美国）", enPlace: "Louisiana (USA)",
    zhDesc: "北美狩猎采集者在密西西比河畔修建巨大的半环形土丘群，是北美最早的大型土木工程。",
    enDesc: "Hunter-gatherers by the Mississippi built huge semicircular earthworks at Poverty Point, North America's earliest great earthworks." },
  { year: -1200, coord: [-94.65, 17.97], zh: "奥尔梅克文明兴起", en: "Rise of the Olmec", tlEn: "Olmec",
    zhPlace: "圣洛伦索（墨西哥）", enPlace: "San Lorenzo (Mexico)",
    zhDesc: "奥尔梅克人在圣洛伦索建立中美洲第一个大型中心，雕刻重达数十吨的巨石头像，被称为中美洲的“母文明”。",
    enDesc: "The Olmec built Mesoamerica's first great centre at San Lorenzo and carved colossal stone heads — the 'mother culture' of Mesoamerica." },
  { year: -900, t: 2, coord: [-94.04, 18.1], zh: "拉文塔", en: "La Venta", tlEn: "La Venta",
    zhPlace: "拉文塔（墨西哥）", enPlace: "La Venta (Mexico)",
    zhDesc: "奥尔梅克中心转移到拉文塔，建有中美洲最早的大金字塔之一。",
    enDesc: "The Olmec centre moved to La Venta, with one of Mesoamerica's earliest great pyramids." },
  { year: -700, t: 2, coord: [-89.93, 17.75], zh: "玛雅早期城市", en: "Early Maya Cities", tlEn: "Early Maya",
    zhPlace: "纳克贝（危地马拉）", enPlace: "Nakbé (Guatemala)",
    zhDesc: "玛雅低地出现纳克贝等最早的城市，修建石砌平台和金字塔。",
    enDesc: "The first Maya cities such as Nakbé rose in the lowlands with stone platforms and pyramids." },
  { year: -500, coord: [-96.77, 17.04], zh: "阿尔班山建城", en: "Founding of Monte Albán", tlEn: "Monte Albán",
    zhPlace: "瓦哈卡（墨西哥）", enPlace: "Oaxaca (Mexico)",
    zhDesc: "萨波特克人在瓦哈卡山顶建立阿尔班山，留下美洲最早的文字与历法记录之一。",
    enDesc: "The Zapotecs founded Monte Albán on a hilltop in Oaxaca, leaving some of the earliest writing and calendar records in the Americas." },
  { year: -300, t: 2, coord: [-89.97, 17.8], zh: "埃尔米拉多尔", en: "El Mirador", tlEn: "El Mirador",
    zhPlace: "埃尔米拉多尔（危地马拉）", enPlace: "El Mirador (Guatemala)",
    zhDesc: "玛雅城市埃尔米拉多尔达到鼎盛，丹塔金字塔是世界体积最大的金字塔之一。",
    enDesc: "The Maya city of El Mirador peaked; its La Danta pyramid is one of the largest by volume in the world." },
  { year: -100, t: 2, coord: [-82.98, 39.35], zh: "霍普韦尔文化", en: "Hopewell Culture", tlEn: "Hopewell",
    zhPlace: "俄亥俄（美国）", enPlace: "Ohio (USA)",
    zhDesc: "北美东部的霍普韦尔文化修建大量几何土丘，贸易网络从五大湖延伸到墨西哥湾。",
    enDesc: "The Hopewell culture of eastern North America built geometric earthworks and traded from the Great Lakes to the Gulf." },
  { year: 1, coord: [-98.84, 19.69], zh: "特奥蒂瓦坎崛起", en: "Rise of Teotihuacan", tlEn: "Teotihuacan",
    zhPlace: "特奥蒂瓦坎（墨西哥）", enPlace: "Teotihuacan (Mexico)",
    zhDesc: "墨西哥谷地的特奥蒂瓦坎迅速发展，前后建成太阳金字塔与月亮金字塔。",
    enDesc: "Teotihuacan in the Valley of Mexico grew rapidly and built the Pyramids of the Sun and Moon." },
  { year: 292, t: 2, coord: [-89.62, 17.22], zh: "玛雅古典期开始", en: "Start of the Maya Classic", tlEn: "Maya Classic",
    zhPlace: "蒂卡尔（危地马拉）", enPlace: "Tikal (Guatemala)",
    zhDesc: "蒂卡尔竖立已知最早的玛雅长纪年石碑（292年），学界以此作为玛雅古典期的开端。",
    enDesc: "Tikal erected the earliest known Long Count stela (292 CE), conventionally the start of the Maya Classic." },
  { year: 378, coord: [-89.62, 17.23], zh: "特奥蒂瓦坎介入蒂卡尔", en: "Teotihuacan Comes to Tikal", tlEn: "Entrada at Tikal",
    zhPlace: "蒂卡尔（危地马拉）", enPlace: "Tikal (Guatemala)",
    zhDesc: "来自特奥蒂瓦坎的将领抵达蒂卡尔并扶植新王，两大文明紧密相连。",
    enDesc: "A general from Teotihuacan arrived at Tikal and installed a new king, binding the two civilisations together." },
  { year: 450, t: 2, coord: [-98.85, 19.69], zh: "特奥蒂瓦坎鼎盛", en: "Teotihuacan at Its Peak", tlEn: "Teotihuacan Peak",
    zhPlace: "特奥蒂瓦坎（墨西哥）", enPlace: "Teotihuacan (Mexico)",
    zhDesc: "特奥蒂瓦坎人口约十万以上，是当时世界上最大的城市之一。",
    enDesc: "With perhaps 100,000 people, Teotihuacan was among the largest cities in the world." },
  { year: 550, t: 2, coord: [-98.83, 19.7], zh: "特奥蒂瓦坎焚毁", en: "Burning of Teotihuacan", tlEn: "Teotihuacan Falls",
    zhPlace: "特奥蒂瓦坎（墨西哥）", enPlace: "Teotihuacan (Mexico)",
    zhDesc: "约550年特奥蒂瓦坎市中心被焚毁，城市随后衰落。",
    enDesc: "Around 550 the centre of Teotihuacan was burned and the city declined." },
  { year: 562, t: 2, coord: [-89.4, 17.79], zh: "卡拉克穆尔击败蒂卡尔", en: "Calakmul Defeats Tikal", tlEn: "Calakmul",
    zhPlace: "卡拉克穆尔（墨西哥）", enPlace: "Calakmul (Mexico)",
    zhDesc: "玛雅两强争霸，卡拉克穆尔联盟击败蒂卡尔，此后蒂卡尔沉寂一百多年。",
    enDesc: "In the Maya superpower rivalry, Calakmul's alliance defeated Tikal, which fell silent for over a century." },
  { year: 615, coord: [-92.05, 17.48], zh: "帕卡尔大王", en: "Pakal the Great", tlEn: "Pakal",
    zhPlace: "帕伦克（墨西哥）", enPlace: "Palenque (Mexico)",
    zhDesc: "帕卡尔登上帕伦克王位，在位68年，其铭文神庙中的墓葬是玛雅考古最著名的发现。",
    enDesc: "Pakal took the throne of Palenque and reigned 68 years; his tomb in the Temple of Inscriptions is the Maya world's most famous find." },
  { year: 695, t: 2, coord: [-89.62, 17.22], zh: "蒂卡尔复兴", en: "Tikal Resurgent", tlEn: "Tikal Revives",
    zhPlace: "蒂卡尔（危地马拉）", enPlace: "Tikal (Guatemala)",
    zhDesc: "蒂卡尔国王击败卡拉克穆尔，重新成为玛雅南部霸主。",
    enDesc: "Tikal's king defeated Calakmul and Tikal again led the southern Maya." },
  { year: 800, endYear: 900, coord: [-89.5, 16.5], zh: "玛雅古典期崩溃", en: "Classic Maya Collapse", tlEn: "Maya Collapse",
    zhPlace: "玛雅低地（危地马拉）", enPlace: "Maya lowlands (Guatemala)",
    zhDesc: "因干旱、战争和人口压力，玛雅南部低地城市相继被遗弃。",
    enDesc: "Through drought, war and overpopulation, the southern Maya lowland cities were abandoned one after another." },
  { year: 950, coord: [-99.34, 20.06], zh: "托尔特克人的图拉", en: "Tula of the Toltecs", tlEn: "Toltecs",
    zhPlace: "图拉（墨西哥）", enPlace: "Tula (Mexico)",
    zhDesc: "托尔特克人以图拉为都，称霸墨西哥中部，后来的阿兹特克人奉其为文明典范。",
    enDesc: "The Toltecs ruled central Mexico from Tula; the Aztecs later revered them as the model of civilisation." },
  { year: 1000, coord: [-55.53, 51.6], zh: "维京人抵达美洲", en: "Vikings Reach America", tlEn: "Vikings",
    zhPlace: "兰塞奥兹牧草地（加拿大）", enPlace: "L'Anse aux Meadows (Canada)",
    zhDesc: "莱夫·埃里克松率维京人抵达纽芬兰，比哥伦布早约五百年，但定居点很快被放弃。",
    enDesc: "Leif Erikson's Vikings reached Newfoundland about 500 years before Columbus, but soon abandoned their settlement." },
  { year: 1000, t: 2, coord: [-88.57, 20.68], zh: "奇琴伊察", en: "Chichén Itzá", tlEn: "Chichén Itzá",
    zhPlace: "尤卡坦（墨西哥）", enPlace: "Yucatán (Mexico)",
    zhDesc: "尤卡坦半岛的奇琴伊察成为玛雅北部最强大的城市，库库尔坎金字塔至今闻名。",
    enDesc: "Chichén Itzá became the most powerful city of the northern Maya; its Kukulcán pyramid is still famous." },
  { year: 1050, coord: [-90.06, 38.66], zh: "卡霍基亚", en: "Cahokia", tlEn: "Cahokia",
    zhPlace: "伊利诺伊（美国）", enPlace: "Illinois (USA)",
    zhDesc: "密西西比文化的卡霍基亚人口可能达两万，建有北美最大的土丘“僧侣丘”。",
    enDesc: "Cahokia of the Mississippian culture may have held 20,000 people and built Monks Mound, North America's largest earthwork." },
  { year: 1100, t: 2, coord: [-107.96, 36.06], zh: "查科峡谷", en: "Chaco Canyon", tlEn: "Chaco Canyon",
    zhPlace: "新墨西哥（美国）", enPlace: "New Mexico (USA)",
    zhDesc: "普韦布洛先民在查科峡谷修建多层“大房子”，是北美西南部的文化中心。",
    enDesc: "Ancestral Puebloans built multi-storey great houses at Chaco Canyon, the hub of the American Southwest." },
  { year: 1325, coord: [-99.13, 19.43], zh: "特诺奇蒂特兰建城", en: "Founding of Tenochtitlan", tlEn: "Tenochtitlan",
    zhPlace: "墨西哥城", enPlace: "Mexico City",
    zhDesc: "传说阿兹特克人看到老鹰叼蛇立于仙人掌之上，便在湖心岛上建立特诺奇蒂特兰。",
    enDesc: "Legend says the Aztecs saw an eagle on a cactus devouring a snake and founded Tenochtitlan on a lake island." },
  { year: 1428, coord: [-99.12, 19.44], zh: "阿兹特克三方同盟", en: "Aztec Triple Alliance", tlEn: "Triple Alliance",
    zhPlace: "特诺奇蒂特兰（墨西哥）", enPlace: "Tenochtitlan (Mexico)",
    zhDesc: "特诺奇蒂特兰、特斯科科、特拉科潘结成三方同盟，阿兹特克帝国崛起。",
    enDesc: "Tenochtitlan, Texcoco and Tlacopan formed the Triple Alliance, launching the Aztec Empire." },
  { year: 1487, t: 2, coord: [-99.133, 19.435], zh: "大神庙重建", en: "Templo Mayor Rededicated", tlEn: "Templo Mayor",
    zhPlace: "特诺奇蒂特兰（墨西哥）", enPlace: "Tenochtitlan (Mexico)",
    zhDesc: "阿兹特克人重新扩建并献祭特诺奇蒂特兰大神庙，帝国处于鼎盛。",
    enDesc: "The Aztecs rededicated the expanded Templo Mayor at the height of their empire." },
  { year: 1492, coord: [-74.5, 24.1], zh: "哥伦布抵达美洲", en: "Columbus Reaches the Americas", tlEn: "Columbus",
    zhPlace: "圣萨尔瓦多岛（巴哈马）", enPlace: "San Salvador (Bahamas)",
    zhDesc: "哥伦布受西班牙资助横渡大西洋，10月12日登上巴哈马群岛，开启欧洲与美洲的持续接触。",
    enDesc: "Sponsored by Spain, Columbus crossed the Atlantic and landed in the Bahamas on 12 October, beginning lasting contact between Europe and the Americas." },
  { year: 1494, t: 2, coord: [-69.93, 18.47], zh: "伊斯帕尼奥拉殖民", en: "Spanish Colony on Hispaniola", tlEn: "Hispaniola",
    zhPlace: "伊斯帕尼奥拉岛", enPlace: "Hispaniola",
    zhDesc: "西班牙在伊斯帕尼奥拉岛建立殖民地，泰诺人在奴役与疾病中迅速减少。",
    enDesc: "Spain planted colonies on Hispaniola; the Taíno population collapsed from forced labour and disease." },
  { year: 1513, t: 2, coord: [-79.5, 8.9], zh: "巴尔沃亚望见太平洋", en: "Balboa Sees the Pacific", tlEn: "Balboa",
    zhPlace: "巴拿马地峡", enPlace: "Isthmus of Panama",
    zhDesc: "巴尔沃亚横穿巴拿马地峡，成为第一个从美洲看到太平洋的欧洲人。",
    enDesc: "Balboa crossed the Isthmus of Panama, the first European to see the Pacific from the Americas." },
  { year: 1521, coord: [-99.13, 19.43], zh: "阿兹特克帝国灭亡", en: "Fall of the Aztec Empire", tlEn: "Aztecs Fall",
    zhPlace: "特诺奇蒂特兰（墨西哥）", enPlace: "Tenochtitlan (Mexico)",
    zhDesc: "科尔特斯联合特拉斯卡拉人围攻特诺奇蒂特兰，在天花流行中攻陷城市，阿兹特克帝国灭亡。",
    enDesc: "Cortés and his Tlaxcalan allies besieged Tenochtitlan and took it amid a smallpox epidemic, ending the Aztec Empire." },
  { year: 1535, t: 2, coord: [-99.13, 19.432], zh: "新西班牙总督区", en: "Viceroyalty of New Spain", tlEn: "New Spain",
    zhPlace: "墨西哥城", enPlace: "Mexico City",
    zhDesc: "西班牙设立新西班牙总督区，以墨西哥城为首府管辖北美西班牙领地。",
    enDesc: "Spain created the Viceroyalty of New Spain, ruling its North American lands from Mexico City." },
  { year: 1565, t: 2, coord: [-81.31, 29.89], zh: "圣奥古斯丁建城", en: "St. Augustine Founded", tlEn: "St. Augustine",
    zhPlace: "佛罗里达（美国）", enPlace: "Florida (USA)",
    zhDesc: "西班牙建立圣奥古斯丁，是今美国境内最古老的欧洲人持续定居城市。",
    enDesc: "Spain founded St. Augustine, the oldest continuously inhabited European settlement in the present-day US." },
  { year: 1607, coord: [-76.78, 37.21], zh: "詹姆斯敦", en: "Jamestown", tlEn: "Jamestown",
    zhPlace: "弗吉尼亚（美国）", enPlace: "Virginia (USA)",
    zhDesc: "英国人在弗吉尼亚建立詹姆斯敦，是英国在北美第一个永久殖民地。",
    enDesc: "The English founded Jamestown in Virginia, their first permanent colony in North America." },
  { year: 1608, t: 2, coord: [-71.21, 46.81], zh: "魁北克建城", en: "Founding of Quebec", tlEn: "Quebec",
    zhPlace: "魁北克（加拿大）", enPlace: "Quebec (Canada)",
    zhDesc: "尚普兰建立魁北克城，新法兰西殖民地由此发展。",
    enDesc: "Champlain founded Quebec City, the heart of New France." },
  { year: 1619, t: 2, coord: [-76.3, 37.0], zh: "第一批非洲奴隶到弗吉尼亚", en: "First Enslaved Africans in Virginia", tlEn: "1619",
    zhPlace: "弗吉尼亚（美国）", enPlace: "Virginia (USA)",
    zhDesc: "约二十名非洲人被运抵弗吉尼亚，标志英属北美奴隶制的开端。",
    enDesc: "About twenty Africans were brought to Virginia, marking the start of slavery in British North America." },
  { year: 1620, coord: [-70.66, 41.96], zh: "五月花号", en: "Mayflower", tlEn: "Mayflower",
    zhPlace: "普利茅斯（美国）", enPlace: "Plymouth (USA)",
    zhDesc: "清教徒乘五月花号抵达普利茅斯，签订《五月花号公约》。",
    enDesc: "Pilgrims on the Mayflower landed at Plymouth and signed the Mayflower Compact." },
  { year: 1626, t: 2, coord: [-74.01, 40.7], zh: "新阿姆斯特丹", en: "New Amsterdam", tlEn: "New Amsterdam",
    zhPlace: "曼哈顿（美国）", enPlace: "Manhattan (USA)",
    zhDesc: "荷兰人买下曼哈顿岛建立新阿姆斯特丹，1664年被英国夺取改名纽约。",
    enDesc: "The Dutch bought Manhattan and founded New Amsterdam; England took it in 1664 and renamed it New York." },
  { year: 1680, t: 2, coord: [-105.94, 35.69], zh: "普韦布洛起义", en: "Pueblo Revolt", tlEn: "Pueblo Revolt",
    zhPlace: "圣菲（美国）", enPlace: "Santa Fe (USA)",
    zhDesc: "普韦布洛人起义赶走新墨西哥的西班牙殖民者，坚持了十二年。",
    enDesc: "The Pueblo peoples drove the Spanish out of New Mexico for twelve years." },
  { year: 1692, t: 2, coord: [-70.9, 42.52], zh: "塞勒姆审巫案", en: "Salem Witch Trials", tlEn: "Salem",
    zhPlace: "塞勒姆（美国）", enPlace: "Salem (USA)",
    zhDesc: "马萨诸塞的塞勒姆发生审巫案，二十人被处死。",
    enDesc: "Witch trials in Salem, Massachusetts, led to twenty executions." },
  { year: 1754, endYear: 1763, coord: [-80.0, 40.44], zh: "法国—印第安人战争", en: "French and Indian War", tlEn: "French & Indian War",
    zhPlace: "匹兹堡（美国）", enPlace: "Pittsburgh (USA)",
    zhDesc: "英法在北美争霸（七年战争的一部分），法国战败，把加拿大割让给英国。",
    enDesc: "Britain and France fought for North America (part of the Seven Years' War); France lost and ceded Canada." },
  { year: 1759, t: 2, coord: [-71.22, 46.8], zh: "亚伯拉罕平原战役", en: "Battle of the Plains of Abraham", tlEn: "Quebec 1759",
    zhPlace: "魁北克（加拿大）", enPlace: "Quebec (Canada)",
    zhDesc: "英军攻占魁北克，决定了法属北美的命运。",
    enDesc: "British troops took Quebec, sealing the fate of French North America." },
  { year: 1773, t: 2, coord: [-71.05, 42.35], zh: "波士顿倾茶事件", en: "Boston Tea Party", tlEn: "Tea Party",
    zhPlace: "波士顿（美国）", enPlace: "Boston (USA)",
    zhDesc: "波士顿殖民者把英国东印度公司的茶叶倒入海中，抗议英国征税。",
    enDesc: "Boston colonists dumped East India Company tea into the harbour to protest British taxes." },
  { year: 1775, endYear: 1783, coord: [-71.06, 42.36], zh: "美国独立战争", en: "American Revolutionary War", tlEn: "Revolutionary War",
    zhPlace: "列克星敦（美国）", enPlace: "Lexington (USA)",
    zhDesc: "北美十三个殖民地在列克星敦打响反英战争，在法国援助下取得胜利。",
    enDesc: "The thirteen colonies fought Britain from Lexington onward and won with French help." },
  { year: 1776, coord: [-75.15, 39.95], zh: "《独立宣言》", en: "Declaration of Independence", tlEn: "Independence",
    zhPlace: "费城（美国）", enPlace: "Philadelphia (USA)",
    zhDesc: "7月4日大陆会议在费城通过杰斐逊起草的《独立宣言》，美国诞生。",
    enDesc: "On 4 July the Continental Congress adopted Jefferson's Declaration of Independence in Philadelphia." },
  { year: 1787, t: 2, coord: [-75.151, 39.949], zh: "美国宪法", en: "US Constitution", tlEn: "Constitution",
    zhPlace: "费城（美国）", enPlace: "Philadelphia (USA)",
    zhDesc: "制宪会议在费城制定美国宪法，1789年华盛顿就任首任总统。",
    enDesc: "The Constitutional Convention drafted the US Constitution; Washington became the first president in 1789." },
  { year: 1791, endYear: 1804, coord: [-72.34, 18.54], zh: "海地革命", en: "Haitian Revolution", tlEn: "Haitian Revolution",
    zhPlace: "圣多明各（海地）", enPlace: "Saint-Domingue (Haiti)",
    zhDesc: "杜桑·卢维杜尔领导奴隶起义，1804年海地独立，是第一个由获得自由的奴隶建立的国家。",
    enDesc: "Toussaint Louverture led an uprising of the enslaved; in 1804 Haiti became the first state founded by formerly enslaved people." },
  { year: 1803, coord: [-90.07, 29.95], zh: "路易斯安那购地", en: "Louisiana Purchase", tlEn: "Louisiana Purchase",
    zhPlace: "新奥尔良（美国）", enPlace: "New Orleans (USA)",
    zhDesc: "美国以一千五百万美元从拿破仑手中买下路易斯安那，国土面积翻倍。",
    enDesc: "The US bought Louisiana from Napoleon for $15 million, doubling its size." },
  { year: 1804, endYear: 1806, t: 2, coord: [-90.2, 38.6], zh: "刘易斯与克拉克远征", en: "Lewis and Clark Expedition", tlEn: "Lewis & Clark",
    zhPlace: "圣路易斯（美国）", enPlace: "St. Louis (USA)",
    zhDesc: "刘易斯与克拉克从圣路易斯出发，横穿大陆抵达太平洋。",
    enDesc: "Lewis and Clark crossed the continent from St. Louis to the Pacific." },
  { year: 1810, coord: [-100.93, 21.16], zh: "墨西哥独立战争", en: "Mexican War of Independence", tlEn: "Grito de Dolores",
    zhPlace: "多洛雷斯（墨西哥）", enPlace: "Dolores (Mexico)",
    zhDesc: "伊达尔戈神父发出“多洛雷斯呼声”，墨西哥独立战争开始，1821年墨西哥独立。",
    enDesc: "Father Hidalgo's 'Cry of Dolores' began the war of independence; Mexico won independence in 1821." },
  { year: 1812, endYear: 1815, t: 2, coord: [-77.04, 38.89], zh: "1812年战争", en: "War of 1812", tlEn: "War of 1812",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "美英再次开战，英军焚烧白宫，加拿大守住了边界。",
    enDesc: "The US and Britain fought again; the British burned the White House and Canada held its border." },
  { year: 1823, t: 2, coord: [-77.03, 38.9], zh: "门罗主义", en: "Monroe Doctrine", tlEn: "Monroe Doctrine",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "门罗总统宣布欧洲不得再干涉美洲事务。",
    enDesc: "President Monroe declared the Americas closed to further European colonisation." },
  { year: 1830, endYear: 1838, t: 2, coord: [-84.0, 35.0], zh: "血泪之路", en: "Trail of Tears", tlEn: "Trail of Tears",
    zhPlace: "美国东南部", enPlace: "Southeastern USA",
    zhDesc: "美国《印第安人迁移法》强迫切罗基等民族西迁，数千人死于途中。",
    enDesc: "The Indian Removal Act forced the Cherokee and other nations west; thousands died on the way." },
  { year: 1846, endYear: 1848, coord: [-99.13, 19.43], zh: "美墨战争", en: "Mexican–American War", tlEn: "US–Mexico War",
    zhPlace: "墨西哥城", enPlace: "Mexico City",
    zhDesc: "美国击败墨西哥，获得加利福尼亚、新墨西哥等大片领土。",
    enDesc: "The US defeated Mexico and took California, New Mexico and other vast lands." },
  { year: 1848, t: 2, coord: [-120.89, 38.8], zh: "加州淘金热", en: "California Gold Rush", tlEn: "Gold Rush",
    zhPlace: "萨特磨坊（美国）", enPlace: "Sutter's Mill (USA)",
    zhDesc: "加州发现黄金，数十万人涌入，其中包括大量华工。",
    enDesc: "Gold was found in California and hundreds of thousands rushed in, including many Chinese workers." },
  { year: 1861, endYear: 1865, coord: [-77.43, 37.54], zh: "美国南北战争", en: "American Civil War", tlEn: "Civil War",
    zhPlace: "里士满（美国）", enPlace: "Richmond (USA)",
    zhDesc: "南方十一州脱离联邦，林肯领导北方作战四年，联邦获胜，奴隶制被废除。",
    enDesc: "Eleven southern states seceded; Lincoln led the Union through four years of war, the Union won and slavery ended." },
  { year: 1863, t: 2, coord: [-77.23, 39.81], zh: "葛底斯堡战役", en: "Battle of Gettysburg", tlEn: "Gettysburg",
    zhPlace: "葛底斯堡（美国）", enPlace: "Gettysburg (USA)",
    zhDesc: "北军在葛底斯堡击退李将军，林肯发表著名的葛底斯堡演说。",
    enDesc: "The Union turned back Lee at Gettysburg, and Lincoln gave his Gettysburg Address." },
  { year: 1865, t: 2, coord: [-77.02, 38.9], zh: "林肯遇刺", en: "Lincoln Assassinated", tlEn: "Lincoln Killed",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "内战结束几天后，林肯在福特剧院遇刺身亡。",
    enDesc: "Days after the war ended, Lincoln was assassinated at Ford's Theatre." },
  { year: 1867, coord: [-75.7, 45.42], zh: "加拿大联邦成立", en: "Canadian Confederation", tlEn: "Canada",
    zhPlace: "渥太华（加拿大）", enPlace: "Ottawa (Canada)",
    zhDesc: "英属北美各省联合成立加拿大自治领。",
    enDesc: "British North American provinces united as the Dominion of Canada." },
  { year: 1867, t: 2, coord: [-135.33, 57.05], zh: "美国购买阿拉斯加", en: "Alaska Purchase", tlEn: "Alaska",
    zhPlace: "锡特卡（美国）", enPlace: "Sitka (USA)",
    zhDesc: "美国以七百二十万美元从俄国购得阿拉斯加。",
    enDesc: "The US bought Alaska from Russia for $7.2 million." },
  { year: 1869, t: 2, coord: [-112.55, 41.62], zh: "横贯大陆铁路", en: "Transcontinental Railroad", tlEn: "Railroad",
    zhPlace: "普罗蒙特里（美国）", enPlace: "Promontory (USA)",
    zhDesc: "美国第一条横贯大陆铁路在犹他接轨，华工承担了西段最艰险的工程。",
    enDesc: "The first transcontinental railroad was joined in Utah; Chinese workers built its hardest western section." },
  { year: 1882, t: 2, coord: [-77.03, 38.89], zh: "排华法案", en: "Chinese Exclusion Act", tlEn: "Exclusion Act",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "美国通过《排华法案》，禁止华工入境，直到1943年才废除。",
    enDesc: "The US passed the Chinese Exclusion Act, barring Chinese labourers until 1943." },
  { year: 1890, t: 2, coord: [-102.19, 43.14], zh: "伤膝河大屠杀", en: "Wounded Knee Massacre", tlEn: "Wounded Knee",
    zhPlace: "南达科他（美国）", enPlace: "South Dakota (USA)",
    zhDesc: "美军屠杀拉科塔人，标志北美印第安战争的终结。",
    enDesc: "US troops massacred the Lakota at Wounded Knee, the end of the Indian Wars." },
  { year: 1898, coord: [-82.36, 23.14], zh: "美西战争", en: "Spanish–American War", tlEn: "Spanish–American War",
    zhPlace: "哈瓦那（古巴）", enPlace: "Havana (Cuba)",
    zhDesc: "美国击败西班牙，古巴独立，美国取得波多黎各、关岛和菲律宾。",
    enDesc: "The US defeated Spain; Cuba became independent and the US took Puerto Rico, Guam and the Philippines." },
  { year: 1910, endYear: 1920, coord: [-99.13, 19.43], zh: "墨西哥革命", en: "Mexican Revolution", tlEn: "Mexican Revolution",
    zhPlace: "墨西哥城", enPlace: "Mexico City",
    zhDesc: "反对迪亚斯独裁的革命爆发，比利亚、萨帕塔等领袖崛起，1917年颁布新宪法。",
    enDesc: "A revolution against Díaz's dictatorship brought leaders like Villa and Zapata; a new constitution followed in 1917." },
  { year: 1914, coord: [-79.92, 9.08], zh: "巴拿马运河通航", en: "Panama Canal Opens", tlEn: "Panama Canal",
    zhPlace: "巴拿马", enPlace: "Panama",
    zhDesc: "美国修建的巴拿马运河通航，连接大西洋和太平洋。",
    enDesc: "The US-built Panama Canal opened, linking the Atlantic and Pacific." },
  { year: 1917, t: 2, coord: [-77.035, 38.895], zh: "美国参加一战", en: "US Enters World War I", tlEn: "US Enters WWI",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "美国对德宣战，派兵赴欧，加速协约国胜利。",
    enDesc: "The US declared war on Germany and sent troops to Europe, hastening Allied victory." },
  { year: 1920, t: 2, coord: [-77.03, 38.897], zh: "美国妇女获得选举权", en: "Women's Suffrage in the US", tlEn: "Women's Vote",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "宪法第十九修正案生效，美国妇女获得选举权。",
    enDesc: "The Nineteenth Amendment gave American women the vote." },
  { year: 1929, coord: [-74.01, 40.71], zh: "华尔街股灾与大萧条", en: "Wall Street Crash", tlEn: "Great Depression",
    zhPlace: "纽约（美国）", enPlace: "New York (USA)",
    zhDesc: "纽约股市崩盘，引发席卷全球的大萧条。",
    enDesc: "The New York stock market crashed, setting off the worldwide Great Depression." },
  { year: 1933, t: 2, coord: [-77.036, 38.898], zh: "罗斯福新政", en: "The New Deal", tlEn: "New Deal",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "罗斯福就任总统，推行新政以救济、复兴和改革经济。",
    enDesc: "Franklin Roosevelt took office and launched the New Deal for relief, recovery and reform." },
  { year: 1938, t: 2, coord: [-99.14, 19.42], zh: "墨西哥石油国有化", en: "Mexican Oil Expropriation", tlEn: "Oil Nationalised",
    zhPlace: "墨西哥城", enPlace: "Mexico City",
    zhDesc: "卡德纳斯总统把外国石油公司收归国有。",
    enDesc: "President Cárdenas nationalised the foreign oil companies." },
  { year: 1941, coord: [-157.95, 21.36], zh: "珍珠港事件", en: "Attack on Pearl Harbor", tlEn: "Pearl Harbor",
    zhPlace: "珍珠港（夏威夷）", enPlace: "Pearl Harbor (Hawaii)",
    zhDesc: "日本偷袭珍珠港，美国对日宣战，全面参加第二次世界大战。",
    enDesc: "Japan attacked Pearl Harbor and the US entered World War II." },
  { year: 1945, t: 2, coord: [-106.48, 33.68], zh: "第一颗原子弹", en: "First Atomic Bomb", tlEn: "Trinity Test",
    zhPlace: "新墨西哥（美国）", enPlace: "New Mexico (USA)",
    zhDesc: "美国在新墨西哥沙漠成功试爆第一颗原子弹，同年在日本投下两颗。",
    enDesc: "The US tested the first atomic bomb in New Mexico and dropped two on Japan that year." },
  { year: 1945, t: 2, coord: [-122.42, 37.78], zh: "联合国成立", en: "United Nations Founded", tlEn: "UN",
    zhPlace: "旧金山（美国）", enPlace: "San Francisco (USA)",
    zhDesc: "五十国在旧金山签署《联合国宪章》，总部后设在纽约。",
    enDesc: "Fifty nations signed the UN Charter in San Francisco; its headquarters later went to New York." },
  { year: 1954, t: 2, coord: [-77.01, 38.89], zh: "布朗诉教育委员会案", en: "Brown v. Board of Education", tlEn: "Brown v. Board",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "美国最高法院裁定公立学校种族隔离违宪。",
    enDesc: "The US Supreme Court ruled segregation in public schools unconstitutional." },
  { year: 1959, coord: [-82.38, 23.13], zh: "古巴革命", en: "Cuban Revolution", tlEn: "Cuban Revolution",
    zhPlace: "哈瓦那（古巴）", enPlace: "Havana (Cuba)",
    zhDesc: "卡斯特罗领导的游击队推翻巴蒂斯塔，后来古巴倒向苏联。",
    enDesc: "Castro's guerrillas overthrew Batista; Cuba later allied with the Soviet Union." },
  { year: 1962, coord: [-80.0, 22.5], zh: "古巴导弹危机", en: "Cuban Missile Crisis", tlEn: "Missile Crisis",
    zhPlace: "古巴", enPlace: "Cuba",
    zhDesc: "美国发现苏联在古巴部署导弹，双方对峙十三天，世界濒临核战争。",
    enDesc: "The US found Soviet missiles in Cuba; a 13-day standoff brought the world to the brink of nuclear war." },
  { year: 1963, coord: [-77.05, 38.89], zh: "“我有一个梦想”", en: "'I Have a Dream'", tlEn: "I Have a Dream",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "马丁·路德·金在华盛顿大游行中发表演说，次年《民权法案》通过。",
    enDesc: "Martin Luther King Jr. spoke at the March on Washington; the Civil Rights Act passed the next year." },
  { year: 1963, t: 2, coord: [-96.81, 32.78], zh: "肯尼迪遇刺", en: "Kennedy Assassinated", tlEn: "JFK Killed",
    zhPlace: "达拉斯（美国）", enPlace: "Dallas (USA)",
    zhDesc: "肯尼迪总统在达拉斯遇刺身亡。",
    enDesc: "President Kennedy was assassinated in Dallas." },
  { year: 1969, coord: [-80.6, 28.57], zh: "阿波罗登月", en: "Apollo 11 Moon Landing", tlEn: "Moon Landing",
    zhPlace: "卡纳维拉尔角（美国）", enPlace: "Cape Canaveral (USA)",
    zhDesc: "阿波罗11号从佛罗里达发射，阿姆斯特朗成为第一个登上月球的人。",
    enDesc: "Apollo 11 launched from Florida and Neil Armstrong became the first person on the Moon." },
  { year: 1974, t: 2, coord: [-77.04, 38.9], zh: "水门事件", en: "Watergate", tlEn: "Watergate",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "尼克松因水门事件辞职，是唯一辞职的美国总统。",
    enDesc: "Nixon resigned over Watergate, the only US president to do so." },
  { year: 1994, coord: [-99.13, 19.43], zh: "北美自由贸易协定", en: "NAFTA", tlEn: "NAFTA",
    zhPlace: "墨西哥城", enPlace: "Mexico City",
    zhDesc: "美国、加拿大、墨西哥组成北美自由贸易区。",
    enDesc: "The US, Canada and Mexico formed the North American Free Trade Area." },
  { year: 1999, t: 2, coord: [-79.92, 9.0], zh: "巴拿马运河归还", en: "Panama Canal Handover", tlEn: "Canal Handover",
    zhPlace: "巴拿马", enPlace: "Panama",
    zhDesc: "美国把巴拿马运河主权交还巴拿马。",
    enDesc: "The US handed the Panama Canal over to Panama." },
  { year: 2001, coord: [-74.01, 40.71], zh: "“9·11”事件", en: "September 11 Attacks", tlEn: "9/11",
    zhPlace: "纽约（美国）", enPlace: "New York (USA)",
    zhDesc: "恐怖分子劫持客机撞毁纽约世贸中心双塔，近三千人遇难，美国随后发动反恐战争。",
    enDesc: "Terrorists flew hijacked planes into the World Trade Center; nearly 3,000 died and the US launched its war on terror." },
  { year: 2008, t: 2, coord: [-74.0, 40.7], zh: "金融危机", en: "Financial Crisis", tlEn: "Financial Crisis",
    zhPlace: "纽约（美国）", enPlace: "New York (USA)",
    zhDesc: "雷曼兄弟破产引发全球金融危机。",
    enDesc: "The collapse of Lehman Brothers triggered a global financial crisis." },
  { year: 2009, t: 2, coord: [-77.036, 38.8977], zh: "奥巴马就任", en: "Obama Inaugurated", tlEn: "Obama",
    zhPlace: "华盛顿（美国）", enPlace: "Washington (USA)",
    zhDesc: "奥巴马就任美国第一位非裔总统。",
    enDesc: "Barack Obama became the first African American president of the US." },
  { year: 2010, t: 2, coord: [-72.33, 18.54], zh: "海地大地震", en: "Haiti Earthquake", tlEn: "Haiti Quake",
    zhPlace: "太子港（海地）", enPlace: "Port-au-Prince (Haiti)",
    zhDesc: "海地发生七级大地震，二十余万人遇难。",
    enDesc: "A magnitude-7 earthquake struck Haiti, killing over 200,000." },
  { year: 2020, coord: [-73.95, 40.75], zh: "新冠疫情", en: "COVID-19 Pandemic", tlEn: "COVID-19",
    zhPlace: "纽约（美国）", enPlace: "New York (USA)",
    zhDesc: "新冠疫情重创美洲，美国和巴西的死亡人数居世界前列。",
    enDesc: "COVID-19 hit the Americas hard; the US and Brazil had among the world's highest death tolls." }
];

/* ---------- 每个时期的关键人物 ---------- */
window.AM_PEOPLE = {
 "古典时期": [
  {
   "zh": "帕卡尔大王",
   "en": "Pakal the Great"
  },
  {
   "zh": "火焰诞生",
   "en": "Siyaj K'ak'"
  },
  {
   "zh": "雅克斯·努恩·阿因",
   "en": "Yax Nuun Ahiin"
  }
 ],
 "后古典时期": [
  {
   "zh": "莱夫·埃里克松",
   "en": "Leif Erikson"
  },
  {
   "zh": "托皮尔岑",
   "en": "Topiltzin Quetzalcoatl"
  }
 ],
 "阿兹特克帝国": [
  {
   "zh": "伊茨科阿特尔",
   "en": "Itzcoatl"
  },
  {
   "zh": "内萨瓦尔科约特尔",
   "en": "Nezahualcoyotl"
  },
  {
   "zh": "蒙特祖马一世",
   "en": "Moctezuma I"
  },
  {
   "zh": "阿维特索特尔",
   "en": "Ahuitzotl"
  }
 ],
 "征服与殖民开端": [
  {
   "zh": "哥伦布",
   "en": "Columbus"
  },
  {
   "zh": "科尔特斯",
   "en": "Hernán Cortés"
  },
  {
   "zh": "蒙特祖马二世",
   "en": "Moctezuma II"
  },
  {
   "zh": "拉斯卡萨斯",
   "en": "Las Casas"
  },
  {
   "zh": "雅克·卡蒂埃",
   "en": "Jacques Cartier"
  }
 ],
 "殖民时代": [
  {
   "zh": "尚普兰",
   "en": "Champlain"
  },
  {
   "zh": "波卡洪塔斯",
   "en": "Pocahontas"
  },
  {
   "zh": "威廉·佩恩",
   "en": "William Penn"
  },
  {
   "zh": "本杰明·富兰克林",
   "en": "Benjamin Franklin"
  }
 ],
 "革命与独立": [
  {
   "zh": "华盛顿",
   "en": "George Washington"
  },
  {
   "zh": "杰斐逊",
   "en": "Thomas Jefferson"
  },
  {
   "zh": "汉密尔顿",
   "en": "Alexander Hamilton"
  },
  {
   "zh": "杜桑·卢维杜尔",
   "en": "Toussaint Louverture"
  },
  {
   "zh": "伊达尔戈",
   "en": "Miguel Hidalgo"
  }
 ],
 "扩张与国家建设": [
  {
   "zh": "杰克逊",
   "en": "Andrew Jackson"
  },
  {
   "zh": "林肯",
   "en": "Abraham Lincoln"
  },
  {
   "zh": "华雷斯",
   "en": "Benito Juárez"
  },
  {
   "zh": "坐牛",
   "en": "Sitting Bull"
  },
  {
   "zh": "麦克唐纳",
   "en": "John A. Macdonald"
  },
  {
   "zh": "萨帕塔",
   "en": "Emiliano Zapata"
  }
 ],
 "大战与大萧条": [
  {
   "zh": "威尔逊",
   "en": "Woodrow Wilson"
  },
  {
   "zh": "富兰克林·罗斯福",
   "en": "Franklin D. Roosevelt"
  },
  {
   "zh": "卡德纳斯",
   "en": "Lázaro Cárdenas"
  },
  {
   "zh": "爱因斯坦",
   "en": "Albert Einstein"
  }
 ],
 "冷战": [
  {
   "zh": "杜鲁门",
   "en": "Harry Truman"
  },
  {
   "zh": "卡斯特罗",
   "en": "Fidel Castro"
  },
  {
   "zh": "肯尼迪",
   "en": "John F. Kennedy"
  },
  {
   "zh": "马丁·路德·金",
   "en": "Martin Luther King Jr."
  },
  {
   "zh": "里根",
   "en": "Ronald Reagan"
  }
 ],
 "当代北美": [
  {
   "zh": "克林顿",
   "en": "Bill Clinton"
  },
  {
   "zh": "小布什",
   "en": "George W. Bush"
  },
  {
   "zh": "奥巴马",
   "en": "Barack Obama"
  },
  {
   "zh": "特鲁多",
   "en": "Justin Trudeau"
  }
 ]
};
