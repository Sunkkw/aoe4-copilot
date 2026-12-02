import type { BuildOrder } from '../../types';

export const SLICE_2_BUILD_ORDERS: BuildOrder[] = [
  // ================= 英格兰 (English) — 3 套 =================
  {
    id: 'english-ZucKx4RGJveHStNgNuxG',
    civId: 'english',
    title: '国王修道院双TC转白塔 (2026)',
    styleTag: '双TC经济',
    difficulty: '中等',
    summary:
      '开局 6 食 2 金转采石，国王修道院升封建后速拍第二城镇中心并铺半价农田，9 分钟拍白塔稳进城堡控中场大金与圣物。',
    sourceUrl: 'https://aoe4guides.com/builds/ZucKx4RGJveHStNgNuxG',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'eng-ZucKx4-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '采用 6 食 2 金开局分农，起手先补 1 座房屋，TC 保持不断补农',
            refs: ['train_villager', 'build_house'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-2',
        age: '黑暗时代',
        time: '00:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指金矿，连续补 2 农采金并拍采矿场',
            refs: ['select_tc', 'train_villager', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-3',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 7, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: 'TC 改集结食物，持续补农直到 8 食农吃羊',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-4',
        age: '黑暗时代',
        time: '1:40',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 2, stone: 1 },
        actions: [
          {
            text: 'TC 集结石矿，派 1 农开始采石准备二本石料',
            refs: ['select_tc', 'train_villager', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-5',
        age: '黑暗时代',
        time: '2:00',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 1, gold: 2, stone: 1 },
        actions: [
          {
            text: 'TC 集结树林，派 1 农建造伐木场并开始伐木',
            refs: ['select_tc', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-6',
        age: '黑暗时代',
        time: '2:20',
        villagerHint: '13 农',
        villagers: { food: 8, wood: 1, gold: 2, stone: 2 },
        actions: [
          {
            text: '继续集结石矿，再补 3 农采石凑齐第二城镇中心石料',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-7',
        age: '升封建',
        time: '2:40',
        villagerHint: '15 农',
        villagers: { food: 4, wood: 4, gold: 0, stone: 4 },
        actions: [
          {
            text: '拉 3 名食农建造国王修道院升级封建时代（金农转木）',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-8',
        age: '升封建',
        time: '2:50',
        villagerHint: '15 农',
        villagers: { food: 4, wood: 4, gold: 0, stone: 4 },
        actions: [
          {
            text: '重点倾斜木材采集，为第二城镇中心与农田囤木',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-9',
        age: '升封建',
        time: '第 9 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结伐木至 6 农，随后视节奏决定是否再拉人帮修国王修道院提速升本',
            refs: ['select_tc', 'build_landmark'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-10',
        age: '封建时代',
        time: '4:22',
        villagerHint: '19 农',
        villagers: { food: 4, wood: 11, gold: 0, stone: 4 },
        actions: [
          {
            text: '升本农民全部转去伐木，TC 集结点改回食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-11',
        age: '封建时代',
        time: '5:00',
        villagerHint: '14 农',
        villagers: { food: 5, wood: 9, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉全部采石农拍第二城镇中心，并把 TC 集结点指到新 TC 协同加速建造',
            refs: ['build_tc', 'select_tc'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-12',
        age: '封建时代',
        time: '5:20',
        villagerHint: '20 农',
        villagers: { food: 5, wood: 9, gold: 0, stone: 0 },
        actions: [
          {
            text: '建造磨坊并围绕磨坊陆续铺开英格兰便宜农田',
            refs: ['build_mill', 'build_farm'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-13',
        age: '封建时代',
        time: '6:00',
        villagerHint: '30 农',
        villagers: { food: 13, wood: 4, gold: 7, stone: 0 },
        actions: [
          {
            text: '第二城镇中心完工，重新配农转向速城堡：双 TC 分别集结黄金与食物',
            refs: ['select_tc', 'train_villager', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-14',
        age: '封建时代',
        time: '7:10',
        villagerHint: '28 农',
        villagers: { food: 19, wood: 0, gold: 9, stone: 0 },
        actions: [
          {
            text: '围满第一座磨坊一圈农田，全力倾斜食物与黄金直奔城堡时代',
            refs: ['build_mill', 'build_farm'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-15',
        age: '升城堡',
        time: '9:00',
        villagerHint: '38 农',
        villagers: { food: 13, wood: 10, gold: 9, stone: 0 },
        actions: [
          {
            text: '拉 8 名食农建造白塔升级城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-16',
        age: '升城堡',
        time: '9:10',
        villagerHint: '26 农',
        villagers: { food: 8, wood: 10, gold: 8, stone: 0 },
        actions: [
          {
            text: '重新调整配农并囤积木材，准备下修道院、靶场与兵营；同步继续补农田或外采鹿群',
            refs: ['build_monastery', 'build_archery_range', 'build_farm'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-17',
        age: '城堡时代',
        time: '10:14',
        villagerHint: '44 农',
        villagers: { food: 16, wood: 17, gold: 11, stone: 0 },
        actions: [
          {
            text: '落地拍修道院并持续追加军事产兵建筑',
            refs: ['build_monastery', 'build_barracks', 'build_archery_range'],
          },
        ],
      },
      {
        id: 'eng-ZucKx4-18',
        age: '城堡时代',
        time: '12:00',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '抢控中场 8000 大金矿与地图圣物，随后视战局筹备帝王时代或城堡时代强推',
            refs: ['select_all_military_bld', 'attack_move'],
          },
        ],
      },
    ],
  },
  {
    id: 'english-3j9fiuhUJIXVPvYmjHnP',
    civId: 'english',
    title: '议会厅长弓速攻转城堡推进 (2026)',
    styleTag: '长弓压制',
    difficulty: '简单',
    summary:
      '4 分钟极速议会厅升封建，第一时间出长弓兵配长矛兵前压压制，掌握控图权后吃外鹿，10~11 分钟停兵拍白塔或国王宫殿升城堡。',
    sourceUrl: 'https://aoe4guides.com/builds/3j9fiuhUJIXVPvYmjHnP',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'eng-3j9fiu-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '6 农吃羊并起手拍 1 座房屋，TC 持续补农',
            refs: ['train_villager', 'build_house'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '派 2 农采金并建造采矿场',
            refs: ['build_mining_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-3',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 7, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指向羊群，持续补吃羊农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-4',
        age: '黑暗时代',
        time: '2:10',
        villagerHint: '10 农',
        villagers: { food: 10, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '金矿余量降至 3900 时，将全部采金农拉去树林拍伐木场',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-5',
        age: '升封建',
        time: '2:11',
        villagerHint: '12 农',
        villagers: { food: 6, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 4 名吃羊农建造议会厅升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-6',
        age: '升封建',
        time: '2:21',
        villagerHint: '13 农',
        villagers: { food: 6, wood: 3, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指向木材，一直补伐木农至 11 农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-7',
        age: '升封建',
        time: '3:20',
        villagerHint: '15 农',
        villagers: { food: 6, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '从升本农民中抽 1 农提前拍下兵营',
            refs: ['build_barracks'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-8',
        age: '升封建',
        time: '3:35',
        villagerHint: '16 农',
        villagers: { food: 6, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: '再抽 1 名升本农民补 1 座房屋防卡人口',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-9',
        age: '升封建',
        time: '第 9 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '议会厅建造完成后，所有升本农民立即返回羊群采肉',
            refs: ['select_all_landmarks', 'return_to_work'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-10',
        age: '封建时代',
        time: '4:00',
        villagerHint: '18 农',
        villagers: { food: 10, wood: 8, gold: 0, stone: 0 },
        actions: [
          {
            text: '持续生产长弓兵与长矛兵，攒够 5 长弓 + 2~3 长矛立刻前压对手',
            refs: ['train_archer', 'train_spearman', 'attack_move'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-11',
        age: '封建时代',
        time: '5:40',
        villagerHint: '22 农',
        villagers: { food: 11, wood: 11, gold: 0, stone: 0 },
        actions: [
          {
            text: '再补 1 农食物后，TC 集结点改指金矿直到 5 农采金',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-3j9fiu-12',
        age: '升城堡',
        time: '第 12 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '控图占优时优先吃鹿群而非早种农田；10~11 分钟停兵拍白塔升城堡出骑士控资源，或拍国王宫殿打后期运营',
            refs: ['build_landmark', 'train_knight'],
          },
        ],
      },
    ],
  },
  {
    id: 'english-tKPyY3QGecBtxdTtWKAL',
    civId: 'english',
    title: '英格兰双路线全能指南 (封建一波/速城堡)',
    styleTag: '双路线指南',
    difficulty: '简单',
    summary:
      '融合封建长弓武士一波与速国王宫殿城堡两条路线：开局 2 农田配磨坊手推车，按对手文明自由选择双线压制或 7:55 速城堡抢圣物。',
    sourceUrl: 'https://aoe4guides.com/builds/tKPyY3QGecBtxdTtWKAL',
    author: 'Artori',
    season: 'Season 6',
    steps: [
      {
        id: 'eng-tKPyY3-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局立刻拍 2 块农田，补 1 农食、3 农金；第 1 名采金农先在金矿旁建房屋与采矿场',
            refs: ['build_farm', 'build_house', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagerHint: '14 农',
        villagers: { food: 7, wood: 4, gold: 3, stone: 0 },
        actions: [
          {
            text: '凑齐 7 食 3 金后补 4 农砍过路树；此处可按对局决定走封建压制或速城堡路线',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-3',
        age: '升封建',
        time: '2:30',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 4, gold: 3, stone: 0 },
        actions: [
          {
            text: '拉 3 名吃羊农拍议会厅（进攻流完工回食物，速城堡流转采金）；补 1 食农并拍磨坊研究手推车',
            refs: ['build_landmark', 'build_mill'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-4',
        age: '封建时代',
        time: '第 4 步',
        villagerHint: '19 农',
        villagers: { food: 8, wood: 8, gold: 3, stone: 0 },
        actions: [
          {
            text: '【进攻路线】继续集结伐木，出 2 长弓骚扰非骑兵文明（打法兰西/贞德/蒙古/罗斯则先防守）；升双刃宽斧并拍兵营，凑 3 长矛 + 5 长弓先手前压，持续打击食>木>石>金',
            refs: ['train_archer', 'build_barracks', 'train_spearman'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-5',
        age: '封建时代',
        time: '7:00',
        villagerHint: '41 农',
        villagers: { food: 16, wood: 20, gold: 5, stone: 0 },
        actions: [
          {
            text: '约 6:45 拍铁匠铺升精钢箭头、铁制内甲与攻城工程；补第二兵营开始混编武士并分农采金',
            refs: ['build_blacksmith', 'build_barracks', 'train_maa'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-6',
        age: '封建时代',
        time: '第 6 步',
        villagerHint: '41 农',
        villagers: { food: 16, wood: 18, gold: 5, stone: 2 },
        actions: [
          {
            text: '【可选】拉 2 农前压到对手基地附近拍哨站，触发英格兰攻速光环',
            refs: ['build_outpost', 'attack_move'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-7',
        age: '封建时代',
        time: '第 7 步',
        villagerHint: '12 农',
        villagers: { food: 5, wood: 4, gold: 3, stone: 0 },
        actions: [
          {
            text: '【速城堡路线】黑暗时代凑齐 7 食 4 木 3 金后，TC 集结点全部改回食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-8',
        age: '封建时代',
        time: '第 8 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '在磨坊研究园艺学加快食物采集节奏',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-9',
        age: '升城堡',
        time: '7:25',
        villagerHint: '28 农',
        villagers: { food: 8, wood: 4, gold: 6, stone: 0 },
        actions: [
          {
            text: '拉 10 名食农建造国王宫殿速升城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'eng-tKPyY3-10',
        age: '城堡时代',
        time: '7:55',
        villagerHint: '30 农',
        villagers: { food: 16, wood: 8, gold: 6, stone: 0 },
        actions: [
          {
            text: 'TC 改集结伐木，落地拍马厩与修道院；用骑士夺取控图权并让僧侣回收圣物',
            refs: ['build_stable', 'build_monastery', 'train_knight'],
          },
        ],
      },
    ],
  },

  // ================= 法兰西 (French) — 3 套 =================
  {
    id: 'french-EHbobnEzHzi828z5fsB0',
    civId: 'french',
    title: '手推车专业斥候转皇家骑士 (2026)',
    styleTag: '专业斥候',
    difficulty: '中等',
    summary:
      '黑暗秒拍磨坊点手推车，骑兵学校升封建后第一时间出专业斥候 + 皇家骑士抢鹿，双马厩不停爆重骑，12 分钟公会大厅升城堡抢圣物拍城堡减费。',
    sourceUrl: 'https://aoe4guides.com/builds/EHbobnEzHzi828z5fsB0',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'fre-EHbobn-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 5 农吃羊，1 农立刻拍下 1 座磨坊与 1 座房屋',
            refs: ['train_villager', 'build_mill', 'build_house'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-2',
        age: '黑暗时代',
        time: '00:18',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '再补 1 农吃羊，同时立刻在磨坊排队研究手推车',
            refs: ['train_villager', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-3',
        age: '黑暗时代',
        time: '00:36',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指金矿，连续补 4 农采金并拍采矿场',
            refs: ['select_tc', 'train_villager', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-4',
        age: '黑暗时代',
        time: '1:46',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 改集结羊群，持续补食农直到升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-5',
        age: '升封建',
        time: '2:45',
        villagerHint: '15 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '拉 4 名吃羊农建造骑兵学校升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-6',
        age: '升封建',
        time: '3:00',
        villagerHint: '15 农',
        villagers: { food: 4, wood: 3, gold: 4, stone: 0 },
        actions: [
          {
            text: '抽 3 农砍过路树，同时 TC 集结食物补满至 12 食农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-7',
        age: '封建时代',
        time: '4:30',
        villagerHint: '20 农',
        villagers: { food: 12, wood: 4, gold: 4, stone: 0 },
        actions: [
          {
            text: '升封建立刻研究专业斥候，骑兵学校先造 1 名皇家骑士再补 3 名斥候抢鹿',
            refs: ['train_knight', 'select_scout'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-8',
        age: '封建时代',
        time: '第 8 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 先集结伐木至 5 农，再改集结金矿直到 8~10 农采金',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-9',
        age: '封建时代',
        time: '5:20',
        villagerHint: '23 农',
        villagers: { food: 12, wood: 5, gold: 6, stone: 0 },
        actions: [
          {
            text: '补下 1 座额外马厩扩大重骑产能',
            refs: ['build_stable'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '保持不断爆兵持续压制，以皇家骑士为绝对主力',
            refs: ['select_all_military_bld', 'train_knight'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-11',
        age: '升城堡',
        time: '11:46',
        villagerHint: '34 农',
        villagers: { food: 23, wood: 0, gold: 11, stone: 0 },
        actions: [
          {
            text: '约 12 分钟拉 10 农拍公会大厅升级城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-12',
        age: '升城堡',
        time: '12:00',
        villagerHint: '42 农',
        villagers: { food: 12, wood: 8, gold: 12, stone: 0 },
        actions: [
          {
            text: '调配木农囤积木材，准备到城堡立刻拍修道院',
            refs: ['build_monastery'],
          },
        ],
      },
      {
        id: 'fre-EHbobn-13',
        age: '城堡时代',
        time: '12:54',
        villagerHint: '34 农',
        villagers: { food: 14, wood: 8, gold: 12, stone: 0 },
        actions: [
          {
            text: '补齐部队科技并出僧侣回收圣物；分派 3~6 农采石拍城堡享法兰西出兵减费光环',
            refs: ['build_monastery', 'build_keep', 'select_all_tech_bld'],
          },
        ],
      },
    ],
  },
  {
    id: 'french-PDi3KaOb1iOfl01mRrUf',
    civId: 'french',
    title: 'Marinelord 法兰西手推车专业斥候开局',
    styleTag: '手推车开局',
    difficulty: '中等',
    summary:
      'Marinelord 经典法兰西手推车开局：开局秒拍磨坊点手推车，4:30 骑兵学校出皇家骑士与专业斥候拉鹿，5 分钟补靶场灵活切换骑弓配比。',
    sourceUrl: 'https://aoe4guides.com/builds/PDi3KaOb1iOfl01mRrUf',
    author: 'Valdemar1902',
    season: 'Season 11',
    steps: [
      {
        id: 'fre-PDi3Ka-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 5 农吃羊，1 农第一时间拍下 1 座磨坊与 1 座房屋',
            refs: ['train_villager', 'build_mill', 'build_house'],
          },
        ],
      },
      {
        id: 'fre-PDi3Ka-2',
        age: '黑暗时代',
        time: '00:18',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '再补 1 农吃羊，并立即在磨坊点手推车',
            refs: ['train_villager', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'fre-PDi3Ka-3',
        age: '黑暗时代',
        time: '00:36',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 集结金矿，连续补 4 农采金并建采矿场',
            refs: ['select_tc', 'train_villager', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'fre-PDi3Ka-4',
        age: '黑暗时代',
        time: '1:46',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 改集结吃羊，一直补食农直到升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-PDi3Ka-5',
        age: '升封建',
        time: '2:45',
        villagerHint: '15 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '拉 4 名吃羊农建造骑兵学校升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'fre-PDi3Ka-6',
        age: '升封建',
        time: '3:00',
        villagerHint: '16 农',
        villagers: { food: 7, wood: 1, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 集结砍过路树，补伐木农至 5 农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-PDi3Ka-7',
        age: '封建时代',
        time: '4:30',
        villagerHint: '21 农',
        villagers: { food: 12, wood: 5, gold: 4, stone: 0 },
        actions: [
          {
            text: '升封建立刻研究专业斥候，同时造皇家骑士并补 3 名斥候拉鹿',
            refs: ['train_knight', 'select_scout'],
          },
        ],
      },
      {
        id: 'fre-PDi3Ka-8',
        age: '封建时代',
        time: '5:00',
        villagerHint: '22 农',
        villagers: { food: 12, wood: 5, gold: 4, stone: 0 },
        actions: [
          {
            text: '拍下靶场，随后视对手出兵动态调整继续爆皇家骑士或转弓箭手',
            refs: ['build_archery_range', 'train_archer', 'train_knight'],
          },
        ],
      },
    ],
  },
  {
    id: 'french-JZrP7KM0VDBiL7Wtno2j',
    civId: 'french',
    title: '3:40 极速三骑士转海量弓箭手',
    styleTag: '速骑士压制',
    difficulty: '简单',
    summary:
      '3:40 极速骑兵学校出 3 名皇家骑士逼迫对手出长矛，随后双靶场海量弓箭手反制，对英格兰、拜占庭、奥斯曼等步兵文明杀伤力极强。',
    sourceUrl: 'https://aoe4guides.com/builds/JZrP7KM0VDBiL7Wtno2j',
    author: 'Valdemar1902',
    season: 'Season 9',
    steps: [
      {
        id: 'fre-JZrP7K-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '全员 6 农吃羊（将羊拉紧贴 TC，斥候尽快带 1 只羊回城凑齐 4 只羊）',
            refs: ['train_villager', 'select_scout'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-2',
        age: '黑暗时代',
        time: '0:18',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '第 1 名新农建造房屋后立刻转去吃羊',
            refs: ['build_house', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-3',
        age: '黑暗时代',
        time: '0:36',
        villagerHint: '8 农',
        villagers: { food: 7, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '派 3 农采金并建造采矿场',
            refs: ['build_mining_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-4',
        age: '黑暗时代',
        time: '1:32',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结羊群持续补吃羊农，直到凑齐升封建资源',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-5',
        age: '升封建',
        time: '2:12',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '所有食农强制交肉，立刻拉 5 农建造骑兵学校极速升封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-6',
        age: '升封建',
        time: '2:50',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 继续集结食物，补食农直到 11 农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-7',
        age: '升封建',
        time: '第 7 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '5 名升本农 Shift 预约树林，完工后直接拍房屋与伐木场开始伐木',
            refs: ['build_house', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-8',
        age: '封建时代',
        time: '3:40',
        villagerHint: '18 农',
        villagers: { food: 10, wood: 5, gold: 3, stone: 0 },
        actions: [
          {
            text: '骑兵学校连续排队造 3 名皇家骑士骚扰，攒够 150 木立刻拍第 1 座靶场',
            refs: ['train_knight', 'build_archery_range'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-9',
        age: '封建时代',
        time: '4:05',
        villagerHint: '19 农',
        villagers: { food: 11, wood: 5, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指木材，持续补木农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-10',
        age: '封建时代',
        time: '4:55',
        villagerHint: '21 农',
        villagers: { food: 11, wood: 7, gold: 3, stone: 0 },
        actions: [
          {
            text: '拍下靶场并持续爆弓箭手配合皇家骑士点杀长矛兵',
            refs: ['build_archery_range', 'train_archer'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-11',
        age: '封建时代',
        time: '5:50',
        villagerHint: '25 农',
        villagers: { food: 11, wood: 11, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 改集结金矿，补采金农至 6 农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'fre-JZrP7K-12',
        age: '封建时代',
        time: '6:30',
        villagerHint: '29 农',
        villagers: { food: 11, wood: 12, gold: 6, stone: 0 },
        actions: [
          {
            text: '补下第 2 座靶场，成型海量弓箭手配重骑全面压制',
            refs: ['build_archery_range', 'train_archer', 'attack_move'],
          },
        ],
      },
    ],
  },

  // ================= 神圣罗马帝国 (HRE) — 2 套 =================
  {
    id: 'hre-PZycr2KliA5cvZCB5gWI',
    civId: 'hre',
    title: '迈因维克宫殿 · 封建压制转城堡 (2026)',
    styleTag: '封建压制',
    difficulty: '中等',
    summary:
      '神罗 3 食 3 金教士轮流激励开局，2:11 迈因维克宫殿速升封建，4 分钟拍兵营与靶场，依托低价攻防与锥刺长矛按对手兵种针对性爆兵压制。',
    sourceUrl: 'https://aoe4guides.com/builds/PZycr2KliA5cvZCB5gWI',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'hre-PZycr2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 3, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '开局 3 农吃羊、3 农采金，TC 不断补农',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'hre-PZycr2-2',
        age: '黑暗时代',
        time: '0:10',
        villagerHint: '6 农',
        villagers: { food: 3, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '由采金农在金矿旁建造房屋与采矿场',
            refs: ['build_house', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'hre-PZycr2-3',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 4, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指食物，持续补食农直到升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'hre-PZycr2-4',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 6, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '拉教士将全部采金农激励 1 轮后，立刻返回食物区持续激励食农',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'hre-PZycr2-5',
        age: '升封建',
        time: '2:11',
        villagerHint: '3 农',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉全部 3 名采金农建造迈因维克宫殿升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'hre-PZycr2-6',
        age: '升封建',
        time: '2:20',
        villagerHint: '13 农',
        villagers: { food: 3, wood: 7, gold: 0, stone: 0 },
        actions: [
          {
            text: '调整配农为 3 农吃食物、7 农伐木，囤木准备下军事建筑',
            refs: ['build_lumber_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'hre-PZycr2-7',
        age: '升封建',
        time: '2:40',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 7, gold: 0, stone: 0 },
        actions: [
          {
            text: '若鹿群离家近且对局允许，集结 5 农吃鹿并研究生存技术；否则继续安心吃羊',
            refs: ['build_mill', 'select_tc'],
          },
        ],
      },
      {
        id: 'hre-PZycr2-8',
        age: '封建时代',
        time: '4:05',
        villagerHint: '18 农',
        villagers: { food: 8, wood: 7, gold: 3, stone: 0 },
        actions: [
          {
            text: '3 名升本农回金矿，拍兵营与靶场按对手打法出兵：1) 对手速城堡出长矛兵 + 弓箭手',
            refs: ['build_barracks', 'build_archery_range', 'train_spearman'],
          },
          {
            text: '2) 对手走骑手/长矛/弓手组合，则出武士 + 弓箭手正面对拼',
            refs: ['train_maa', 'train_archer'],
          },
          {
            text: '3) 对手走骑士 + 弓手组合，则出骑手 + 长矛兵，并在迈因维克宫殿研究锥刺长矛与攻防科技',
            refs: ['train_horseman', 'train_spearman', 'select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'hre-PZycr2-9',
        age: '封建时代',
        time: '第 9 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '逐步补齐经济科技并外扩吃野猪；等对手升本且打伤对手后再转城堡，若双方封建死拼则持续爆长矛 + 武士 + 弓箭手',
            refs: ['select_all_military_bld', 'train_maa', 'attack_move'],
          },
        ],
      },
    ],
  },
  {
    id: 'hre-KHFPSUZVPY3RVIf8WeGY',
    civId: 'hre',
    title: '亚琛教堂速城堡雷格尼茨转帝王',
    styleTag: '速城堡/帝王',
    difficulty: '中等',
    summary:
      '经典神罗亚琛教堂速城堡：金矿起箭孔哨站稳守，6:20 雷格尼茨大教堂冲城堡靠骑士护航教士抢圣物，随后视对手节奏施瓦本宫殿冲帝王或城堡强推。',
    sourceUrl: 'https://aoe4guides.com/builds/KHFPSUZVPY3RVIf8WeGY',
    author: 'Valdemar1902',
    season: 'Season 9',
    steps: [
      {
        id: 'hre-KHFPSU-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '6 农',
        villagers: { food: 3, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '3 农吃羊，3 农采金并在金矿旁建造房屋与采矿场',
            refs: ['train_villager', 'build_house', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-2',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '6 农',
        villagers: { food: 3, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结点直接指向食物，持续补农直到升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-3',
        age: '黑暗时代',
        time: '1:00',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '建筑落成且 3 名金农开始采金后，拉教士激励 3 名金农 1 轮，随后立即返回激励食农',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-4',
        age: '升封建',
        time: '2:00',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 4 名食农拍亚琛教堂，尽量卡在树林与城镇中心之间留出 2 格农田位覆盖最大激励圈',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-5',
        age: '升封建',
        time: '2:10',
        villagerHint: '13 农',
        villagers: { food: 3, wood: 3, gold: 3, stone: 0 },
        actions: [
          {
            text: '拉 3 农砍倒 1 棵过路树（150 木），随后挖 1 趟石料留给哨站升箭孔',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-6',
        age: '升封建',
        time: '3:00',
        villagerHint: '10 农',
        villagers: { food: 3, wood: 3, gold: 4, stone: 0 },
        actions: [
          {
            text: '再补 1 农采金，凑齐 4 名金农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-7',
        age: '升封建',
        time: '3:10',
        villagerHint: '11 农',
        villagers: { food: 4, wood: 3, gold: 4, stone: 0 },
        actions: [
          {
            text: '在金矿旁建造哨站保护核心金矿区',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-8',
        age: '封建时代',
        time: '3:37',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 4, gold: 3, stone: 3 },
        actions: [
          {
            text: '升封建后将 4 名升本农转去伐木，TC 集结点改回羊群',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-9',
        age: '封建时代',
        time: '4:00',
        villagerHint: '17 农',
        villagers: { food: 8, wood: 4, gold: 4, stone: 0 },
        actions: [
          {
            text: '补 1 座房屋并为金矿哨站升级箭孔',
            refs: ['build_house', 'build_outpost'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-10',
        age: '封建时代',
        time: '4:05',
        villagerHint: '16 农',
        villagers: { food: 8, wood: 4, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 补造 1 名教士并直接派往金矿专职激励',
            refs: ['select_tc'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-11',
        age: '封建时代',
        time: '4:10',
        villagerHint: '16 农',
        villagers: { food: 8, wood: 4, gold: 4, stone: 0 },
        actions: [
          {
            text: '每凑够 75 木就在亚琛教堂光环内陆续补种农田',
            refs: ['build_farm'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-12',
        age: '封建时代',
        time: '5:00',
        villagerHint: '20 农',
        villagers: { food: 12, wood: 4, gold: 4, stone: 0 },
        actions: [
          {
            text: '5 分钟时确保亚琛圈内种满 3 块农田，高速冲刺城堡资源',
            refs: ['build_farm', 'train_villager'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-13',
        age: '升城堡',
        time: '6:20',
        villagerHint: '22 农',
        villagers: { food: 6, wood: 4, gold: 4, stone: 0 },
        actions: [
          {
            text: '拉 8 名吃羊农建造雷格尼茨大教堂极速升城堡',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-14',
        age: '升城堡',
        time: '7:00',
        villagerHint: '17 农',
        villagers: { food: 9, wood: 4, gold: 4, stone: 0 },
        actions: [
          {
            text: '拍下马厩；若地图安全直接派双教士出门蹲守圣物，不安全则等待骑士护航',
            refs: ['build_stable'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-15',
        age: '城堡时代',
        time: '7:30',
        villagerHint: '27 农',
        villagers: { food: 11, wood: 12, gold: 4, stone: 0 },
        actions: [
          {
            text: '进城堡后补造教士并理顺经济，马厩出骑士四处骚扰并护送抢圣物',
            refs: ['train_knight', 'attack_move'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-16',
        age: '城堡时代',
        time: '8:00',
        villagerHint: '28 农',
        villagers: { food: 10, wood: 11, gold: 4, stone: 3 },
        actions: [
          {
            text: '派 3 名农民开始采石，为后续防御箭塔囤石',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-17',
        age: '城堡时代',
        time: '9:00',
        villagerHint: '30 农',
        villagers: { food: 15, wood: 8, gold: 4, stone: 3 },
        actions: [
          {
            text: '视战局补第 2 座马厩，并多拍哨站准备存放圣物强化防线',
            refs: ['build_stable', 'build_outpost'],
          },
        ],
      },
      {
        id: 'hre-KHFPSU-18',
        age: '城堡时代',
        time: '11:30',
        villagerHint: '43 农',
        villagers: { food: 14, wood: 10, gold: 4, stone: 3 },
        actions: [
          {
            text: '此处可带少量骑士拍施瓦本宫殿冲帝王（若对手极度进攻则留城堡交战，打双 TC 对手可用施瓦本快速追农）',
            refs: ['build_landmark'],
          },
          {
            text: '备足石料给哨站升加农炮台并放圣物稳固防线；到帝王后可转武士体系，别忘研究什一税谷仓与经济科技',
            refs: ['build_outpost', 'train_maa', 'select_all_eco_bld'],
          },
        ],
      },
    ],
  },

  // ================= 蒙古 (Mongols) — 2 套 =================
  {
    id: 'mongols-2nZhxl2fY9a5CcwQjS64',
    civId: 'mongols',
    title: '蒙古黑暗双矛插塔转怯薛弓 (2026)',
    styleTag: '黑暗插塔',
    difficulty: '进阶',
    summary:
      '汗射机动信号箭极速落本起敖包与兵营，黑暗石料双倍出长矛兵掩护农民封锁敌方金矿/木区插哨站，随后升封建转怯薛骑兵配弓箭手持续滚雪球。',
    sourceUrl: 'https://aoe4guides.com/builds/2nZhxl2fY9a5CcwQjS64',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'mon-2nZhxl-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '汗第一时间射出机动信号箭提速；5 农砍过路树并在旁落蒙古包交木',
            refs: ['select_scout'],
          },
          {
            text: '1 农去石矿建造敖包；城镇中心贴近树林扎营，同时把初始羊群拉回 TC',
            refs: ['build_ovoo', 'select_tc'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-2',
        age: '黑暗时代',
        time: '0:18',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指向羊群，持续补吃羊农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-3',
        age: '黑暗时代',
        time: '0:58',
        villagerHint: '6 农',
        villagers: { food: 2, wood: 3, gold: 0, stone: 0 },
        actions: [
          {
            text: '1 农在敖包范围内建造兵营；过路树 5 农拆分为 3 农继续伐木、2 农转吃羊',
            refs: ['build_barracks'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-4',
        age: '黑暗时代',
        time: '1:37',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 3, gold: 0, stone: 0 },
        actions: [
          {
            text: '兵营消耗敖包石料直接双倍训练 2 名长矛兵',
            refs: ['train_spearman'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-5',
        age: '黑暗时代',
        time: '~2:15-2:30',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '攒够第二波双矛与哨站木材后，将 3 名木农连同开局蒙古包打包搬去金矿采金',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-6',
        age: '黑暗时代',
        time: '2:40',
        villagerHint: '13 农',
        villagers: { food: 10, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '再双倍造 2 名长矛兵，同时派 1 农前压，按对手文明在敌方金矿或树林插哨站',
            refs: ['train_spearman', 'build_outpost', 'attack_move'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-7',
        age: '升封建',
        time: '第 7 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '金矿余量降至 3900/4000 时，拉 3 金农 + 2 食农建造鹿石或银树升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-8',
        age: '升封建',
        time: '4:03',
        villagerHint: '17 农',
        villagers: { food: 7, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '重新调农并集结吃羊至 11 农（标准怯薛 + 弓箭手目标配农为 11 食 / 7 木 / 5 金，之后新农全补木）',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-9',
        age: '封建时代',
        time: '~5:20',
        villagerHint: '21 农',
        villagers: { food: 11, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '进封建用升本农拍靶场与马厩，完工后转去采金（建造顺序可依对局微调，常规 3 军事建筑接铁匠铺）',
            refs: ['build_archery_range', 'build_stable'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '全力不停生产怯薛骑兵与弓箭手骚扰寻战；若对手死守（如拍防御地标）且走了鹿石，可补 1~2 座市场起贸易',
            refs: ['train_knight', 'train_archer', 'build_market'],
          },
        ],
      },
      {
        id: 'mon-2nZhxl-11',
        age: '封建时代',
        time: '8:00-10:00',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '别忘拍下铁匠铺升级铁制内甲与精钢箭头，拉高持续作战强度',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
        ],
      },
    ],
  },
  {
    id: 'mongols-ChMPx60zZhZ97YvLHSvN',
    civId: 'mongols',
    title: '蒙古强化机动 · 移动双TC整活压制',
    styleTag: '双TC整活',
    difficulty: '进阶',
    summary:
      '蒙古整活流打法：速升封建后秒点强化卓越机动性并拍出第二城镇中心，将主 TC 或二 TC 打包前推当作移动堡垒配合骑手与双倍产兵贴脸压制。',
    sourceUrl: 'https://aoe4guides.com/builds/ChMPx60zZhZ97YvLHSvN',
    author: 'Skimsh',
    season: 'Season 13',
    steps: [
      {
        id: 'mon-ChMPx6-1',
        age: '黑暗时代',
        time: '第 1 步',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '常规开局：5 农砍倒 1 棵过路树后转吃羊，1 农先拍敖包完工后再去吃羊',
            refs: ['build_ovoo', 'train_villager'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagerHint: '5 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结羊群持续补吃羊农，直到凑齐 9 食农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-3',
        age: '黑暗时代',
        time: '第 3 步',
        villagerHint: '9 农',
        villagers: { food: 9, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 改集结金矿，连续补农至 4 名金农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-4',
        age: '黑暗时代',
        time: '第 4 步',
        villagerHint: '13 农',
        villagers: { food: 9, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '升封建前基本定型在 9 食 4 金的农民分配',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-5',
        age: '升封建',
        time: '第 5 步',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 4, gold: 4, stone: 0 },
        actions: [
          {
            text: '拉 2 农建造鹿石或银树升封建；金矿采满 75 金后，全部金农立刻转去伐木',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-6',
        age: '封建时代',
        time: '第 6 步',
        villagerHint: '20 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '2 名升本农回羊群；第一时间研究强化卓越机动性',
            refs: ['select_all_eco_bld'],
          },
          {
            text: '拉全部伐木农齐修第二城镇中心',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-7',
        age: '封建时代',
        time: '第 7 步',
        villagerHint: '20 农',
        villagers: { food: 8, wood: 8, gold: 4, stone: 0 },
        actions: [
          {
            text: '重新整理配农为 8 食 8 木 4 金的均衡经济结构',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-8',
        age: '封建时代',
        time: '第 8 步',
        villagerHint: '22 农',
        villagers: { food: 10, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '攒够 150 木立刻集结农民速拍兵营、靶场或马厩（贴近敖包），开启双倍产兵',
            refs: ['build_stable', 'build_barracks', 'train_horseman'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-9',
        age: '封建时代',
        time: '6:00',
        villagerHint: '24 农',
        villagers: { food: 12, wood: 8, gold: 4, stone: 0 },
        actions: [
          {
            text: '主力部队配合打包前推的主 TC 或第二城镇中心贴脸扎营，借移动箭矢全面骚扰压制',
            refs: ['select_tc', 'select_all_military_bld', 'attack_move'],
          },
        ],
      },
      {
        id: 'mon-ChMPx6-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '持续靠双倍产兵与移动城镇中心滚雪球，视对局补铁匠铺攻防或转城堡时代终结对手',
            refs: ['select_all_military_bld', 'build_blacksmith', 'attack_move'],
          },
        ],
      },
    ],
  },

  // ================= 罗斯 (Rus) — 2 套 =================
  {
    id: 'rus-1tfWsW7TmU88pmBMndSo',
    civId: 'rus',
    title: '罗斯标准克里姆林双TC运营',
    styleTag: '标准双TC',
    difficulty: '中等',
    summary:
      '开局双狩猎小屋出三斥候抢赏金，克里姆林落鹿群稳步采石，5:40 贴克里姆林拍二本吃鹿并封强化木墙，9:25 高级贸易所或三一修道院升城堡爆发。',
    sourceUrl: 'https://aoe4guides.com/builds/1tfWsW7TmU88pmBMndSo',
    author: 'Munchy',
    season: 'Season 13',
    steps: [
      {
        id: 'rus-1tfWsW-1',
        age: '黑暗时代',
        time: '第 1 步',
        villagerHint: '6 农',
        villagers: { food: 4, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结羊群，2 农拍 2 座狩猎小屋与房屋，从狩猎小屋出 2~3 名斥候抢猎物赏金',
            refs: ['build_mill', 'build_house', 'select_scout'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-2',
        age: '升封建',
        time: '2:35',
        villagerHint: '13 农',
        villagers: { food: 11, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 2 农在鹿群旁建造克里姆林升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-3',
        age: '升封建',
        time: '2:45',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 8, gold: 0, stone: 0 },
        actions: [
          {
            text: '留 4 农继续采肉，其余农民去砍过路树；TC 集结点改指石矿（够 50 木拍采矿场）',
            refs: ['select_tc', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-4',
        age: '升封建',
        time: '3:30',
        villagerHint: '16 农',
        villagers: { food: 4, wood: 0, gold: 0, stone: 10 },
        actions: [
          {
            text: '砍完 1 棵过路树后，把全部木农拉去采石加速凑齐二本石料',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-5',
        age: '封建时代',
        time: '4:45',
        villagerHint: '20 农',
        villagers: { food: 4, wood: 16, gold: 0, stone: 0 },
        actions: [
          {
            text: '采满 300 石后采石农与升本农全部转去伐木，TC 同步集结木材',
            refs: ['select_tc', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-6',
        age: '封建时代',
        time: '5:40',
        villagerHint: '23 农',
        villagers: { food: 4, wood: 10, gold: 0, stone: 0 },
        actions: [
          {
            text: '攒够 400 木立刻拉 9 名伐木农紧贴克里姆林拍第二城镇中心',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-7',
        age: '封建时代',
        time: '6:00',
        villagerHint: '24 农',
        villagers: { food: 11, wood: 4, gold: 0, stone: 0 },
        actions: [
          {
            text: '留 4 农伐木，其余农民调去克里姆林旁吃鹿；主 TC 集结点指回羊群',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-8',
        age: '封建时代',
        time: '6:25',
        villagerHint: '25 农',
        villagers: { food: 17, wood: 8, gold: 0, stone: 0 },
        actions: [
          {
            text: '第二城镇中心完工后集结吃鹿，同时研究生存技术大幅提升打猎效率',
            refs: ['select_tc', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-9',
        age: '封建时代',
        time: '第 9 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '若遭骚扰立刻补兵营或靶场防守，并拉起罗斯强化木墙封住基地防线',
            refs: ['build_barracks', 'build_archery_range', 'build_palisade'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-10',
        age: '封建时代',
        time: '7:25',
        villagerHint: '30 农',
        villagers: { food: 17, wood: 8, gold: 5, stone: 0 },
        actions: [
          {
            text: '双 TC 集结金矿至 9 农后切回食物；依次连续研究手推车、园艺学与双刃宽斧',
            refs: ['select_tc', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-11',
        age: '升城堡',
        time: '9:25',
        villagerHint: '39 农',
        villagers: { food: 12, wood: 8, gold: 9, stone: 0 },
        actions: [
          {
            text: '拉 10 农建造高级贸易所升城堡；若要打骑射手 + 战斗僧侣 + 武士体系则改拍三一修道院',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-12',
        age: '升城堡',
        time: '第 12 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '升城堡期间双 TC 集结点全部指向木材，提前囤积爆兵木材',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-13',
        age: '城堡时代',
        time: '10:20',
        villagerHint: '45 农',
        villagers: { food: 22, wood: 14, gold: 9, stone: 0 },
        actions: [
          {
            text: '升本农民完工后全部回到鹿群继续采肉',
            refs: ['return_to_work'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-14',
        age: '城堡时代',
        time: '第 14 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '高级贸易所与圣物提供稳定被动黄金后，逐步撤离金农，保持食木人数均衡',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-15',
        age: '城堡时代',
        time: '第 15 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '记得在外围鹿群、浆果丛、野猪与金矿旁建造木造要塞保护资源点',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'rus-1tfWsW-16',
        age: '城堡时代',
        time: '16:00',
        villagerHint: '66 农',
        villagers: { food: 50, wood: 10, gold: 3, stone: 3 },
        actions: [
          {
            text: '从木农抽调人手全面铺开农田，依托高经济海量爆兵平推取胜',
            refs: ['build_farm', 'select_all_military_bld', 'attack_move'],
          },
        ],
      },
    ],
  },
  {
    id: 'rus-usDmakzUrRAdgix7Di0P',
    civId: 'rus',
    title: '罗斯马厩开局全对局变阵 (压制/双TC)',
    styleTag: '马厩双变阵',
    difficulty: '进阶',
    summary:
      '万能罗斯马厩开局：4 分钟克里姆林落本秒起马厩出 1~3 名早期骑士骚扰，随后按对手打法无缝切入封建强推一波或 6:15 鹿群双 TC 转城堡。',
    sourceUrl: 'https://aoe4guides.com/builds/usDmakzUrRAdgix7Di0P',
    author: 'Valdemar1902',
    season: 'Season 7',
    steps: [
      {
        id: 'rus-usDmak-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 4, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 先排队造 1 名斥候，随后集结点指羊；4 农吃羊，2 农建狩猎小屋（分 1 只初始羊到狩猎小屋旁）',
            refs: ['select_tc', 'select_scout', 'build_mill'],
          },
        ],
      },
      {
        id: 'rus-usDmak-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '6 农',
        villagers: { food: 4, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '狩猎小屋农民顺手建造 1 座房屋',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'rus-usDmak-3',
        age: '黑暗时代',
        time: '0:35',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '狩猎小屋完工后第一时间训练斥候出门抢赏金',
            refs: ['select_scout'],
          },
        ],
      },
      {
        id: 'rus-usDmak-4',
        age: '升封建',
        time: '2:15-2:20',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '从羊群拉 4 农拍克里姆林：计划开双 TC 拍石矿旁，走速城堡或封建强攻则拍金矿旁',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'rus-usDmak-5',
        age: '升封建',
        time: '2:20',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '留 6 农吃羊，补至 5 农先砍 3 棵过路树再建伐木场；凑齐 5 木农后 TC 改集结羊群至 11 食农',
            refs: ['build_lumber_camp', 'select_tc'],
          },
        ],
      },
      {
        id: 'rus-usDmak-6',
        age: '封建时代',
        time: '第 6 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '【分叉路线一：封建进攻变阵】直转骑弓压制并于 11~12 分钟总攻一波',
            refs: ['select_all_military_bld'],
          },
        ],
      },
      {
        id: 'rus-usDmak-7',
        age: '封建时代',
        time: '4:00',
        villagerHint: '12 农',
        villagers: { food: 7, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '4 名升本农秒拍马厩 → 房屋 → 金矿采矿场，第一时间造 1~3 名早期骑士外出骚扰',
            refs: ['build_stable', 'build_house', 'train_knight'],
          },
        ],
      },
      {
        id: 'rus-usDmak-8',
        age: '封建时代',
        time: '5:20',
        villagerHint: '20 农',
        villagers: { food: 11, wood: 5, gold: 4, stone: 0 },
        actions: [
          {
            text: '补 2 农采金后 TC 改集结木材；木农超过 11 人后分批拉农民外出吃鹿群或野猪',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'rus-usDmak-9',
        age: '封建时代',
        time: '6:15',
        villagerHint: '23 农',
        villagers: { food: 11, wood: 6, gold: 6, stone: 0 },
        actions: [
          {
            text: '补靶场接铁匠铺，持续扩经济爆兵并点出精钢箭头、铁制内甲与攻城工程，11~12 分钟全军一波',
            refs: ['build_archery_range', 'build_blacksmith', 'attack_move'],
          },
        ],
      },
      {
        id: 'rus-usDmak-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '【分叉路线二：稳健双 TC 变阵】靠早期骑士牵制节奏，家里安全开出二本',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'rus-usDmak-11',
        age: '封建时代',
        time: '4:00',
        villagerHint: '16 农',
        villagers: { food: 6, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: '4 名升本农秒拍马厩 → 房屋 → 石矿采矿场，先造 1~3 名早期骑士外出骚扰',
            refs: ['build_stable', 'build_mining_camp', 'train_knight'],
          },
        ],
      },
      {
        id: 'rus-usDmak-12',
        age: '封建时代',
        time: '第 12 步',
        villagerHint: '18 农',
        villagers: { food: 6, wood: 8, gold: 0, stone: 4 },
        actions: [
          {
            text: 'TC 集结伐木到 8 农，随后改集结石矿直到凑齐第二城镇中心石料',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'rus-usDmak-13',
        age: '封建时代',
        time: '~6:15',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 10 名以上农民前往鹿群旁速拍第二城镇中心',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'rus-usDmak-14',
        age: '封建时代',
        time: '第 14 步',
        villagerHint: '24 农',
        villagers: { food: 18, wood: 0, gold: 6, stone: 0 },
        actions: [
          {
            text: '切入速城堡配农（18 食 6 金），双 TC 集结点均指向金矿',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'rus-usDmak-15',
        age: '升城堡',
        time: '9:30',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '在树林旁拍高级贸易所升级城堡时代，同时重新调农伐木备足军事建筑木材',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'rus-usDmak-16',
        age: '升城堡',
        time: '第 16 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '升城堡过渡期间双 TC 持续补农并大量囤木，准备落地成片起军事建筑',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'rus-usDmak-17',
        age: '城堡时代',
        time: '第 17 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '按固定顺序落地拍建筑：2 座马厩 → 修道院 → 3 座靶场 → 2 座铁匠铺，成型后全面反攻',
            refs: ['build_stable', 'build_monastery', 'build_archery_range'],
          },
        ],
      },
    ],
  },
];
