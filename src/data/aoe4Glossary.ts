/**
 * Official Age of Empires IV Chinese terminology glossary covering all 25 civilizations
 * (base game through 2026 Raiders of the North & Yue Fei's Legacy).
 *
 * Used with placeholder protection (AOE00, AOE01, ...) BEFORE machine translation so
 * generic translators never corrupt proper AoE4 landmarks, units, buildings, or techs
 * (e.g. preventing "Jiangnan Tower" -> "江南大厦", "Pro Scouts" -> "专业球探", "Wheelbarrow" -> "独轮车").
 */

export interface GlossaryEntry {
  /** Case-insensitive match pattern (matched as whole words) */
  terms: string[];
  /** Official / standard AoE4 Chinese name */
  zh: string;
}

export const AOE4_GLOSSARY_ENTRIES: GlossaryEntry[] = [
  // ── Strategy & Game Phases ──
  { terms: ['Superfast Castle', 'Super Fast Castle'], zh: '极限速城' },
  { terms: ['Fast Castle', 'FC'], zh: '速城' },
  { terms: ['Fast Feudal', 'FF'], zh: '速封建' },
  { terms: ['Fast Imperial', 'FI'], zh: '速帝王' },
  { terms: ['Song Dynasty'], zh: '宋朝' },
  { terms: ['Tang Dynasty'], zh: '唐朝' },
  { terms: ['Yuan Dynasty'], zh: '元朝' },
  { terms: ['Ming Dynasty'], zh: '明朝' },
  { terms: ['Golden Age Tier 1', 'Golden Age 1'], zh: '黄金时代一阶' },
  { terms: ['Golden Age Tier 2', 'Golden Age 2'], zh: '黄金时代二阶' },
  { terms: ['Golden Age Tier 3', 'Golden Age 3'], zh: '黄金时代三阶' },
  { terms: ['Golden Age'], zh: '黄金时代' },
  { terms: ['Dark Age Rush', 'Dark Age Aggression'], zh: '黑暗时代快攻' },
  { terms: ['Feudal Aggression', 'Feudal All-in', 'Feudal All In'], zh: '封建压制一波' },
  { terms: ['Feudal Rush'], zh: '封建快攻' },
  { terms: ['Longbow Rush'], zh: '长弓快攻' },
  { terms: ['Tower Rush'], zh: '箭塔快攻' },
  { terms: ['Trade Boom'], zh: '贸易运营' },
  { terms: ['Dark Age', 'Age 1', 'Age I'], zh: '黑暗时代' },
  { terms: ['Feudal Age', 'Age 2', 'Age II'], zh: '封建时代' },
  { terms: ['Castle Age', 'Age 3', 'Age III'], zh: '城堡时代' },
  { terms: ['Imperial Age', 'Age 4', 'Age IV'], zh: '帝王时代' },
  { terms: ['Feudal'], zh: '封建时代' },
  { terms: ['Imperial'], zh: '帝王时代' },
  { terms: ['2nd TC', 'second TC', '2nd Town Center', 'second Town Center'], zh: '第 2 座城镇中心' },
  { terms: ['3rd TC', 'third TC', '3rd Town Center', 'third Town Center'], zh: '第 3 座城镇中心' },
  { terms: ['2TC', '2 TC'], zh: '双城镇中心' },
  { terms: ['3TC', '3 TC'], zh: '三城镇中心' },
  { terms: ['1TC', '1 TC', 'single TC'], zh: '单城镇中心' },
  { terms: ['All-in', 'All in'], zh: '一波流' },
  { terms: ['Build Order', 'BO'], zh: '开局流程' },
  { terms: ['Conqueror'], zh: '征服者段位' },
  { terms: ['Beastyqt', 'Beasty'], zh: 'Beastyqt' },
  { terms: ['Valdemar', 'Valdy'], zh: 'Valdemar' },
  { terms: ['VortiX'], zh: 'VortiX' },
  { terms: ['MarineLorD', 'Marinelord'], zh: 'MarineLorD' },
  { terms: ['Aussie Drongo', 'Drongo'], zh: 'Aussie Drongo' },
  { terms: ['Swaggy Professor'], zh: 'Swaggy Professor' },

  // ── 25 Civilizations ──
  { terms: ["Zhu Xi's Legacy", 'Zhu Xi'], zh: '朱子遗训' },
  { terms: ['Holy Roman Empire', 'HRE'], zh: '神圣罗马帝国' },
  { terms: ['Order of the Dragon', 'OotD'], zh: '龙之骑士团' },
  { terms: ['House of Lancaster', 'Lancaster'], zh: '兰开斯特王朝' },
  { terms: ['Knights Templar', 'Templar'], zh: '圣殿骑士团' },
  { terms: ['Delhi Sultanate', 'Delhi'], zh: '德里苏丹国' },
  { terms: ['Abbasid Dynasty', 'Abbasid'], zh: '阿拔斯王朝' },
  { terms: ["Jeanne d'Arc", 'Jeanne'], zh: '圣女贞德' },
  { terms: ['Golden Horde'], zh: '金帐汗国' },
  { terms: ['Macedonian Dynasty', 'Macedonian'], zh: '马其顿王朝' },
  { terms: ['Sengoku Daimyo', 'Sengoku'], zh: '战国大名' },
  { terms: ['Tughlaq Dynasty', 'Tughlaq'], zh: '图格鲁克王朝' },
  { terms: ['Jin Dynasty'], zh: '金朝' },
  { terms: ['Byzantines', 'Byzantine'], zh: '拜占庭' },
  { terms: ['Ottomans', 'Ottoman'], zh: '奥斯曼' },
  { terms: ['Ayyubids', 'Ayyubid'], zh: '阿尤布' },
  { terms: ['Japanese'], zh: '日本' },
  { terms: ['Malians', 'Malian'], zh: '马里' },
  { terms: ['Mongols', 'Mongol'], zh: '蒙古' },
  { terms: ['English'], zh: '英格兰' },
  { terms: ['French'], zh: '法兰西' },
  { terms: ['Chinese'], zh: '中国' },
  { terms: ['Vikings', 'Viking'], zh: '维京人' },
  { terms: ['Scots', 'Scotland'], zh: '苏格兰' },
  { terms: ['Rus'], zh: '罗斯' },

  // ── Landmarks (All 25 Civs) ──
  // Zhu Xi & Chinese & Jin
  { terms: ['Meditation Gardens'], zh: '冥想花园' },
  { terms: ['Jiangnan Tower'], zh: '江南塔' },
  { terms: ['Mount Lu Academy'], zh: '庐山书院' },
  { terms: ['Shaolin Monastery'], zh: '少林寺' },
  { terms: ["Zhu Xi's Library"], zh: '朱子书院' },
  { terms: ['Temple of the Sun'], zh: '日坛' },
  { terms: ['Imperial Academy'], zh: '翰林院' },
  { terms: ['Barbican of the Sun'], zh: '瓮城' },
  { terms: ['Astronomical Clocktower'], zh: '天文钟楼' },
  { terms: ['Imperial Palace'], zh: '皇宫' },
  { terms: ['Great Wall Gatehouse'], zh: '长城门楼' },
  { terms: ['Spirit Way'], zh: '神道' },
  { terms: ['Dragon Pavilion'], zh: '龙亭' },
  { terms: ['Flower Pagoda'], zh: '花塔' },
  { terms: ['Great Pasture'], zh: '大牧场' },

  // Vikings & Scots (Raiders of the North)
  { terms: ['Baugr Fort'], zh: '博格堡垒' },
  { terms: ['Konungr Hall'], zh: '国王大厅' },
  { terms: ['Gullinn Temple'], zh: '古林神庙' },
  { terms: ['Valdemar Castle'], zh: '瓦尔德马城堡' },
  { terms: ['Snowdoun Gate'], zh: '斯诺登门' },
  { terms: ['Stone of Destiny'], zh: '命运之石' },

  // English & Lancaster & French & Jeanne & Templar
  { terms: ['Council Hall'], zh: '议会厅' },
  { terms: ['Abbey of Kings'], zh: '国王修道院' },
  { terms: ['The White Tower', 'White Tower'], zh: '白塔' },
  { terms: ["King's Palace", 'Kings Palace'], zh: '国王宫殿' },
  { terms: ['Berkshire Palace'], zh: '伯克郡宫殿' },
  { terms: ['Wynguard Palace'], zh: '温嘉德宫殿' },
  { terms: ['Lancaster Castle'], zh: '兰开斯特城堡' },
  { terms: ['School of Cavalry'], zh: '骑兵学校' },
  { terms: ['Chamber of Commerce'], zh: '商会' },
  { terms: ['Royal Institute'], zh: '皇家学院' },
  { terms: ['Guild Hall'], zh: '公会大厅' },
  { terms: ['Red Palace'], zh: '红宫' },
  { terms: ['College of Artillery'], zh: '炮兵学院' },

  // HRE & OotD & Rus & Mongols
  { terms: ['Aachen Chapel'], zh: '亚琛教堂' },
  { terms: ['Meinwerk Palace'], zh: '迈因韦克宫殿' },
  { terms: ['Regnitz Cathedral'], zh: '雷格尼茨大教堂' },
  { terms: ['Burgrave Palace'], zh: '伯爵宫殿' },
  { terms: ['Palace of Swabia'], zh: '施瓦本宫殿' },
  { terms: ['Elzbach Palace'], zh: '埃尔茨巴赫宫殿' },
  { terms: ['Golden Gate'], zh: '金门' },
  { terms: ['Kremlin'], zh: '克里姆林' },
  { terms: ['High Trade House'], zh: '高级贸易所' },
  { terms: ['Abbey of the Trinity'], zh: '圣三一修道院' },
  { terms: ['Spasskaya Tower'], zh: '斯帕斯卡亚塔' },
  { terms: ['High Armory'], zh: '高级兵工厂' },
  { terms: ['Deer Stones'], zh: '鹿石' },
  { terms: ['The Silver Tree', 'Silver Tree'], zh: '银树' },
  { terms: ['Steppe Redoubt'], zh: '草原据点' },
  { terms: ['Kurultai'], zh: '忽里勒台' },
  { terms: ['Khaganate Palace'], zh: '汗国宫殿' },
  { terms: ['The White Stupa', 'White Stupa'], zh: '白塔' },
  { terms: ['Golden Tent'], zh: '金帐' },

  // Abbasid & Ayyubids & Delhi & Ottomans & Malians & Byzantines & Japanese & 2025 DLC
  { terms: ['House of Wisdom'], zh: '智慧宫' },
  { terms: ['Economic Wing'], zh: '经济偏殿' },
  { terms: ['Military Wing'], zh: '军事偏殿' },
  { terms: ['Culture Wing'], zh: '文化偏殿' },
  { terms: ['Trade Wing'], zh: '贸易偏殿' },
  { terms: ['Tower of Victory'], zh: '胜利塔' },
  { terms: ['Dome of the Faith'], zh: '信仰圆顶' },
  { terms: ['Compound of the Defender'], zh: '卫士大院' },
  { terms: ['House of Learning'], zh: '学堂' },
  { terms: ['Hisar Academy'], zh: '希萨尔学院' },
  { terms: ['Palace of the Sultan'], zh: '苏丹宫殿' },
  { terms: ['Twin Minaret Medrese'], zh: '双子宣礼塔神学院' },
  { terms: ['Sultanhani Trade Network'], zh: '苏丹哈尼贸易网' },
  { terms: ['Mehmed Imperial Armory'], zh: '穆罕默德皇家兵工厂' },
  { terms: ['Istanbul Imperial Palace'], zh: '伊斯坦布尔皇宫' },
  { terms: ['Sea Gate Castle'], zh: '海门城堡' },
  { terms: ['Istanbul Observatory'], zh: '伊斯坦布尔天文台' },
  { terms: ['Mansa Quarry'], zh: '曼萨采石场' },
  { terms: ['Saharan Trade Network'], zh: '撒哈拉贸易网' },
  { terms: ['Grand Fulani Corral'], zh: '大富拉尼畜栏' },
  { terms: ['Farimba Garrison'], zh: '法林巴驻军营' },
  { terms: ['Fort of the Huntress'], zh: '女猎手堡垒' },
  { terms: ['Griot Bara'], zh: '格里奥巴拉' },
  { terms: ['Imperial Hippodrome'], zh: '帝国竞技场' },
  { terms: ['Grand Winery'], zh: '大酒庄' },
  { terms: ['Golden Horn Tower'], zh: '金角湾塔' },
  { terms: ['Cistern of the First Hill'], zh: '第一山丘蓄水池' },
  { terms: ['Foreign Engineering Company'], zh: '外国工程公司' },
  { terms: ['Palatine School'], zh: '宫廷学校' },
  { terms: ['Kura Storehouse'], zh: '藏仓库' },
  { terms: ['Koka Township'], zh: '甲贺镇' },
  { terms: ['Floating Gate'], zh: '浮门' },
  { terms: ['Temple of Equality'], zh: '平等院' },
  { terms: ['Castle of the Crow'], zh: '乌城' },
  { terms: ['Tanegashima Gunsmith'], zh: '种子岛铁炮坊' },
  { terms: ['Sake Brewery'], zh: '清酒酿造厂' },
  { terms: ['Tughlaqabad Fort'], zh: '图格鲁克阿巴德堡' },

  // ── Unique & Standard Buildings ──
  { terms: ['Town Center', 'Town Centers', 'TC'], zh: '城镇中心' },
  { terms: ['Lumber Camp', 'Lumber Camps'], zh: '伐木场' },
  { terms: ['Mining Camp', 'Mining Camps'], zh: '采矿场' },
  { terms: ['Archery Range', 'Archery Ranges'], zh: '靶场' },
  { terms: ['Siege Workshop', 'Siege Workshops'], zh: '攻城武器厂' },
  { terms: ['Military School', 'Military Schools'], zh: '军事学院' },
  { terms: ['Mercenary House', 'Mercenary Houses'], zh: '雇佣兵营' },
  { terms: ['Hunting Cabin', 'Hunting Cabins'], zh: '狩猎小屋' },
  { terms: ['Wooden Fortress', 'Wooden Fortresses'], zh: '木堡垒' },
  { terms: ['Fortified Outpost', 'Fortified Outposts'], zh: '强化哨站' },
  { terms: ['Toll Outpost', 'Toll Outposts'], zh: '收费哨站' },
  { terms: ['Fortified Palisade Wall', 'Palisade Wall', 'Palisade Walls'], zh: '木墙' },
  { terms: ['Stone Wall', 'Stone Walls'], zh: '石墙' },
  { terms: ['Tower House', 'Tower Houses'], zh: '箭楼屋' },
  { terms: ['Mustering Hall', 'Mustering Halls'], zh: '征召大厅' },
  { terms: ['Fishpond', 'Fishponds'], zh: '鱼塘' },
  { terms: ['Longhouse', 'Longhouses'], zh: '长屋' },
  { terms: ['Sacred Grove', 'Sacred Groves'], zh: '圣林' },
  { terms: ['Pit Mine', 'Pit Mines'], zh: '露天矿场' },
  { terms: ['Cattle Ranch', 'Cattle Ranches'], zh: '牧牛场' },
  { terms: ['Prayer Tent'], zh: '祈祷帐篷' },
  { terms: ['Shinto Shrine'], zh: '神社' },
  { terms: ['Varangian Arsenal'], zh: '瓦兰吉兵工厂' },
  { terms: ['Varangian Stronghold'], zh: '瓦兰吉要塞' },
  { terms: ['Varangian Warcamp'], zh: '瓦兰吉战营' },
  { terms: ['Silver Deposit'], zh: '银矿脉' },
  { terms: ['Stockyard'], zh: '畜牧场' },
  { terms: ['Farmhouse', 'Farmhouses'], zh: '农舍' },
  { terms: ['Granary', 'Granaries'], zh: '谷仓' },
  { terms: ['Village', 'Villages'], zh: '村庄' },
  { terms: ['Cistern', 'Cisterns'], zh: '蓄水池' },
  { terms: ['Manor', 'Manors'], zh: '庄园' },
  { terms: ['Ovoo', 'Ovoos'], zh: '敖包' },
  { terms: ['Ger', 'Gers'], zh: '蒙古包' },
  { terms: ['Matsuri'], zh: '祭典场' },
  { terms: ['Barracks', 'Rax'], zh: '兵营' },
  { terms: ['Stable', 'Stables'], zh: '马厩' },
  { terms: ['Blacksmith'], zh: '铁匠铺' },
  { terms: ['Monastery', 'Monasteries'], zh: '修道院' },
  { terms: ['Mosque', 'Mosques'], zh: '清真寺' },
  { terms: ['University'], zh: '大学' },
  { terms: ['Outpost', 'Outposts'], zh: '哨站' },
  { terms: ['Market'], zh: '市场' },
  { terms: ['Forge'], zh: '锻造厂' },
  { terms: ['Dock', 'Docks'], zh: '码头' },
  { terms: ['Mill', 'Mills'], zh: '磨坊' },
  { terms: ['House', 'Houses'], zh: '房屋' },
  { terms: ['Farm', 'Farms'], zh: '农田' },

  // ── Technologies & Upgrades ──
  { terms: ['Professional Scouts', 'Pro Scouts', 'Pro Scout'], zh: '专业斥候' },
  { terms: ['Survival Techniques'], zh: '生存技术' },
  { terms: ['Double Broadaxe', 'Double Broadax'], zh: '双刃宽斧' },
  { terms: ['Specialized Pick'], zh: '专业矿镐' },
  { terms: ['Wheelbarrow'], zh: '手推车' },
  { terms: ['Horticulture'], zh: '园艺学' },
  { terms: ['Fertilization'], zh: '施肥' },
  { terms: ['Forestry'], zh: '林业' },
  { terms: ['Textiles'], zh: '纺织术' },
  { terms: ['Siege Engineering'], zh: '攻城工程学' },
  { terms: ['Fresh Foodstuffs'], zh: '新鲜食品' },
  { terms: ['Composite Bows'], zh: '复合弓' },
  { terms: ['Fertile Crescent'], zh: '新月沃土' },
  { terms: ['Village Fortresses'], zh: '村庄要塞' },
  { terms: ['Superior Mobility'], zh: '卓越机动性' },
  { terms: ['Tithe Barns'], zh: '什一税谷仓' },
  { terms: ['Fitted Leatherwork'], zh: '合身皮甲' },
  { terms: ['Iron Undermesh'], zh: '铁制内甲' },
  { terms: ['Steeled Arrow'], zh: '钢箭' },
  { terms: ['Balanced Projectiles'], zh: '平衡投射物' },
  { terms: ['Bloomery'], zh: '熟铁冶炼' },
  { terms: ['Damascus Steel'], zh: '大马士革钢' },
  { terms: ['Master Smiths'], zh: '大师铁匠' },
  { terms: ['Angled Surfaces'], zh: '斜面护甲' },
  { terms: ['Insulated Helm'], zh: '隔热头盔' },
  { terms: ['Wedge Rivets'], zh: '楔形铆钉' },
  { terms: ['Arrow Slits', 'Arrowslits'], zh: '射箭口' },
  { terms: ['Pasture and Loom'], zh: '牧场与织机' },
  { terms: ['Bee Skeps'], zh: '蜂箱' },
  { terms: ['Turnshoes'], zh: '翻皮鞋' },
  { terms: ['Farmstead'], zh: '农庄附件' },
  { terms: ['Smithy'], zh: '锻造附件' },
  { terms: ['Bjorn Saga'], zh: '比约恩传奇' },
  { terms: ['Hrafn Saga'], zh: '渡鸦传奇' },
  { terms: ['Jofurr Saga'], zh: '野猪传奇' },
  { terms: ['Biology'], zh: '生物学' },
  { terms: ['Awl Pike'], zh: '锥形长矛' },
  { terms: ['Imported Armor'], zh: '进口护甲' },
  { terms: ['Poisoned Arrows'], zh: '毒箭' },
  { terms: ['Military Campus'], zh: '军事校园' },

  // ── Units (All 25 Civs) ──
  { terms: ['Imperial Official', 'Imperial Officials', 'IO'], zh: '朝廷命官' },
  { terms: ['Mounted Villager', 'Mounted Villagers'], zh: '骑马农民' },
  { terms: ['Mounted Grenadier', 'Mounted Grenadiers'], zh: '骑乘手雷兵' },
  { terms: ['Mounted Samurai'], zh: '骑马武士' },
  { terms: ['Highland Cattle'], zh: '高地牛' },
  { terms: ['Highland Archer', 'Highland Archers'], zh: '高地弓箭手' },
  { terms: ['Border Reiver', 'Border Reivers'], zh: '边境劫掠骑' },
  { terms: ['Gallowglass'], zh: '加洛格拉斯重步' },
  { terms: ['Ghillie', 'Ghillies'], zh: '高地猎兵' },
  { terms: ['Kirkman', 'Kirkmen'], zh: '苏格兰教士' },
  { terms: ['Hirdman', 'Hirdmen'], zh: '维京亲卫' },
  { terms: ['Jylland Knight', 'Jylland Knights'], zh: '日德兰骑士' },
  { terms: ['Shieldmaiden', 'Shieldmaidens', 'Shield-Maiden'], zh: '盾女' },
  { terms: ['Berserker', 'Berserkers'], zh: '狂战士' },
  { terms: ['Bondi'], zh: '邦迪长矛' },
  { terms: ['Volur', 'Völur'], zh: '维京女巫' },
  { terms: ['Zhuge Nu', 'ZGN'], zh: '诸葛弩' },
  { terms: ['Shaolin Monk', 'Shaolin Monks'], zh: '少林武僧' },
  { terms: ['Palace Guard', 'Palace Guards'], zh: '皇宫卫兵' },
  { terms: ['Fire Lancer', 'Fire Lancers'], zh: '火长矛骑兵' },
  { terms: ['Nest of Bees'], zh: '一窝蜂' },
  { terms: ['Iron Pagoda', 'Iron Pagodas'], zh: '铁浮屠' },
  { terms: ['Man-at-Arms', 'Men-at-Arms', 'Man at Arms', 'Men at Arms', 'MAA'], zh: '武士' },
  { terms: ['Longbowman', 'Longbowmen', 'Longbows', 'Longbow'], zh: '长弓兵' },
  { terms: ['Royal Knight', 'Royal Knights'], zh: '皇家骑士' },
  { terms: ['Arbaletrier', 'Arbaletriers'], zh: '劲弩手' },
  { terms: ['Gilded Knight', 'Gilded Knights'], zh: '镀金骑士' },
  { terms: ['Gilded Archer', 'Gilded Archers'], zh: '镀金弓箭手' },
  { terms: ['Gilded Horseman', 'Gilded Horsemen'], zh: '镀金骑手' },
  { terms: ['Landsknecht', 'Landsknechte'], zh: '国土佣仆' },
  { terms: ['Horse Archer', 'Horse Archers'], zh: '骑射手' },
  { terms: ['Warrior Monk', 'Warrior Monks'], zh: '武僧' },
  { terms: ['Streltsy'], zh: '射击军' },
  { terms: ['Keshik', 'Keshiks'], zh: '怯薛骑兵' },
  { terms: ['Mangudai'], zh: '蒙古突骑' },
  { terms: ['Khan'], zh: '可汗' },
  { terms: ['Torguud'], zh: '怯薛宿卫' },
  { terms: ['Camel Archer', 'Camel Archers'], zh: '骆驼弓箭手' },
  { terms: ['Camel Rider', 'Camel Riders'], zh: '骆驼骑兵' },
  { terms: ['Camel Lancer', 'Camel Lancers'], zh: '骆驼枪骑' },
  { terms: ['Desert Raider', 'Desert Raiders'], zh: '沙漠劫掠者' },
  { terms: ['Dervish', 'Dervishes'], zh: '托钵僧' },
  { terms: ['Ghulam', 'Ghulams'], zh: '古拉姆' },
  { terms: ['Ghazi Raider', 'Ghazi Raiders'], zh: '加齐劫掠骑' },
  { terms: ['War Elephant', 'War Elephants'], zh: '战象' },
  { terms: ['Tower Elephant', 'Tower Elephants'], zh: '箭塔象' },
  { terms: ['Elephant Raider', 'Elephant Raiders'], zh: '劫掠战象' },
  { terms: ['Healer Elephant'], zh: '治疗战象' },
  { terms: ['Worker Elephant'], zh: '工象' },
  { terms: ['Sipahi'], zh: '西帕希骑兵' },
  { terms: ['Janissary', 'Janissaries'], zh: '耶尼切里' },
  { terms: ['Mehter', 'Mehters'], zh: '军乐手' },
  { terms: ['Great Bombard'], zh: '乌尔班巨炮' },
  { terms: ['Javelin Thrower', 'Javelin Throwers'], zh: '标枪投掷手' },
  { terms: ['Musofadi Warrior', 'Musofadi Warriors', 'Musofadi'], zh: '穆索法迪战士' },
  { terms: ['Donso'], zh: '东索长矛' },
  { terms: ['Sofa'], zh: '索法骑士' },
  { terms: ['Varangian Guard', 'Varangian Guards'], zh: '瓦兰吉卫队' },
  { terms: ['Limitanei'], zh: '边界兵' },
  { terms: ['Cataphract', 'Cataphracts'], zh: '甲胄骑兵' },
  { terms: ['Cheirosiphon'], zh: '希腊火冲车' },
  { terms: ['Onna-Bugeisha', 'Onna Bugeisha'], zh: '薙刀女武者' },
  { terms: ['Yumi Ashigaru', 'Yumi Archer', 'Yumi Archers'], zh: '和弓足轻' },
  { terms: ['Shinobi'], zh: '忍者' },
  { terms: ['Samurai'], zh: '日本武士' },
  { terms: ['Yeoman', 'Yeomen'], zh: '自耕农弓手' },
  { terms: ['Hobilar', 'Hobilars'], zh: '轻骑斥候' },
  { terms: ['Demilancer', 'Demilancers'], zh: '半甲枪骑' },
  { terms: ['Lord Lancaster'], zh: '兰开斯特领主' },
  { terms: ['Hospitaller Knight', 'Hospitaller Knights'], zh: '医院骑士' },
  { terms: ['Riddari'], zh: '瓦兰吉骑兵' },
  { terms: ['Daimyo'], zh: '大名' },
  { terms: ['Yari'], zh: '长枪足轻' },
  { terms: ['Yatai'], zh: '屋台商车' },
  { terms: ['Battering Ram', 'Battering Rams', 'Ram', 'Rams'], zh: '冲车' },
  { terms: ['Mangonel', 'Mangonels'], zh: '投石车' },
  { terms: ['Springald', 'Springalds'], zh: '扭力弩炮' },
  { terms: ['Trebuchet', 'Trebuchets'], zh: '巨型投石机' },
  { terms: ['Bombard', 'Bombards'], zh: '手推炮' },
  { terms: ['Culverin', 'Culverins'], zh: '长管炮' },
  { terms: ['Ribauldequin'], zh: '风琴炮' },
  { terms: ['Handcannoneer', 'Handcannoneers'], zh: '火枪手' },
  { terms: ['Crossbowman', 'Crossbowmen', 'Crossbows', 'Xbow', 'Xbows'], zh: '弩手' },
  { terms: ['Spearman', 'Spearmen', 'Spears'], zh: '长矛兵' },
  { terms: ['Horseman', 'Horsemen'], zh: '骑手' },
  { terms: ['Archer', 'Archers'], zh: '弓箭手' },
  { terms: ['Knight', 'Knights'], zh: '骑士' },
  { terms: ['Lancer', 'Lancers'], zh: '枪骑兵' },
  { terms: ['Prelate', 'Prelates'], zh: '教士' },
  { terms: ['Scholar', 'Scholars'], zh: '学者' },
  { terms: ['Monk', 'Monks'], zh: '僧侣' },
  { terms: ['Imam', 'Imams'], zh: '伊玛目' },
  { terms: ['Shaman'], zh: '萨满' },
  { terms: ['Scout', 'Scouts'], zh: '斥候' },
  { terms: ['Trader', 'Traders'], zh: '商人' },
  { terms: ['Fishing Boat', 'Fishing Boats'], zh: '渔船' },
  { terms: ['Villager', 'Villagers', 'Vills', 'Vill', 'Vil'], zh: '农民' },

  // ── Resources & Map Objects ──
  { terms: ['Sacred Site', 'Sacred Sites'], zh: '圣地' },
  { terms: ['Berry Bush', 'Berry Bushes', 'Berries'], zh: '浆果丛' },
  { terms: ['Gold Vein', 'Gold Mine', 'Gold'], zh: '金矿' },
  { terms: ['Stone Vein', 'Stone Mine', 'Stone'], zh: '石料' },
  { terms: ['Shore Fish'], zh: '岸鱼' },
  { terms: ['Woodline', 'Woodlines'], zh: '树林' },
  { terms: ['Relic', 'Relics'], zh: '圣物' },
  { terms: ['Sheep'], zh: '羊群' },
  { terms: ['Deer'], zh: '鹿群' },
  { terms: ['Boar'], zh: '野猪' },
  { terms: ['Cattle'], zh: '牛' },
  { terms: ['Food'], zh: '食物' },
  { terms: ['Wood'], zh: '木材' },
  { terms: ['Landmark', 'Landmarks'], zh: '地标' },
  { terms: ['Supervise'], zh: '监督' },
];

interface CompiledTerm {
  regex: RegExp;
  zh: string;
  len: number;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Compile longest terms first so multi-word names always beat single words
const COMPILED_GLOSSARY: CompiledTerm[] = AOE4_GLOSSARY_ENTRIES.flatMap((entry) =>
  entry.terms.map((term) => ({
    regex: new RegExp(`(?<![a-zA-Z0-9_])${escapeRegex(term)}(?![a-zA-Z0-9_])`, 'gi'),
    zh: entry.zh,
    len: term.length,
  }))
).sort((a, b) => b.len - a.len);

/**
 * Replaces all recognized AoE4 English terms with protected alphanumeric tokens (AOE00, AOE01, ...)
 * that Google Translate and MyMemory preserve verbatim, returning the masked text and restore map.
 */
export function protectAoE4Glossary(text: string): {
  masked: string;
  placeholders: Map<string, string>;
  needsTranslation: boolean;
} {
  const placeholders = new Map<string, string>();
  const zhToToken = new Map<string, string>();
  let counter = 0;

  let masked = text;

  for (const item of COMPILED_GLOSSARY) {
    item.regex.lastIndex = 0;
    if (!item.regex.test(masked)) continue;
    item.regex.lastIndex = 0;
    masked = masked.replace(item.regex, () => {
      let token = zhToToken.get(item.zh);
      if (!token) {
        token = `AOE${String(counter++).padStart(2, '0')}`;
        zhToToken.set(item.zh, token);
        placeholders.set(token, item.zh);
      }
      return token;
    });
  }

  // Check if anything outside AOE## placeholders still contains English words
  const residual = masked.replace(/AOE\d{2}/g, '');
  const remainingEnglishWords = (residual.match(/[a-zA-Z]{2,}/g) ?? []).length;

  return {
    masked,
    placeholders,
    needsTranslation: remainingEnglishWords > 0,
  };
}

/**
 * Restores all AOE## placeholders back to their official AoE4 Chinese names.
 */
export function restoreAoE4Glossary(
  translated: string,
  placeholders: Map<string, string>
): string {
  return translated.replace(/AOE\s*(\d{2})/gi, (_full, num: string) => {
    const key = `AOE${num}`;
    return placeholders.get(key) ?? _full;
  });
}
