/* 第二层大事件（t:2，时间轴上放在下面一行）、每个朝代的关键人物 */
window.MAJOR_EVENTS.push(
  { name: "孔子周游列国", year: -497, endYear: -484, t: 2, place: "曲阜（今山东）", coord: [116.99, 35.58],
    desc: "孔子离开鲁国，带领弟子周游卫、宋、陈、蔡等国推行仁政主张，十四年后返鲁整理典籍、兴办私学，儒家思想由此传世。" },
  { name: "商鞅变法", year: -356, endYear: -338, t: 2, place: "栎阳、咸阳（今陕西）", coord: [109.2, 34.6],
    desc: "秦孝公任用商鞅变法：奖励耕战、废井田、行县制、连坐法，使秦国迅速富强，为统一六国奠定基础。" },
  { name: "长平之战", year: -260, t: 2, place: "长平（今山西高平）", coord: [112.92, 35.8],
    desc: "秦将白起在长平大败赵军，坑杀降卒约四十万，六国再无力抗衡秦国。" },
  { name: "焚书坑儒", year: -213, endYear: -212, t: 2, place: "咸阳（今陕西）", coord: [108.7, 34.33],
    desc: "秦始皇采纳李斯建议焚烧《诗》《书》和百家语，次年坑杀诸生四百余人，以统一思想。" },
  { name: "陈胜吴广起义", year: -209, t: 2, place: "大泽乡（今安徽宿州）", coord: [117.25, 33.5],
    desc: "戍卒陈胜、吴广在大泽乡揭竿而起，喊出“王侯将相宁有种乎”，引发反秦浪潮，秦朝三年后灭亡。" },
  { name: "张骞出使西域", year: -138, endYear: -126, t: 2, place: "长安（今陕西西安）", coord: [108.94, 34.27],
    desc: "汉武帝派张骞出使西域联络大月氏，历时十三年归来，开辟了通往中亚的丝绸之路。" },
  { name: "赤壁之战", year: 208, t: 2, place: "赤壁（今湖北赤壁）", coord: [113.95, 29.87],
    desc: "孙权、刘备联军以火攻大败曹操，奠定三国鼎立格局。" },
  { name: "孝文帝改革", year: 494, t: 2, place: "洛阳（今河南）", coord: [112.45, 34.62],
    desc: "北魏孝文帝迁都洛阳，推行汉化：改汉姓、穿汉服、说汉语、与汉族通婚，促进民族融合。" },
  { name: "开凿大运河", year: 605, endYear: 610, t: 2, place: "洛阳、江都（今扬州）", coord: [115.5, 33.8],
    desc: "隋炀帝征发百万民工开凿以洛阳为中心、北达涿郡、南至余杭的大运河，沟通南北经济。" },
  { name: "玄武门之变", year: 626, t: 2, place: "长安（今陕西西安）", coord: [108.94, 34.28],
    desc: "秦王李世民在玄武门伏杀太子李建成、齐王李元吉，随后即位为唐太宗，开创“贞观之治”。" },
  { name: "玄奘西行", year: 629, endYear: 645, t: 2, place: "长安—天竺", coord: [108.95, 34.26],
    desc: "高僧玄奘西行天竺求法，历时十七年带回佛经六百余部，著《大唐西域记》。" },
  { name: "黄巢起义", year: 875, endYear: 884, t: 2, place: "长安（今陕西西安）", coord: [108.93, 34.27],
    desc: "黄巢率农民军转战南北，攻入长安称帝，虽被镇压，唐朝已名存实亡。" },
  { name: "陈桥兵变", year: 960, t: 2, place: "陈桥驿（今河南封丘）", coord: [114.42, 35.03],
    desc: "后周大将赵匡胤在陈桥驿“黄袍加身”，建立宋朝，后“杯酒释兵权”。" },
  { name: "王安石变法", year: 1069, endYear: 1085, t: 2, place: "开封（今河南）", coord: [114.31, 34.8],
    desc: "宋神宗任用王安石推行青苗法、募役法等新法以富国强兵，引发新旧党争。" },
  { name: "成吉思汗建国", year: 1206, t: 2, place: "斡难河源（今蒙古国）", coord: [108.6, 48.8],
    desc: "铁木真统一蒙古各部，在斡难河源被推举为成吉思汗，大蒙古国建立，随即四处征伐。" },
  { name: "郑和下西洋", year: 1405, endYear: 1433, t: 2, place: "刘家港（今江苏太仓）", coord: [121.13, 31.5],
    desc: "明成祖命郑和率庞大船队七下西洋，最远到达东非，是大航海时代前规模最大的远洋航行。" },
  { name: "土木堡之变", year: 1449, t: 2, place: "土木堡（今河北怀来）", coord: [115.4, 40.4],
    desc: "明英宗亲征瓦剌，在土木堡兵败被俘，于谦组织北京保卫战。" },
  { name: "张居正改革", year: 1573, endYear: 1582, t: 2, place: "北京", coord: [116.4, 39.91],
    desc: "首辅张居正推行考成法和“一条鞭法”，整顿吏治财政，明朝出现短暂中兴。" },
  { name: "康熙平三藩", year: 1673, endYear: 1681, t: 2, place: "云南、福建、广东", coord: [102.7, 25.04],
    desc: "康熙帝下令撤藩，吴三桂等三藩起兵，历时八年被平定，清朝统治巩固。" },
  { name: "鸦片战争", year: 1840, endYear: 1842, t: 2, place: "虎门（今广东东莞）", coord: [113.67, 22.8],
    desc: "林则徐虎门销烟后英国发动战争，清朝战败签订《南京条约》，割让香港岛，中国近代史开端。" },
  { name: "太平天国运动", year: 1851, endYear: 1864, t: 2, place: "天京（今江苏南京）", coord: [118.78, 32.06],
    desc: "洪秀全在金田起义，建都天京，席卷半个中国，战乱死亡人数数以千万计。" },
  { name: "甲午战争", year: 1894, endYear: 1895, t: 2, place: "威海（今山东）", coord: [122.12, 37.5],
    desc: "清朝在中日甲午战争中战败，北洋水师覆灭，签订《马关条约》割让台湾。" },
  { name: "戊戌变法", year: 1898, t: 2, place: "北京", coord: [116.39, 39.92],
    desc: "光绪帝任用康有为、梁启超推行变法，百日后被慈禧太后发动政变终止，谭嗣同等六君子遇害。" },
  { name: "五四运动", year: 1919, t: 2, place: "北京", coord: [116.4, 39.9],
    desc: "巴黎和会外交失败激起北京学生游行，新文化运动深入，民主与科学思想广泛传播。" },
  { name: "全面抗战", year: 1937, endYear: 1945, t: 2, place: "卢沟桥（今北京丰台）", coord: [116.21, 39.85],
    desc: "七七事变后中国全面抗日，历经八年，伤亡三千五百万以上，1945年日本投降。" },
  { name: "南京大屠杀", year: 1937, t: 2, place: "南京", coord: [118.79, 32.05],
    desc: "日军攻陷南京后进行长达六周的屠杀，大量平民和战俘遇害。" },
  { name: "国共内战", year: 1946, endYear: 1949, t: 2, place: "东北、华北、华东", coord: [117.2, 34.26],
    desc: "抗战结束后国共全面内战，经辽沈、淮海、平津三大战役，国民党败退台湾。" },
  { name: "抗美援朝", year: 1950, endYear: 1953, t: 2, place: "鸭绿江（今辽宁丹东）", coord: [124.38, 40.12],
    desc: "中国人民志愿军入朝与美军为首的联合国军作战，1953年签订停战协定。" },
  { name: "反右运动", year: 1957, t: 2, place: "北京", coord: [116.38, 39.9],
    desc: "“百花齐放”后转为反右运动，约五十五万知识分子被打成右派。" },
  { name: "大跃进", year: 1958, endYear: 1960, t: 2, place: "全国", coord: [113.66, 34.76],
    desc: "全国大炼钢铁、办人民公社，浮夸风盛行，经济严重失调，随后发生三年大饥荒，数千万人非正常死亡。" },
  { name: "文化大革命", year: 1966, endYear: 1976, t: 2, place: "北京", coord: [116.39, 39.9],
    desc: "毛泽东发动文化大革命，红卫兵运动席卷全国，大批干部、知识分子遭迫害，文物古迹被毁，十年动乱。" },
  { name: "林彪事件", year: 1971, t: 2, place: "温都尔汗（蒙古国）", coord: [110.4, 47.0],
    desc: "中共副主席林彪乘机外逃，坠毁于蒙古温都尔汗。" },
  { name: "尼克松访华", year: 1972, t: 2, place: "北京", coord: [116.41, 39.9],
    desc: "美国总统尼克松访华，中美发表《上海公报》，打破两国隔绝。" },
  { name: "唐山大地震", year: 1976, t: 2, place: "唐山（今河北）", coord: [118.18, 39.63],
    desc: "7.8级大地震摧毁唐山，约二十四万人遇难；同年毛泽东去世，“四人帮”被粉碎。" },
  { name: "改革开放", year: 1978, t: 2, place: "北京", coord: [116.37, 39.91],
    desc: "十一届三中全会确立改革开放，农村实行家庭联产承包，设立经济特区，中国经济开始高速增长。" },
  { name: "六四事件", year: 1989, t: 2, place: "天安门广场（北京）", coord: [116.39, 39.905],
    desc: "以悼念胡耀邦为起点的学生民主运动，6月4日遭军队武力清场，大批平民死伤。" },
  { name: "邓小平南巡", year: 1992, t: 2, place: "深圳（今广东）", coord: [114.06, 22.54],
    desc: "邓小平视察深圳等地发表讲话，推动市场经济改革全面加速。" },
  { name: "香港回归", year: 1997, t: 2, place: "香港", coord: [114.17, 22.3],
    desc: "英国把香港主权移交中国，实行“一国两制”。" },
  { name: "汶川地震", year: 2008, t: 2, place: "汶川（今四川）", coord: [103.48, 31.0],
    desc: "8.0级大地震重创四川，近七万人遇难；同年北京举办奥运会。" },
  { name: "新冠疫情", year: 2020, endYear: 2022, t: 2, place: "武汉（今湖北）", coord: [114.3, 30.59],
    desc: "新冠病毒在武汉暴发并蔓延全球；中国实行严格“清零”政策至2022年底。" });
Object.assign(window.EN_TEXT.events, {
 "孔子周游列国": {
  "tl": "Confucius' Travels",
  "name": "Confucius Travels the States",
  "place": "Qufu (Shandong)",
  "desc": "Confucius left Lu and travelled with his disciples through Wei, Song, Chen and Cai for fourteen years promoting benevolent government, then returned to teach and edit the classics, founding the Confucian tradition."
 },
 "商鞅变法": {
  "tl": "Shang Yang's Reforms",
  "name": "Reforms of Shang Yang",
  "place": "Yueyang and Xianyang (Shaanxi)",
  "desc": "Under Duke Xiao, Shang Yang rewarded farming and war, abolished the well-field system and set up counties, making Qin rich and strong and laying the groundwork for unification."
 },
 "长平之战": {
  "tl": "Changping",
  "name": "Battle of Changping",
  "place": "Changping (Gaoping, Shanxi)",
  "desc": "The Qin general Bai Qi crushed Zhao at Changping and is said to have buried 400,000 prisoners; no state could resist Qin afterwards."
 },
 "焚书坑儒": {
  "tl": "Burning of Books",
  "name": "Burning of Books and Burying of Scholars",
  "place": "Xianyang (Shaanxi)",
  "desc": "On Li Si's advice the First Emperor burned classics and philosophers' books, and the next year had over 400 scholars killed, to impose uniformity of thought."
 },
 "陈胜吴广起义": {
  "tl": "Chen Sheng Revolt",
  "name": "Chen Sheng and Wu Guang Uprising",
  "place": "Dazexiang (Suzhou, Anhui)",
  "desc": "The conscripts Chen Sheng and Wu Guang rose at Dazexiang, asking 'Are kings and generals born to it?'; revolt spread and Qin fell three years later."
 },
 "张骞出使西域": {
  "tl": "Zhang Qian",
  "name": "Zhang Qian's Mission to the Western Regions",
  "place": "Chang'an (Xi'an, Shaanxi)",
  "desc": "Emperor Wu sent Zhang Qian west to seek the Yuezhi; returning after thirteen years, he opened the Silk Road to Central Asia."
 },
 "赤壁之战": {
  "tl": "Red Cliffs",
  "name": "Battle of Red Cliffs",
  "place": "Chibi (Hubei)",
  "desc": "Sun Quan and Liu Bei's allied fleet burned Cao Cao's ships, setting up the three-way division of the Three Kingdoms."
 },
 "孝文帝改革": {
  "tl": "Xiaowen's Reforms",
  "name": "Reforms of Emperor Xiaowen",
  "place": "Luoyang (Henan)",
  "desc": "Emperor Xiaowen of Northern Wei moved the capital to Luoyang and adopted Han surnames, dress, language and intermarriage, blending northern peoples with the Han."
 },
 "开凿大运河": {
  "tl": "Grand Canal",
  "name": "Building of the Grand Canal",
  "place": "Luoyang to Jiangdu (Yangzhou)",
  "desc": "Emperor Yang of Sui used a million labourers to dig the Grand Canal linking Zhuo in the north to Yuhang in the south, joining the economies of north and south."
 },
 "玄武门之变": {
  "tl": "Xuanwu Gate",
  "name": "Xuanwu Gate Incident",
  "place": "Chang'an (Xi'an)",
  "desc": "Li Shimin ambushed and killed his brothers at the Xuanwu Gate, then became Emperor Taizong and opened the Zhenguan era of good government."
 },
 "玄奘西行": {
  "tl": "Xuanzang",
  "name": "Xuanzang's Journey to India",
  "place": "Chang'an to India",
  "desc": "The monk Xuanzang travelled to India for Buddhist scriptures, returning after seventeen years with over 600 texts and writing the Great Tang Records on the Western Regions."
 },
 "黄巢起义": {
  "tl": "Huang Chao",
  "name": "Huang Chao Rebellion",
  "place": "Chang'an (Xi'an)",
  "desc": "Huang Chao's rebels fought across China and took Chang'an; the revolt was crushed, but the Tang never recovered."
 },
 "陈桥兵变": {
  "tl": "Chenqiao Mutiny",
  "name": "Chenqiao Mutiny",
  "place": "Chenqiao (Fengqiu, Henan)",
  "desc": "The Later Zhou general Zhao Kuangyin was draped in the yellow robe by his troops at Chenqiao and founded the Song dynasty."
 },
 "王安石变法": {
  "tl": "Wang Anshi's Reforms",
  "name": "Reforms of Wang Anshi",
  "place": "Kaifeng (Henan)",
  "desc": "Emperor Shenzong backed Wang Anshi's New Policies to enrich the state and army, sparking a long feud between reformers and conservatives."
 },
 "成吉思汗建国": {
  "tl": "Genghis Khan",
  "name": "Genghis Khan Founds the Mongol Empire",
  "place": "Onon River (Mongolia)",
  "desc": "Temüjin united the Mongol tribes and was proclaimed Genghis Khan by the Onon River, founding the Mongol Empire and launching its conquests."
 },
 "郑和下西洋": {
  "tl": "Zheng He",
  "name": "Voyages of Zheng He",
  "place": "Liujiagang (Taicang, Jiangsu)",
  "desc": "The Yongle Emperor sent Zheng He's great fleets on seven voyages as far as East Africa — the largest ocean expeditions before the European Age of Discovery."
 },
 "土木堡之变": {
  "tl": "Tumu Crisis",
  "name": "Tumu Crisis",
  "place": "Tumu (Huailai, Hebei)",
  "desc": "The Zhengtong Emperor was captured by the Oirats at Tumu; Yu Qian organised the defence of Beijing."
 },
 "张居正改革": {
  "tl": "Zhang Juzheng",
  "name": "Reforms of Zhang Juzheng",
  "place": "Beijing",
  "desc": "Grand Secretary Zhang Juzheng tightened administration and introduced the Single Whip tax, briefly reviving the Ming."
 },
 "康熙平三藩": {
  "tl": "Three Feudatories",
  "name": "Revolt of the Three Feudatories",
  "place": "Yunnan, Fujian, Guangdong",
  "desc": "When Kangxi abolished the feudatories, Wu Sangui and two others rebelled; after eight years the Qing prevailed and secured its rule."
 },
 "鸦片战争": {
  "tl": "Opium War",
  "name": "First Opium War",
  "place": "Humen (Dongguan, Guangdong)",
  "desc": "After Lin Zexu destroyed opium at Humen, Britain went to war; the defeated Qing signed the Treaty of Nanking and ceded Hong Kong Island — the start of modern Chinese history."
 },
 "太平天国运动": {
  "tl": "Taiping",
  "name": "Taiping Rebellion",
  "place": "Tianjing (Nanjing)",
  "desc": "Hong Xiuquan rose at Jintian and made Nanjing his Heavenly Capital; the war swept half of China and killed tens of millions."
 },
 "甲午战争": {
  "tl": "Sino-Japanese War",
  "name": "First Sino-Japanese War",
  "place": "Weihai (Shandong)",
  "desc": "China lost the war with Japan, its Beiyang Fleet was destroyed, and the Treaty of Shimonoseki ceded Taiwan."
 },
 "戊戌变法": {
  "tl": "Hundred Days' Reform",
  "name": "Hundred Days' Reform",
  "place": "Beijing",
  "desc": "The Guangxu Emperor backed Kang Youwei and Liang Qichao's reforms; after a hundred days Empress Dowager Cixi staged a coup and six reformers were executed."
 },
 "五四运动": {
  "tl": "May Fourth",
  "name": "May Fourth Movement",
  "place": "Beijing",
  "desc": "Anger over the Paris Peace Conference led Beijing students to protest; the New Culture Movement spread ideas of democracy and science."
 },
 "全面抗战": {
  "tl": "War of Resistance",
  "name": "Second Sino-Japanese War",
  "place": "Marco Polo Bridge (Beijing)",
  "desc": "After the Marco Polo Bridge Incident, China fought Japan for eight years with over 35 million casualties until Japan's surrender in 1945."
 },
 "南京大屠杀": {
  "tl": "Nanjing Massacre",
  "name": "Nanjing Massacre",
  "place": "Nanjing",
  "desc": "After taking Nanjing, Japanese troops carried out six weeks of mass killing and rape of civilians and prisoners."
 },
 "国共内战": {
  "tl": "Civil War",
  "name": "Chinese Civil War",
  "place": "Northeast, North and East China",
  "desc": "After 1945 the Nationalists and Communists fought a full civil war; after the three great campaigns the Nationalists retreated to Taiwan."
 },
 "抗美援朝": {
  "tl": "Korean War",
  "name": "Korean War",
  "place": "Yalu River (Dandong, Liaoning)",
  "desc": "Chinese People's Volunteers entered Korea to fight UN forces led by the US; an armistice was signed in 1953."
 },
 "反右运动": {
  "tl": "Anti-Rightist",
  "name": "Anti-Rightist Campaign",
  "place": "Beijing",
  "desc": "The Hundred Flowers turned into the Anti-Rightist Campaign; some 550,000 intellectuals were labelled rightists."
 },
 "大跃进": {
  "tl": "Great Leap Forward",
  "name": "Great Leap Forward",
  "place": "Nationwide",
  "desc": "Backyard steel furnaces, people's communes and inflated reports wrecked the economy; the Great Famine that followed killed tens of millions."
 },
 "文化大革命": {
  "tl": "Cultural Revolution",
  "name": "Cultural Revolution",
  "place": "Beijing",
  "desc": "Mao launched the Cultural Revolution; Red Guards swept the country, officials and intellectuals were persecuted and heritage destroyed in ten years of turmoil."
 },
 "林彪事件": {
  "tl": "Lin Biao Incident",
  "name": "Lin Biao Incident",
  "place": "Öndörkhaan (Mongolia)",
  "desc": "Vice-Chairman Lin Biao fled by air and died when his plane crashed in Mongolia."
 },
 "尼克松访华": {
  "tl": "Nixon in China",
  "name": "Nixon Visits China",
  "place": "Beijing",
  "desc": "President Nixon visited China and the Shanghai Communiqué ended two decades of isolation between the two countries."
 },
 "唐山大地震": {
  "tl": "Tangshan Quake",
  "name": "Tangshan Earthquake",
  "place": "Tangshan (Hebei)",
  "desc": "A magnitude-7.8 quake levelled Tangshan, killing about 240,000; that year Mao died and the Gang of Four was arrested."
 },
 "改革开放": {
  "tl": "Reform & Opening",
  "name": "Reform and Opening-Up",
  "place": "Beijing",
  "desc": "The Third Plenum launched reform and opening: household farming, special economic zones and decades of rapid growth."
 },
 "六四事件": {
  "tl": "Tiananmen 1989",
  "name": "Tiananmen Square Protests and Massacre",
  "place": "Tiananmen Square, Beijing",
  "desc": "Student-led protests that began by mourning Hu Yaobang were crushed by the army on 4 June, killing many civilians."
 },
 "邓小平南巡": {
  "tl": "Southern Tour",
  "name": "Deng Xiaoping's Southern Tour",
  "place": "Shenzhen (Guangdong)",
  "desc": "Deng Xiaoping toured Shenzhen and the south, relaunching market reforms."
 },
 "香港回归": {
  "tl": "Hong Kong Handover",
  "name": "Handover of Hong Kong",
  "place": "Hong Kong",
  "desc": "Britain transferred sovereignty over Hong Kong to China under 'one country, two systems'."
 },
 "汶川地震": {
  "tl": "Sichuan Quake",
  "name": "Wenchuan Earthquake",
  "place": "Wenchuan (Sichuan)",
  "desc": "A magnitude-8.0 quake devastated Sichuan, killing nearly 70,000; Beijing hosted the Olympics the same year."
 },
 "新冠疫情": {
  "tl": "COVID-19",
  "name": "COVID-19 Pandemic",
  "place": "Wuhan (Hubei)",
  "desc": "The coronavirus broke out in Wuhan and spread worldwide; China enforced a strict zero-COVID policy until late 2022."
 }
});
window.CN_PEOPLE = {
 "夏": [
  {
   "zh": "大禹",
   "en": "Yu the Great"
  },
  {
   "zh": "启",
   "en": "Qi of Xia"
  },
  {
   "zh": "少康",
   "en": "Shaokang"
  },
  {
   "zh": "桀",
   "en": "Jie of Xia"
  }
 ],
 "商": [
  {
   "zh": "商汤",
   "en": "Tang of Shang"
  },
  {
   "zh": "伊尹",
   "en": "Yi Yin"
  },
  {
   "zh": "盘庚",
   "en": "Pan Geng"
  },
  {
   "zh": "武丁",
   "en": "Wu Ding"
  },
  {
   "zh": "妇好",
   "en": "Fu Hao"
  },
  {
   "zh": "帝辛（纣王）",
   "en": "King Zhou of Shang"
  }
 ],
 "西周": [
  {
   "zh": "周文王",
   "en": "King Wen of Zhou"
  },
  {
   "zh": "周武王",
   "en": "King Wu of Zhou"
  },
  {
   "zh": "周公旦",
   "en": "Duke of Zhou"
  },
  {
   "zh": "姜子牙",
   "en": "Jiang Ziya"
  },
  {
   "zh": "周厉王",
   "en": "King Li of Zhou"
  },
  {
   "zh": "周幽王",
   "en": "King You of Zhou"
  }
 ],
 "春秋": [
  {
   "zh": "齐桓公",
   "en": "Duke Huan of Qi"
  },
  {
   "zh": "管仲",
   "en": "Guan Zhong"
  },
  {
   "zh": "晋文公",
   "en": "Duke Wen of Jin"
  },
  {
   "zh": "孔子",
   "en": "Confucius"
  },
  {
   "zh": "老子",
   "en": "Laozi"
  },
  {
   "zh": "孙武",
   "en": "Sun Tzu"
  },
  {
   "zh": "勾践",
   "en": "Goujian"
  }
 ],
 "战国": [
  {
   "zh": "商鞅",
   "en": "Shang Yang"
  },
  {
   "zh": "孟子",
   "en": "Mencius"
  },
  {
   "zh": "庄子",
   "en": "Zhuangzi"
  },
  {
   "zh": "屈原",
   "en": "Qu Yuan"
  },
  {
   "zh": "白起",
   "en": "Bai Qi"
  },
  {
   "zh": "荀子",
   "en": "Xunzi"
  },
  {
   "zh": "韩非",
   "en": "Han Fei"
  }
 ],
 "秦": [
  {
   "zh": "秦始皇",
   "en": "Qin Shi Huang"
  },
  {
   "zh": "李斯",
   "en": "Li Si"
  },
  {
   "zh": "蒙恬",
   "en": "Meng Tian"
  },
  {
   "zh": "赵高",
   "en": "Zhao Gao"
  },
  {
   "zh": "陈胜",
   "en": "Chen Sheng"
  }
 ],
 "西汉": [
  {
   "zh": "刘邦",
   "en": "Liu Bang"
  },
  {
   "zh": "项羽",
   "en": "Xiang Yu"
  },
  {
   "zh": "韩信",
   "en": "Han Xin"
  },
  {
   "zh": "汉武帝",
   "en": "Emperor Wu of Han"
  },
  {
   "zh": "张骞",
   "en": "Zhang Qian"
  },
  {
   "zh": "司马迁",
   "en": "Sima Qian"
  },
  {
   "zh": "霍去病",
   "en": "Huo Qubing"
  }
 ],
 "新": [
  {
   "zh": "王莽",
   "en": "Wang Mang"
  }
 ],
 "东汉": [
  {
   "zh": "汉光武帝",
   "en": "Emperor Guangwu of Han"
  },
  {
   "zh": "班超",
   "en": "Ban Chao"
  },
  {
   "zh": "蔡伦",
   "en": "Cai Lun"
  },
  {
   "zh": "张衡",
   "en": "Zhang Heng"
  },
  {
   "zh": "张角",
   "en": "Zhang Jue"
  }
 ],
 "三国": [
  {
   "zh": "曹操",
   "en": "Cao Cao"
  },
  {
   "zh": "刘备",
   "en": "Liu Bei"
  },
  {
   "zh": "孙权",
   "en": "Sun Quan"
  },
  {
   "zh": "诸葛亮",
   "en": "Zhuge Liang"
  },
  {
   "zh": "关羽",
   "en": "Guan Yu"
  },
  {
   "zh": "司马懿",
   "en": "Sima Yi"
  }
 ],
 "西晋": [
  {
   "zh": "晋武帝",
   "en": "Emperor Wu of Jin"
  },
  {
   "zh": "陈寿",
   "en": "Chen Shou"
  },
  {
   "zh": "贾南风",
   "en": "Jia Nanfeng"
  }
 ],
 "东晋十六国": [
  {
   "zh": "王导",
   "en": "Wang Dao"
  },
  {
   "zh": "谢安",
   "en": "Xie An"
  },
  {
   "zh": "王羲之",
   "en": "Wang Xizhi"
  },
  {
   "zh": "陶渊明",
   "en": "Tao Yuanming"
  },
  {
   "zh": "苻坚",
   "en": "Fu Jian"
  },
  {
   "zh": "祖逖",
   "en": "Zu Ti"
  }
 ],
 "南北朝": [
  {
   "zh": "北魏孝文帝",
   "en": "Emperor Xiaowen of Northern Wei"
  },
  {
   "zh": "梁武帝",
   "en": "Emperor Wu of Liang"
  },
  {
   "zh": "祖冲之",
   "en": "Zu Chongzhi"
  },
  {
   "zh": "宇文泰",
   "en": "Yuwen Tai"
  },
  {
   "zh": "郦道元",
   "en": "Li Daoyuan"
  }
 ],
 "隋": [
  {
   "zh": "隋文帝",
   "en": "Emperor Wen of Sui"
  },
  {
   "zh": "隋炀帝",
   "en": "Emperor Yang of Sui"
  },
  {
   "zh": "杨素",
   "en": "Yang Su"
  }
 ],
 "唐": [
  {
   "zh": "唐太宗",
   "en": "Emperor Taizong of Tang"
  },
  {
   "zh": "武则天",
   "en": "Wu Zetian"
  },
  {
   "zh": "唐玄宗",
   "en": "Emperor Xuanzong of Tang"
  },
  {
   "zh": "玄奘",
   "en": "Xuanzang"
  },
  {
   "zh": "李白",
   "en": "Li Bai"
  },
  {
   "zh": "杜甫",
   "en": "Du Fu"
  },
  {
   "zh": "安禄山",
   "en": "An Lushan"
  },
  {
   "zh": "白居易",
   "en": "Bai Juyi"
  }
 ],
 "五代十国": [
  {
   "zh": "朱温",
   "en": "Zhu Wen"
  },
  {
   "zh": "石敬瑭",
   "en": "Shi Jingtang"
  },
  {
   "zh": "柴荣",
   "en": "Chai Rong"
  },
  {
   "zh": "李煜",
   "en": "Li Yu"
  }
 ],
 "北宋": [
  {
   "zh": "赵匡胤",
   "en": "Zhao Kuangyin"
  },
  {
   "zh": "范仲淹",
   "en": "Fan Zhongyan"
  },
  {
   "zh": "王安石",
   "en": "Wang Anshi"
  },
  {
   "zh": "司马光",
   "en": "Sima Guang"
  },
  {
   "zh": "苏轼",
   "en": "Su Shi"
  },
  {
   "zh": "宋徽宗",
   "en": "Emperor Huizong of Song"
  },
  {
   "zh": "沈括",
   "en": "Shen Kuo"
  }
 ],
 "南宋": [
  {
   "zh": "岳飞",
   "en": "Yue Fei"
  },
  {
   "zh": "秦桧",
   "en": "Qin Hui"
  },
  {
   "zh": "李清照",
   "en": "Li Qingzhao"
  },
  {
   "zh": "朱熹",
   "en": "Zhu Xi"
  },
  {
   "zh": "辛弃疾",
   "en": "Xin Qiji"
  },
  {
   "zh": "文天祥",
   "en": "Wen Tianxiang"
  }
 ],
 "元": [
  {
   "zh": "忽必烈",
   "en": "Kublai Khan"
  },
  {
   "zh": "马可·波罗",
   "en": "Marco Polo"
  },
  {
   "zh": "关汉卿",
   "en": "Guan Hanqing"
  },
  {
   "zh": "郭守敬",
   "en": "Guo Shoujing"
  },
  {
   "zh": "赵孟頫",
   "en": "Zhao Mengfu"
  }
 ],
 "明": [
  {
   "zh": "朱元璋",
   "en": "Hongwu Emperor"
  },
  {
   "zh": "朱棣",
   "en": "Yongle Emperor"
  },
  {
   "zh": "郑和",
   "en": "Zheng He"
  },
  {
   "zh": "王阳明",
   "en": "Wang Yangming"
  },
  {
   "zh": "张居正",
   "en": "Zhang Juzheng"
  },
  {
   "zh": "戚继光",
   "en": "Qi Jiguang"
  },
  {
   "zh": "李自成",
   "en": "Li Zicheng"
  }
 ],
 "清": [
  {
   "zh": "康熙帝",
   "en": "Kangxi Emperor"
  },
  {
   "zh": "雍正帝",
   "en": "Yongzheng Emperor"
  },
  {
   "zh": "乾隆帝",
   "en": "Qianlong Emperor"
  },
  {
   "zh": "林则徐",
   "en": "Lin Zexu"
  },
  {
   "zh": "洪秀全",
   "en": "Hong Xiuquan"
  },
  {
   "zh": "曾国藩",
   "en": "Zeng Guofan"
  },
  {
   "zh": "李鸿章",
   "en": "Li Hongzhang"
  },
  {
   "zh": "慈禧太后",
   "en": "Empress Dowager Cixi"
  }
 ],
 "中华民国": [
  {
   "zh": "孙中山",
   "en": "Sun Yat-sen"
  },
  {
   "zh": "袁世凯",
   "en": "Yuan Shikai"
  },
  {
   "zh": "蒋介石",
   "en": "Chiang Kai-shek"
  },
  {
   "zh": "毛泽东",
   "en": "Mao Zedong"
  },
  {
   "zh": "鲁迅",
   "en": "Lu Xun"
  },
  {
   "zh": "张学良",
   "en": "Zhang Xueliang"
  },
  {
   "zh": "胡适",
   "en": "Hu Shih"
  }
 ],
 "中华人民共和国": [
  {
   "zh": "毛泽东",
   "en": "Mao Zedong"
  },
  {
   "zh": "周恩来",
   "en": "Zhou Enlai"
  },
  {
   "zh": "刘少奇",
   "en": "Liu Shaoqi"
  },
  {
   "zh": "邓小平",
   "en": "Deng Xiaoping"
  },
  {
   "zh": "胡耀邦",
   "en": "Hu Yaobang"
  },
  {
   "zh": "江泽民",
   "en": "Jiang Zemin"
  },
  {
   "zh": "胡锦涛",
   "en": "Hu Jintao"
  },
  {
   "zh": "习近平",
   "en": "Xi Jinping"
  }
 ]
};
