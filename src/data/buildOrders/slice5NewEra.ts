import type { BuildOrder } from '../../types';

export const SLICE_5_BUILD_ORDERS: BuildOrder[] = [
  // ================= 兰开斯特家族 (House of Lancaster) — 2 套 =================
  {
    id: 'lancaster-Eo8W4KQJxYpLph1M1Ygx',
    civId: 'lancaster',
    title: '单庄园领主速攻 · 国王修道院节奏',
    styleTag: '封建快攻',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/Eo8W4KQJxYpLph1M1Ygx',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '国王修道院升封建后速拍单庄园稳住经济，马厩出 4 名兰开斯特领主配合轻骑斥候与铁质内甲强冲，残血回修道院治疗后打第二波直转城堡。',
    steps: [
      {
        id: 'lan1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '6 农吃羊，TC 持续不断补农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'lan1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指金矿，连补 3 农拍采矿场采金',
            refs: ['train_villager', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'lan1-3',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '金矿满 3 农后，TC 集结点改回食物（羊）直至点升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'lan1-4',
        age: '升封建',
        time: '1:55',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 3 名金农拍国王修道院升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'lan1-5',
        age: '升封建',
        time: '2:00',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 2, gold: 0, stone: 3 },
        actions: [
          {
            text: '调 3 名食农去采石，TC 集结点指门口散树伐木，为木区拍庄园攒木',
            refs: ['select_tc', 'build_lumber_camp', 'build_manor'],
          },
        ],
      },
      {
        id: 'lan1-6',
        age: '升封建',
        time: '3:20',
        villagerHint: '15 农',
        villagers: { food: 4, wood: 8, gold: 0, stone: 0 },
        actions: [
          {
            text: '累计采满 100 石后于 3:20 将采石农全部撤回转伐木',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'lan1-7',
        age: '封建时代',
        time: '3:55',
        villagerHint: '15 农',
        villagers: { food: 4, wood: 8, gold: 3, stone: 0 },
        actions: [
          {
            text: '升封建完成，拉 2 农在木区拍第一座庄园，地标农转回采金',
            refs: ['build_manor', 'train_villager'],
          },
        ],
      },
      {
        id: 'lan1-8',
        age: '封建时代',
        time: '4:20',
        villagerHint: '16 农',
        villagers: { food: 5, wood: 8, gold: 3, stone: 0 },
        actions: [
          {
            text: '拍马厩，持续训练兰开斯特领主直至攒满 4 名',
            refs: ['build_stable', 'train_knight'],
          },
        ],
      },
      {
        id: 'lan1-9',
        age: '封建时代',
        time: '5:00',
        villagerHint: '20 农',
        villagers: { food: 11, wood: 6, gold: 3, stone: 0 },
        actions: [
          {
            text: '补第二座马厩或按需补兵营/靶场；务必在 8 分钟前拍下铁匠铺',
            refs: ['build_stable', 'build_blacksmith'],
          },
        ],
      },
      {
        id: 'lan1-10',
        age: '封建时代',
        time: '8:00',
        villagerHint: '29 农',
        villagers: { food: 15, wood: 8, gold: 6, stone: 0 },
        actions: [
          {
            text: '研究铁质内甲（一级远防），科技完工立刻带大队轻骑斥候、兰开斯特领主及少量长矛/弓手强冲',
            refs: ['select_all_tech_bld', 'attack_move'],
          },
        ],
      },
      {
        id: 'lan1-11',
        age: '封建时代',
        time: '第 11 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '第一波冲阵打出战损后撤回国王修道院回血，随后组织第二波强冲并顺势升城堡时代',
            refs: ['select_all_landmarks', 'attack_move', 'build_landmark'],
          },
        ],
      },
    ],
  },
  {
    id: 'lancaster-rXGNCeikXFWoOQtpWThQ',
    civId: 'lancaster',
    title: '兰开斯特城堡 · 双 TC 庄园大运营',
    styleTag: '双 TC 运营',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/rXGNCeikXFWoOQtpWThQ',
    author: 'JampiX',
    season: 'Season 13',
    summary:
      '兰开斯特城堡同时覆盖金矿与木区升封建，先补单庄园护住金矿与羊群，再采石速拍二本；后续可凭顶级前期经济接白塔速城或留在封建暴兵对拼。',
    steps: [
      {
        id: 'lan2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '6 农吃最近羊群并赶至城镇中心旁，斥候外圈探图收羊',
            refs: ['select_tc', 'train_villager', 'select_scout'],
          },
        ],
      },
      {
        id: 'lan2-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagerHint: '9 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '接下来 3 农指金矿，先拍采矿场再补房屋',
            refs: ['build_mining_camp', 'build_house'],
          },
        ],
      },
      {
        id: 'lan2-3',
        age: '黑暗时代',
        time: '第 3 步',
        villagerHint: '14 农',
        villagers: { food: 11, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '3 金到位后 TC 集结点改回羊群；凑够 400 食 200 金即拍兰开斯特城堡升封建，尽量同时罩住金矿与树林',
            refs: ['select_tc', 'build_landmark'],
          },
        ],
      },
      {
        id: 'lan2-4',
        age: '升封建',
        time: '第 4 步',
        villagerHint: '14 农',
        villagers: { food: 3, wood: 4, gold: 0, stone: 4 },
        actions: [
          {
            text: '3 名金农拍兰开斯特城堡；4 名吃羊农转采石，留 3 农吃羊，其余农民拍伐木场伐木',
            refs: ['build_landmark', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'lan2-5',
        age: '封建时代',
        time: '第 5 步',
        villagerHint: '18 农',
        villagers: { food: 3, wood: 8, gold: 0, stone: 4 },
        actions: [
          {
            text: '修完兰开斯特城堡的 3 农直接转拍庄园，位置覆盖金矿与羊群',
            refs: ['build_manor'],
          },
        ],
      },
      {
        id: 'lan2-6',
        age: '封建时代',
        time: '第 6 步',
        villagerHint: '21 农',
        villagers: { food: 3, wood: 14, gold: 0, stone: 4 },
        actions: [
          {
            text: '伐木满 8 农后，TC 集结点指庄园旁散树继续补木，石矿采满 800 石',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'lan2-7',
        age: '封建时代',
        time: '第 7 步',
        villagerHint: '24 农',
        villagers: { food: 3, wood: 4, gold: 8, stone: 0 },
        actions: [
          {
            text: '拉 9 农拍第二座城镇中心，8 农转采金，TC 集结点改回羊群',
            refs: ['build_tc', 'select_tc'],
          },
        ],
      },
      {
        id: 'lan2-8',
        age: '封建时代',
        time: '第 8 步',
        villagerHint: '26 农',
        villagers: { food: 14, wood: 4, gold: 8, stone: 0 },
        actions: [
          {
            text: '修完二本的农民立刻吃羊，双 TC 集结点均指羊群',
            refs: ['select_tc', 'train_villager'],
          },
          {
            text: '若留封建对拼：继续采石拍第二座庄园，并补伐木农拍兵营、靶场与马厩',
            refs: ['build_manor', 'build_barracks', 'build_stable'],
          },
        ],
      },
      {
        id: 'lan2-9',
        age: '升城堡',
        time: '第 9 步',
        villagerHint: '28 农',
        villagers: { food: 14, wood: 6, gold: 8, stone: 0 },
        actions: [
          {
            text: '拍白塔升城堡，放树林稳守或激进罩住石矿、金矿与鹿群',
            refs: ['build_landmark'],
          },
          {
            text: '若对手偏保守，可先开兰开斯特城堡【征召令】召 5 名半枪骑前压骚扰',
            refs: ['select_all_landmarks', 'attack_move'],
          },
        ],
      },
      {
        id: 'lan2-10',
        age: '城堡时代',
        time: '约 8:30',
        villagerHint: '30 农',
        villagers: { food: 16, wood: 6, gold: 8, stone: 0 },
        actions: [
          {
            text: '双 TC 加庄园稳进城堡时代，补齐马厩与兵营进入中后期暴兵节奏',
            refs: ['build_stable', 'build_barracks'],
          },
        ],
      },
    ],
  },

  // ================= 圣殿骑士团 (Knights Templar) — 2 套 =================
  {
    id: 'templar-ZuntAyTpZefD9dhhUxPS',
    civId: 'templar',
    title: '圣殿骑士团 · 极速双 TC 灵活转进',
    styleTag: '双 TC 运营',
    difficulty: '简单',
    sourceUrl: 'https://aoe4guides.com/builds/ZuntAyTpZefD9dhhUxPS',
    author: 'CrackedyHere',
    season: 'Season 10',
    summary:
      '圣殿骑士团高人气速二本流程，精准卡 100 金转石并控散树伐木，4:00 升封建立刻拍下二本，既可稳健转后期也可在封建用弓矛与骑士团特色兵守住一波。',
    steps: [
      {
        id: 'kt1-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 6 农吃羊，TC 保持不断补农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'kt1-2',
        age: '黑暗时代',
        time: '00:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '前 2 名新农先拍房屋，再到金矿拍采矿场采金',
            refs: ['build_house', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'kt1-3',
        age: '黑暗时代',
        time: '00:40',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '第 2 名金农到位（6 食 2 金），TC 不断补农',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'kt1-4',
        age: '黑暗时代',
        time: '01:00',
        villagerHint: '9 农',
        villagers: { food: 6, wood: 1, gold: 2, stone: 0 },
        actions: [
          {
            text: '接下来 3 名新农分别砍相互靠近的单棵散树（免拍伐木场）',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'kt1-5',
        age: '黑暗时代',
        time: '01:00',
        villagerHint: '10 农',
        villagers: { food: 6, wood: 2, gold: 2, stone: 0 },
        actions: [
          {
            text: '第 2 名伐木农继续砍近处散树（6 食 2 木 2 金）',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'kt1-6',
        age: '黑暗时代',
        time: '01:20',
        villagerHint: '11 农',
        villagers: { food: 6, wood: 3, gold: 2, stone: 0 },
        actions: [
          {
            text: '第 3 名伐木农到位；采满 100 金后立刻将 2 名金农转去采石',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'kt1-7',
        age: '黑暗时代',
        time: '01:40',
        villagerHint: '12 农',
        villagers: { food: 7, wood: 3, gold: 0, stone: 2 },
        actions: [
          {
            text: '2 农转石完成，后续新出农民全部集结吃羊',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'kt1-8',
        age: '黑暗时代',
        time: '02:00',
        villagerHint: '13 农',
        villagers: { food: 8, wood: 3, gold: 0, stone: 2 },
        actions: [
          {
            text: '持续补农吃羊至 8 食，维持 3 木 2 石',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'kt1-9',
        age: '黑暗时代',
        time: '02:20',
        villagerHint: '14 农',
        villagers: { food: 9, wood: 3, gold: 0, stone: 2 },
        actions: [
          {
            text: '继续补农吃羊至 9 食，为 02:25 大批转石做准备',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'kt1-10',
        age: '黑暗时代',
        time: '02:25',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 3, gold: 0, stone: 7 },
        actions: [
          {
            text: '02:25 准时从羊群拉 5 农转去采石（凑满 7 石）',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'kt1-11',
        age: '升封建',
        time: '02:40',
        villagerHint: '15 农',
        villagers: { food: 0, wood: 8, gold: 0, stone: 7 },
        actions: [
          {
            text: '将羊群剩余农民全转伐木（8 木 7 石）；黑暗时代最多只砍 3 棵散树',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'kt1-12',
        age: '升封建',
        time: '第 12 步',
        villagerHint: '15 农',
        villagers: { food: 0, wood: 8, gold: 0, stone: 7 },
        actions: [
          {
            text: '点选指挥所升级封建时代，保持 8 木 7 石攒齐二本资源',
            refs: ['select_tc'],
          },
        ],
      },
      {
        id: 'kt1-13',
        age: '封建时代',
        time: '04:00',
        villagerHint: '15 农',
        villagers: { food: 6, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '刚进封建立刻拉 7 名石农开拍第二座城镇中心，6 名木农转回吃羊',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'kt1-14',
        age: '封建时代',
        time: '04:20',
        villagerHint: '16 农',
        villagers: { food: 7, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '7 农赶修二本期间，主 TC 补 1 农吃羊（7 食 2 木）',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'kt1-15',
        age: '封建时代',
        time: '04:40',
        villagerHint: '17 农',
        villagers: { food: 7, wood: 3, gold: 0, stone: 0 },
        actions: [
          {
            text: '7 农持续赶修二本，新农补往伐木（7 食 3 木）',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'kt1-16',
        age: '封建时代',
        time: '05:00',
        villagerHint: '18 农',
        villagers: { food: 6, wood: 12, gold: 0, stone: 0 },
        actions: [
          {
            text: '二本完工进入双 TC 运营；若对手封建一波，用大量弓箭手搭配长矛兵与骑士团特色兵稳守',
            refs: ['select_tc', 'build_archery_range', 'build_barracks'],
          },
        ],
      },
    ],
  },
  {
    id: 'templar-nlxHE4i1PhNNXqD2XTAP',
    civId: 'templar',
    title: '医院骑士指挥所 · 鹿群双 TC 控图',
    styleTag: '双 TC 运营',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/nlxHE4i1PhNNXqD2XTAP',
    author: 'Perry',
    season: 'Season 13',
    summary:
      '选医院骑士团指挥所升封建，4:05 在鹿群旁速拍二本并按对手文明灵活补兵营/马厩/靶场，防守稳固后点安全通行与庇护所强化朝圣者收益，拍堡垒直进城堡。',
    steps: [
      {
        id: 'kt2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '6 农吃羊，TC 不断补农',
            refs: ['select_tc', 'train_villager'],
          },
          {
            text: 'TC 集结点先派 2 农依次拍房屋、采矿场后采金',
            refs: ['build_house', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'kt2-2',
        age: '黑暗时代',
        time: '0:45',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指树林补 3 农伐木；除非树林离 TC 太远，否则不要去砍门口散树',
            refs: ['select_tc', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'kt2-3',
        age: '黑暗时代',
        time: '1:45',
        villagerHint: '11 农',
        villagers: { food: 6, wood: 3, gold: 2, stone: 0 },
        actions: [
          {
            text: '3 木到位后，TC 集结点改回羊群继续补食农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'kt2-4',
        age: '黑暗时代',
        time: '2:20',
        villagerHint: '12 农',
        villagers: { food: 7, wood: 3, gold: 0, stone: 2 },
        actions: [
          {
            text: '采满 200 金后立刻将 2 名金农调去采石',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'kt2-5',
        age: '黑暗时代',
        time: '2:35',
        villagerHint: '13 农',
        villagers: { food: 0, wood: 6, gold: 0, stone: 7 },
        actions: [
          {
            text: 'TC 集结点指树林；拉 5 名吃羊农转采石，其余 2 名吃羊农转去另一片树林伐木',
            refs: ['select_tc', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'kt2-6',
        age: '升封建',
        time: '3:05',
        villagerHint: '15 农',
        villagers: { food: 0, wood: 8, gold: 0, stone: 7 },
        actions: [
          {
            text: '选择医院骑士团指挥所升级封建时代',
            refs: ['select_tc'],
          },
        ],
      },
      {
        id: 'kt2-7',
        age: '升封建',
        time: '4:00',
        villagerHint: '15 农',
        villagers: { food: 0, wood: 8, gold: 0, stone: 0 },
        actions: [
          {
            text: '采满 300 石后立刻拉 7 名石农前往二本选址；优先贴鹿群建造，若遭压制则稳妥贴浆果丛',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'kt2-8',
        age: '封建时代',
        time: '4:05',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 3, gold: 0, stone: 0 },
        actions: [
          {
            text: '攒满 400 木立刻开工建造第二座城镇中心（二本集结点指鹿群），同时调 5 名木农回吃羊',
            refs: ['build_tc', 'select_tc'],
          },
        ],
      },
      {
        id: 'kt2-9',
        age: '封建时代',
        time: '4:45',
        villagerHint: '17 农',
        villagers: { food: 5, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指金矿，准备接医院骑士与科技金消耗',
            refs: ['select_tc', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'kt2-10',
        age: '封建时代',
        time: '4:55',
        villagerHint: '17 农',
        villagers: { food: 5, wood: 4, gold: 0, stone: 0 },
        actions: [
          {
            text: '常规拍兵营；打英格兰改拍马厩，打蒙古或阿尤布改拍靶场',
            refs: ['build_barracks', 'build_stable', 'build_archery_range'],
          },
        ],
      },
      {
        id: 'kt2-11',
        age: '封建时代',
        time: '5:10',
        villagerHint: '18 农',
        villagers: { food: 12, wood: 4, gold: 1, stone: 0 },
        actions: [
          {
            text: '补房屋，并在关键路口拉木墙与哨站防骚扰',
            refs: ['build_house', 'build_palisade', 'build_outpost'],
          },
          {
            text: '在下一处食物点拍磨坊并研究生存技术',
            refs: ['build_mill', 'select_all_eco_bld'],
          },
          {
            text: '训练医院骑士控场（若遭骑兵突袭则先补长矛兵）',
            refs: ['train_maa', 'train_spearman'],
          },
          {
            text: '补靶场持续训练弓箭手配合阵型',
            refs: ['build_archery_range', 'train_archer'],
          },
        ],
      },
      {
        id: 'kt2-12',
        age: '封建时代',
        time: '6:30',
        villagerHint: '26 农',
        villagers: { food: 16, wood: 5, gold: 5, stone: 0 },
        actions: [
          {
            text: '双 TC 集结点统统改指树林补足木材运营',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'kt2-13',
        age: '升城堡',
        time: '第 13 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '补铁匠铺，研究铁质内甲（一级远防）与合身皮甲（一级近防）',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
          {
            text: '家中防线稳固后，研究安全通行与庇护所强化朝圣者路线，拍下堡垒并升级城堡时代',
            refs: ['build_keep', 'select_tc'],
          },
        ],
      },
    ],
  },

  // ================= 金帐汗国 (Golden Horde) — 2 套 =================
  {
    id: 'golden_horde-InVCf1SztRCvgzi1gEFf',
    civId: 'golden_horde',
    title: '速怯薛 + 土尔扈特卫兵 · 压制转城堡',
    styleTag: '骑兵快攻',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/InVCf1SztRCvgzi1gEFf',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '开局单农速拍敖包、金帐大营与金矿蒙古包，2:51 升封建后 4:37 秒补二敖包与马厩，凭大汗、2 怯薛与 2 土尔扈特卫兵提前骚扰，视局势打封建决战或转城堡木盾科技。',
    steps: [
      {
        id: 'gh1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '5 农',
        villagers: { food: 4, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '4 农吃羊；1 农依次拍敖包、金帐大营，最后在金矿拍蒙古包并就地采金',
            refs: ['build_ovoo', 'build_landmark', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'gh1-2',
        age: '黑暗时代',
        time: '0:37',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 持续补农，先将食物（羊）补至 7 农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'gh1-3',
        age: '黑暗时代',
        time: '1:16',
        villagerHint: '9 农',
        villagers: { food: 7, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '随后补金矿至 2 农（含开局拍蒙古包的农民）',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'gh1-4',
        age: '黑暗时代',
        time: '1:52',
        villagerHint: '11 农',
        villagers: { food: 9, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改回羊群直至凑齐升封建资源',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'gh1-5',
        age: '升封建',
        time: '2:51',
        villagerHint: '13 农',
        villagers: { food: 11, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '在金帐大营点选大汗卫队线升级封建时代',
            refs: ['select_all_landmarks'],
          },
        ],
      },
      {
        id: 'gh1-6',
        age: '升封建',
        time: '3:00',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '重新分农至 5 食 8 木 2 金，TC 集结点指食物',
            refs: ['build_lumber_camp', 'select_tc'],
          },
        ],
      },
      {
        id: 'gh1-7',
        age: '升封建',
        time: '4:25',
        villagerHint: '19 农',
        villagers: { food: 9, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '提前拉 1 名伐木农前往第二处石矿就位，准备进封建秒拍第二座敖包',
            refs: ['build_ovoo'],
          },
        ],
      },
      {
        id: 'gh1-8',
        age: '封建时代',
        time: '4:37',
        villagerHint: '18 农',
        villagers: { food: 9, wood: 7, gold: 2, stone: 0 },
        actions: [
          {
            text: '进封建立刻拍下第二座敖包与马厩，金帐大营马上排产大汗与土尔扈特卫兵',
            refs: ['build_ovoo', 'build_stable', 'select_all_landmarks'],
          },
        ],
      },
      {
        id: 'gh1-9',
        age: '封建时代',
        time: '5:16',
        villagerHint: '21 农',
        villagers: { food: 11, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '马厩持续训练怯薛骑兵',
            refs: ['train_knight'],
          },
        ],
      },
      {
        id: 'gh1-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '凑齐大汗、2 名怯薛骑兵与 2 名土尔扈特卫兵立刻出门骚扰',
            refs: ['attack_move'],
          },
        ],
      },
      {
        id: 'gh1-11',
        age: '封建时代',
        time: '5:35',
        villagerHint: '23 农',
        villagers: { food: 8, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '拉 5 农出门吃鹿群，并在旁拍设防哨站保护采食安全',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'gh1-12',
        age: '升城堡',
        time: '第 12 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '按对手节奏应变：对手封建出兵且打得过就接封建团；对手裸速城则持续出兵断资源再跟进升城',
            refs: ['select_all_military_bld', 'attack_move'],
          },
          {
            text: '升城堡一律选金帐大营【木盾与木材补给】科技（每分钟 +200 木且 +2 护甲）；帝王两条路线皆可',
            refs: ['select_all_landmarks'],
          },
        ],
      },
    ],
  },
  {
    id: 'golden_horde-uQU7FrWfIDJQ6yTna5e1',
    civId: 'golden_horde',
    title: '金帐汗国团战 · 极速帝王土尔扈特海',
    styleTag: '速帝王',
    difficulty: '进阶',
    sourceUrl: 'https://aoe4guides.com/builds/uQU7FrWfIDJQ6yTna5e1',
    author: '特列-苏菲',
    season: 'Season 12',
    summary:
      '专为团战打造的 14:40 速帝王流程：封建造满 4 座畜栏与多敖包，城堡走圣物敖包派萨满抢圣物，12:20 点石料征军冲帝王，随后点敖包什一税与全攻防拉满，无限爆土尔扈特卫兵碾压战场。',
    steps: [
      {
        id: 'gh2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '5 农',
        villagers: { food: 3, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '3 农吃羊',
            refs: ['select_tc', 'train_villager'],
          },
          {
            text: '1 农拍敖包后去金矿补蒙古包并采金',
            refs: ['build_ovoo', 'build_mining_camp'],
          },
          {
            text: '另 1 农拍金帐大营后去金矿补蒙古包并采金',
            refs: ['build_landmark', 'build_mining_camp'],
          },
          {
            text: 'TC 集结点持续指羊群，一直补至 23 农吃羊',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'gh2-2',
        age: '升封建',
        time: '3:10',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '金帐大营点选大汗卫队线升级封建时代',
            refs: ['select_all_landmarks'],
          },
          {
            text: '拉 8 名吃羊农去砍门口散树攒木',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'gh2-3',
        age: '升封建',
        time: '4:00',
        villagerHint: '17 农',
        villagers: { food: 7, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '6 名砍散树的农民转往正式树林伐木',
            refs: ['build_lumber_camp'],
          },
          {
            text: '另 2 名砍散树的农民在树林旁拍蒙古包后就地伐木',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'gh2-4',
        age: '升封建',
        time: '4:40',
        villagerHint: '19 农',
        villagers: { food: 9, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '2 名金农在金矿旁拍设防哨站保障采集安全',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'gh2-5',
        age: '封建时代',
        time: '5:00',
        villagerHint: '17 农',
        villagers: { food: 7, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '调 4 名吃羊农转去采金',
            refs: ['build_mining_camp'],
          },
          {
            text: '金帐大营训练大汗与土尔扈特卫兵防身巡逻',
            refs: ['select_all_landmarks'],
          },
        ],
      },
      {
        id: 'gh2-6',
        age: '封建时代',
        time: '5:10',
        villagerHint: '21 农',
        villagers: { food: 7, wood: 8, gold: 6, stone: 0 },
        actions: [
          {
            text: '派 1 农抢拍第二座敖包放大石料收入',
            refs: ['build_ovoo'],
          },
        ],
      },
      {
        id: 'gh2-7',
        age: '封建时代',
        time: '5:20',
        villagerHint: '21 农',
        villagers: { food: 7, wood: 8, gold: 6, stone: 0 },
        actions: [
          {
            text: '研究手推车全面提升采集与搬运效率',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'gh2-8',
        age: '封建时代',
        time: '6:20',
        villagerHint: '25 农',
        villagers: { food: 11, wood: 8, gold: 6, stone: 0 },
        actions: [
          {
            text: '每攒够 250 木就拉 4 农拍畜栏，直至凑满 4 座畜栏稳固长期食物经济',
            refs: ['build_mill'],
          },
        ],
      },
      {
        id: 'gh2-9',
        age: '升城堡',
        time: '8:50',
        villagerHint: '33 农',
        villagers: { food: 19, wood: 8, gold: 6, stone: 0 },
        actions: [
          {
            text: '金帐大营点选【圣物敖包】科技升级城堡时代',
            refs: ['select_all_landmarks'],
          },
        ],
      },
      {
        id: 'gh2-10',
        age: '升城堡',
        time: '10:00',
        villagerHint: '37 农',
        villagers: { food: 23, wood: 8, gold: 6, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指金矿，一直补至 20 名金农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'gh2-11',
        age: '升城堡',
        time: '10:50',
        villagerHint: '39 农',
        villagers: { food: 23, wood: 0, gold: 16, stone: 0 },
        actions: [
          {
            text: '木头结余满 350 木后，将 8 名伐木农全部转去采金冲帝王',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'gh2-12',
        age: '城堡时代',
        time: '11:00',
        villagerHint: '39 农',
        villagers: { food: 23, wood: 0, gold: 16, stone: 0 },
        actions: [
          {
            text: '1 农拍祈祷帐篷准备出萨满抢圣物',
            refs: ['build_monastery'],
          },
          {
            text: '另 1 农继续在外拍新敖包',
            refs: ['build_ovoo'],
          },
        ],
      },
      {
        id: 'gh2-13',
        age: '城堡时代',
        time: '11:30',
        villagerHint: '41 农',
        villagers: { food: 23, wood: 0, gold: 18, stone: 0 },
        actions: [
          {
            text: '祈祷帐篷持续训练萨满出门收圣物，顺手继续补敖包',
            refs: ['build_monastery', 'build_ovoo'],
          },
        ],
      },
      {
        id: 'gh2-14',
        age: '城堡时代',
        time: '11:50',
        villagerHint: '43 农',
        villagers: { food: 23, wood: 0, gold: 20, stone: 0 },
        actions: [
          {
            text: '20 金农到位后，TC 集结点改指树林补木',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'gh2-15',
        age: '城堡时代',
        time: '12:20',
        villagerHint: '45 农',
        villagers: { food: 23, wood: 2, gold: 20, stone: 0 },
        actions: [
          {
            text: '金帐大营点选【石料征军】科技升级帝王时代',
            refs: ['select_all_landmarks'],
          },
        ],
      },
      {
        id: 'gh2-16',
        age: '城堡时代',
        time: '13:50',
        villagerHint: '49 农',
        villagers: { food: 23, wood: 6, gold: 20, stone: 0 },
        actions: [
          {
            text: '升帝王途中派 1 农拍马厩解锁增援科技',
            refs: ['build_stable'],
          },
        ],
      },
      {
        id: 'gh2-17',
        age: '城堡时代',
        time: '14:20',
        villagerHint: '51 农',
        villagers: { food: 23, wood: 8, gold: 20, stone: 0 },
        actions: [
          {
            text: '在马厩研究【马厩增援】科技强化后期产兵爆发',
            refs: ['select_all_military_bld'],
          },
        ],
      },
      {
        id: 'gh2-18',
        age: '帝王时代',
        time: '14:40',
        villagerHint: '51 农',
        villagers: { food: 23, wood: 8, gold: 20, stone: 0 },
        actions: [
          {
            text: '进帝王立刻研究【敖包什一税】科技将敖包变成被动印钞机',
            refs: ['select_all_landmarks'],
          },
          {
            text: '派 1 农继续补敖包扩张石料与税收',
            refs: ['build_ovoo'],
          },
        ],
      },
      {
        id: 'gh2-19',
        age: '帝王时代',
        time: '15:00',
        villagerHint: '53 农',
        villagers: { food: 23, wood: 10, gold: 20, stone: 0 },
        actions: [
          {
            text: '1 农拍铁匠铺准备点满攻防',
            refs: ['build_blacksmith'],
          },
          {
            text: '金帐大营不停排产土尔扈特卫兵，滚雪球压制正面',
            refs: ['select_all_landmarks', 'attack_move'],
          },
        ],
      },
      {
        id: 'gh2-20',
        age: '帝王时代',
        time: '15:20',
        villagerHint: '53 农',
        villagers: { food: 23, wood: 10, gold: 20, stone: 0 },
        actions: [
          {
            text: '点满生物学、三级近攻（块炼铁/脱碳工艺/大马士革钢）、三级近防（合身皮甲/隔热头盔/铁匠大师）、三级远防（铁质内甲/楔形铆钉/倾斜甲面）及衬垫护甲',
            refs: ['select_all_tech_bld', 'build_university'],
          },
        ],
      },
    ],
  },

  // ================= 马其顿王朝 (Macedonian Dynasty) — 2 套 =================
  {
    id: 'macedonian-HuzXbYxxy3LMgjhXA9n0',
    civId: 'macedonian',
    title: '帝国竞技场封建压制 · 控野食转城堡节奏',
    styleTag: '封建压制',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/HuzXbYxxy3LMgjhXA9n0',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '开局找鹿配生存技术提速，2:45 拍帝国竞技场升封建出骑手压制，控住野猪与二鹿后补瓦兰吉要塞与军械库强化骑兵护甲，9~10 分钟顺势转城堡打出节奏。',
    steps: [
      {
        id: 'mac1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '6 农吃羊，斥候优先绕基地外圈寻找最近鹿群',
            refs: ['select_tc', 'train_villager', 'select_scout'],
          },
        ],
      },
      {
        id: 'mac1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指金矿，连补 3 农采金',
            refs: ['train_villager', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'mac1-3',
        age: '黑暗时代',
        time: '约 0:30',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '斥候一旦找到鹿群，立刻从羊群拉 5 农转吃鹿群',
            refs: ['build_mill'],
          },
        ],
      },
      {
        id: 'mac1-4',
        age: '黑暗时代',
        time: '第 4 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '在鹿群磨坊尽早研究生存技术加快打猎采集',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'mac1-5',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '3 金到位后，TC 集结点改回羊群直至升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'mac1-6',
        age: '升封建',
        time: '2:45',
        villagerHint: '13 农',
        villagers: { food: 5, wood: 1, gold: 3, stone: 0 },
        actions: [
          {
            text: '2:45 左右拉 4 农拍帝国竞技场升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'mac1-7',
        age: '升封建',
        time: '2:50',
        villagerHint: '9 农',
        villagers: { food: 5, wood: 1, gold: 3, stone: 0 },
        actions: [
          {
            text: '升封建期间逐步将伐木农调整至 8 人',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'mac1-8',
        age: '封建时代',
        time: '4:20',
        villagerHint: '19 农',
        villagers: { food: 9, wood: 7, gold: 3, stone: 0 },
        actions: [
          {
            text: '修完地标的农民回吃羊；点上手推车并在帝国竞技场排产骑手',
            refs: ['select_all_eco_bld', 'train_horseman'],
          },
        ],
      },
      {
        id: 'mac1-9',
        age: '封建时代',
        time: '5:10',
        villagerHint: '21 农',
        villagers: { food: 10, wood: 8, gold: 3, stone: 0 },
        actions: [
          {
            text: '研究双刃宽斧；用鹿群农民拍瓦兰吉要塞并在野食旁补哨站',
            refs: ['select_all_eco_bld', 'build_barracks', 'build_outpost'],
          },
        ],
      },
      {
        id: 'mac1-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '按对手兵种灵活补兵，边用骑手多线骚扰边控下野猪与第二群鹿',
            refs: ['select_all_military_bld', 'attack_move'],
          },
        ],
      },
      {
        id: 'mac1-11',
        age: '封建时代',
        time: '6:00',
        villagerHint: '24 农',
        villagers: { food: 13, wood: 8, gold: 3, stone: 0 },
        actions: [
          {
            text: '在金矿旁拍瓦兰吉军械库，优先点骑兵护甲升级，若出弓手则同步点远程攻击升级',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'mac1-12',
        age: '升城堡',
        time: '第 12 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '9~10 分钟左右从木区调农采金攒足食金，顺势升城堡时代接中期决战',
            refs: ['build_landmark'],
          },
        ],
      },
    ],
  },
  {
    id: 'macedonian-12dVnw8yBYpwfYpc15i4',
    civId: 'macedonian',
    title: '马其顿王朝 · 骑手骚扰速城里达里重骑',
    styleTag: '速城堡',
    difficulty: '进阶',
    sourceUrl: 'https://aoe4guides.com/builds/12dVnw8yBYpwfYpc15i4',
    author: 'Masturbeast',
    season: 'Season 12',
    summary:
      '参考 Beasty 的马其顿主流打法：开局拍瓦兰吉战营，2:25 帝国竞技场升封建后依对局出 1~6 名骑手骚扰，采 50 石点哨站箭孔，金角湾塔速城后双线暴里达里重骑抢圣物。',
    steps: [
      {
        id: 'mac2-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 5 农吃羊；1 农稍离 TC（留农田空位）拍瓦兰吉战营后回吃羊；TC 集结点先补 2 农采金，随后全集结食物直至升封建',
            refs: ['select_tc', 'train_villager', 'build_barracks'],
          },
          {
            text: '若斥候开局即发现近鹿（尤其打慢速文明），可直接拉 7 农吃鹿避免缺羊，并补第 3 名金农',
            refs: ['select_scout', 'build_mill'],
          },
        ],
      },
      {
        id: 'mac2-2',
        age: '升封建',
        time: '02:25',
        villagerHint: '13 农',
        villagers: { food: 5, wood: 2, gold: 2, stone: 0 },
        actions: [
          {
            text: '拉 4 名食农拍帝国竞技场升封建（修完回食）；调 2 名食农拍伐木场并集结补木至 6 农再改集结食物；顺手补房屋，木够在金矿拍哨站',
            refs: ['build_landmark', 'build_lumber_camp', 'build_outpost'],
          },
        ],
      },
      {
        id: 'mac2-3',
        age: '封建时代',
        time: '04:00',
        villagerHint: '17 农',
        villagers: { food: 9, wood: 6, gold: 2, stone: 0 },
        actions: [
          {
            text: '进封建立刻在帝国竞技场排产骑手',
            refs: ['train_horseman'],
          },
          {
            text: '骑手数量依对局微调：打不出伤害只出 1 名侦察；能砍农出 2~3 名；想强压出 5~6 名；拿不准默认出 2 名',
            refs: ['train_horseman', 'attack_move'],
          },
        ],
      },
      {
        id: 'mac2-4',
        age: '封建时代',
        time: '04:30',
        villagerHint: '21 农',
        villagers: { food: 11, wood: 0, gold: 5, stone: 5 },
        actions: [
          {
            text: '第 2 名骑手入队后，拉 5 名木农无采矿场裸采 50 石后回食；满 150 木最后 1 名木农拍瓦兰吉军械库与房屋；调 2 农补金其余回食（续出骑手则留 2 木）',
            refs: ['build_blacksmith', 'build_house'],
          },
          {
            text: '采满 50 石立刻给金矿哨站升级箭孔防骚扰',
            refs: ['build_outpost'],
          },
          {
            text: '骑手出门骚扰对手经济线',
            refs: ['attack_move'],
          },
        ],
      },
      {
        id: 'mac2-5',
        age: '封建时代',
        time: '05:30',
        villagerHint: '21 农',
        villagers: { food: 16, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '瓦兰吉军械库完工立刻点【鳞片马铠】，TC 集结点持续指食物攒城堡资源',
            refs: ['select_all_tech_bld', 'train_villager'],
          },
        ],
      },
      {
        id: 'mac2-6',
        age: '封建时代',
        time: '06:30',
        villagerHint: '25 农',
        villagers: { food: 15, wood: 0, gold: 10, stone: 0 },
        actions: [
          {
            text: '黄金临近升城门槛（约 450 金）时，从食物调 5 农转采金凑满 10 金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'mac2-7',
        age: '升城堡',
        time: '第 7 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '第一时间拉 8 农（遭压制拉 10~12 农）拍金角湾塔升城堡，选址尽量罩住金矿、鹿群或浆果丛',
            refs: ['build_landmark'],
          },
          {
            text: '白银攒够后尽早研究【刀刃镶嵌】提升近战伤害',
            refs: ['select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'mac2-8',
        age: '城堡时代',
        time: '第 8 步',
        villagerHint: '22 农',
        villagers: { food: 0, wood: 10, gold: 12, stone: 0 },
        actions: [
          {
            text: '进入城堡时代稳住运营，调配农民至 10 木 12 金，TC 集结点指食物',
            refs: ['select_tc', 'train_villager'],
          },
          {
            text: '第一时间补齐军事攻防与经济采集科技',
            refs: ['select_all_tech_bld', 'select_all_eco_bld'],
          },
          {
            text: '帝国竞技场开始训练里达里重骑，同时将瓦兰吉战营切换为生产里达里重骑',
            refs: ['train_knight', 'select_all_landmarks'],
          },
          {
            text: '立刻拍修道院抢全图圣物，必要时派里达里重骑护航',
            refs: ['build_monastery', 'attack_move'],
          },
          {
            text: '羊群吃完后转吃浆果与野猪；打高机动骑兵文明吃力时逐步转农田',
            refs: ['build_farm'],
          },
          {
            text: '中后期续补马厩与瓦兰吉要塞放大里达里重骑产线',
            refs: ['build_stable', 'build_barracks'],
          },
        ],
      },
      {
        id: 'mac2-9',
        age: '城堡时代',
        time: '第 9 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '依托城堡期圣物经济与里达里重骑机动优势持续控图，滚动扩大战果',
            refs: ['select_all_military_bld', 'attack_move'],
          },
        ],
      },
    ],
  },

  // ================= 战国大名 (Sengoku Daimyo) — 2 套 =================
  {
    id: 'sengoku-1RhBij4kaJESj1anpCIC',
    civId: 'sengoku',
    title: '三屋台速武田大名 · 双马厩骑兵压制',
    styleTag: '封建压制',
    difficulty: '进阶',
    sourceUrl: 'https://aoe4guides.com/builds/1RhBij4kaJESj1anpCIC',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '开局 6 木拍祭典广场，黑暗期连出 3 辆屋台货车分别蹲守野猪、鹿群与羊果区吃满被动食物，甲贺乡升封建后以多金换木拍双马厩直出武田大名庄园与骑术训练强压。',
    steps: [
      {
        id: 'sen1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 6 农直接伐木，并在树林旁拍祭典广场作为木材交资点',
            refs: ['build_lumber_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'sen1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 1, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: '第 7 农在浆果丛拍农舍，完工立刻研究【稻草包】加速采食',
            refs: ['build_mill', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen1-3',
        age: '黑暗时代',
        time: '0:40',
        villagerHint: '8 农',
        villagers: { food: 2, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点再补 3 农吃浆果',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'sen1-4',
        age: '黑暗时代',
        time: '1:08',
        villagerHint: '9 农',
        villagers: { food: 3, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: '生产第 1 辆屋台货车，派去野猪点旁开启被动食物收益',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen1-5',
        age: '黑暗时代',
        time: '1:40',
        villagerHint: '11 农',
        villagers: { food: 5, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: '浆果满员后，TC 集结点改指羊群',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'sen1-6',
        age: '黑暗时代',
        time: '1:54',
        villagerHint: '11 农',
        villagers: { food: 5, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: '生产第 2 辆屋台货车，派往鹿群旁持续采集',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen1-7',
        age: '黑暗时代',
        time: '2:22',
        villagerHint: '12 农',
        villagers: { food: 6, wood: 6, gold: 0, stone: 0 },
        actions: [
          {
            text: '生产第 3 辆屋台货车，停在基地羊群与浆果丛之间',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen1-8',
        age: '黑暗时代',
        time: '2:50',
        villagerHint: '14 农',
        villagers: { food: 8, wood: 0, gold: 6, stone: 0 },
        actions: [
          {
            text: '攒满 100 木后，将 6 名伐木农整队转去采金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'sen1-9',
        age: '黑暗时代',
        time: '3:20',
        villagerHint: '16 农',
        villagers: { food: 9, wood: 1, gold: 6, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指树林开始补木',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'sen1-10',
        age: '升封建',
        time: '3:50',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 2, gold: 6, stone: 0 },
        actions: [
          {
            text: '拉 5 名吃羊农拍甲贺乡升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'sen1-11',
        age: '升封建',
        time: '4:20',
        villagerHint: '18 农',
        villagers: { food: 4, wood: 3, gold: 6, stone: 0 },
        actions: [
          {
            text: '升封建期间 TC 集结点持续指树林补木',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'sen1-12',
        age: '升封建',
        time: '5:12',
        villagerHint: '21 农',
        villagers: { food: 4, wood: 6, gold: 6, stone: 0 },
        actions: [
          {
            text: '用多余黄金连续购买两次 100 木，确保进封建立刻拍军事建筑',
            refs: ['build_market'],
          },
        ],
      },
      {
        id: 'sen1-13',
        age: '封建时代',
        time: '5:20',
        villagerHint: '22 农',
        villagers: { food: 7, wood: 7, gold: 6, stone: 0 },
        actions: [
          {
            text: '进封建速拍双马厩，点 1 级武田氏族大名庄园并研究【骑术训练】',
            refs: ['build_stable', 'select_all_military_bld'],
          },
        ],
      },
      {
        id: 'sen1-14',
        age: '封建时代',
        time: '第 14 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '视战况补大名带队与弓足轻掩护，积极多线劫掠对手，顺势推进至城堡时代出重骑兵',
            refs: ['train_knight', 'train_archer', 'attack_move'],
          },
        ],
      },
    ],
  },
  {
    id: 'sengoku-AwbamP5dCYga2wybEzDr',
    civId: 'sengoku',
    title: '战国大名 · 金木祭典四屋台转清酒坊城堡',
    styleTag: '节奏进攻',
    difficulty: '进阶',
    sourceUrl: 'https://aoe4guides.com/builds/AwbamP5dCYga2wybEzDr',
    author: 'EOGN',
    season: 'Season 13',
    summary:
      '参考 Beasty 新版战国大名节奏：开局金木区拍祭典广场，用金换木极速补满 3 辆屋台，甲贺乡升封建后接马厩与靶场出枪骑兵与弓足轻，补第 4 屋台与武田大名庄园，13:30 拍清酒酿造坊进城堡全兵种升级。',
    steps: [
      {
        id: 'sen2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 2, gold: 3, stone: 0 },
        actions: [
          {
            text: '1 农在金矿（尽量兼顾树林）拍祭典广场，2 农伐木、3 农采金，TC 集结点指食物',
            refs: ['build_mining_camp', 'select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'sen2-2',
        age: '黑暗时代',
        time: '0:30',
        villagerHint: '7 农',
        villagers: { food: 1, wood: 2, gold: 4, stone: 0 },
        actions: [
          {
            text: '用金买木造第 1 辆屋台货车，派往野猪点或鹿群与浆果交界处',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen2-3',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 2, wood: 2, gold: 4, stone: 0 },
        actions: [
          {
            text: '派 1 农在浆果丛拍农舍',
            refs: ['build_mill'],
          },
        ],
      },
      {
        id: 'sen2-4',
        age: '黑暗时代',
        time: '1:25',
        villagerHint: '10 农',
        villagers: { food: 4, wood: 2, gold: 4, stone: 0 },
        actions: [
          {
            text: '再次买木造第 2 辆屋台货车，派往鹿群旁',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen2-5',
        age: '黑暗时代',
        time: '第 5 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '攒到 75~80 木时，将伐木农全部调去采金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'sen2-6',
        age: '黑暗时代',
        time: '2:17',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '确认 75~80 木后木农全转采金，确保金矿产速',
            refs: ['build_mining_camp'],
          },
          {
            text: '买木造第 3 辆屋台货车，停在羊群与浆果丛之间',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen2-7',
        age: '升封建',
        time: '3:18',
        villagerHint: '15 农',
        villagers: { food: 9, wood: 0, gold: 6, stone: 0 },
        actions: [
          {
            text: '拉 3 名金农加 1 名新出农民（共 4 农）拍甲贺乡升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'sen2-8',
        age: '升封建',
        time: '第 8 步',
        villagerHint: '16 农',
        villagers: { food: 9, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '4 农建造甲贺乡期间保持 9 食 3 金，TC 持续补农',
            refs: ['build_landmark', 'train_villager'],
          },
        ],
      },
      {
        id: 'sen2-9',
        age: '升封建',
        time: '3:25',
        villagerHint: '16 农',
        villagers: { food: 1, wood: 8, gold: 3, stone: 0 },
        actions: [
          {
            text: '留 1 名食农，其余 8 名食农全转伐木并拍伐木场，TC 集结点改指树林',
            refs: ['build_lumber_camp', 'select_tc'],
          },
        ],
      },
      {
        id: 'sen2-10',
        age: '升封建',
        time: '4:00',
        villagerHint: '18 农',
        villagers: { food: 0, wood: 10, gold: 3, stone: 0 },
        actions: [
          {
            text: '留守的 1 名食农补拍农舍，同时研究【稻草包】',
            refs: ['build_mill', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen2-11',
        age: '封建时代',
        time: '5:00',
        villagerHint: '19 农',
        villagers: { food: 6, wood: 10, gold: 3, stone: 0 },
        actions: [
          {
            text: '4 名地标农与 TC 集结点统统转吃食物；拉 2 名木农拍马厩与靶场',
            refs: ['select_tc', 'build_stable', 'build_archery_range'],
          },
          {
            text: '研究双刃宽斧与【竹细工】，并补出第 4 辆屋台货车',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'sen2-12',
        age: '封建时代',
        time: '5:40',
        villagerHint: '23 农',
        villagers: { food: 7, wood: 13, gold: 3, stone: 0 },
        actions: [
          {
            text: '马厩与靶场开始持续排产枪骑兵与弓足轻',
            refs: ['train_horseman', 'train_archer'],
          },
        ],
      },
      {
        id: 'sen2-13',
        age: '封建时代',
        time: '6:25',
        villagerHint: '24 农',
        villagers: { food: 9, wood: 12, gold: 3, stone: 0 },
        actions: [
          {
            text: '升级 1 级武田氏族大名庄园并训练大名领军',
            refs: ['select_all_military_bld'],
          },
        ],
      },
      {
        id: 'sen2-14',
        age: '封建时代',
        time: '6:45',
        villagerHint: '25 农',
        villagers: { food: 10, wood: 12, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指食物；食物溢满后想速城则改指金矿，想继续封建强压则改指树林多补马厩与靶场',
            refs: ['select_tc', 'build_stable', 'build_archery_range'],
          },
        ],
      },
      {
        id: 'sen2-15',
        age: '封建时代',
        time: '7:15',
        villagerHint: '27 农',
        villagers: { food: 11, wood: 12, gold: 3, stone: 0 },
        actions: [
          {
            text: '在石矿旁拍锻造厂，研究钢制箭矢、铁质内甲与【踏鞴炼铁】',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'sen2-16',
        age: '封建时代',
        time: '12:30',
        villagerHint: '42 农',
        villagers: { food: 22, wood: 6, gold: 14, stone: 0 },
        actions: [
          {
            text: '从伐木线大规模调农转金矿（凑 14 金），准备冲城堡时代',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'sen2-17',
        age: '升城堡',
        time: '13:30',
        villagerHint: '43 农',
        villagers: { food: 8, wood: 6, gold: 15, stone: 0 },
        actions: [
          {
            text: '拉 14 名食农速拍清酒酿造坊升级城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'sen2-18',
        age: '城堡时代',
        time: '14:10',
        villagerHint: '46 农',
        villagers: { food: 16, wood: 8, gold: 22, stone: 0 },
        actions: [
          {
            text: '进入城堡时代后第一时间点满主力兵种精锐升级与攻防科技',
            refs: ['select_all_military_bld', 'select_all_tech_bld'],
          },
        ],
      },
    ],
  },

  // ================= 图格鲁克王朝 (Tughlaq Dynasty) — 2 套 =================
  {
    id: 'tughlaq-M34oie9cbJkdYxZgdhGa',
    civId: 'tughlaq',
    title: '劫掠战象 + 治疗象 · 封建极速压制',
    styleTag: '封建快攻',
    difficulty: '简单',
    sourceUrl: 'https://aoe4guides.com/builds/M34oie9cbJkdYxZgdhGa',
    author: 'Eldritch',
    season: 'Season 12',
    summary:
      '信仰穹顶 3:55 速升封建，4:20 马厩直出 2 头劫掠战象配合治疗象强踩对手农民线，逼迫对手停工拉扯，随后补靶场出弓箭手专克对面长矛。',
    steps: [
      {
        id: 'tug1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 补农；开局全部 6 农与劳工象直奔浆果丛采食',
            refs: ['select_tc', 'train_villager'],
          },
          {
            text: '第 1 名新出农民也送往浆果丛',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'tug1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点将第 2 名新农指往金矿，顺手先拍房屋',
            refs: ['build_house', 'select_tc'],
          },
          {
            text: '训练一头新劳工象送往金矿充当交资点',
            refs: ['select_tc'],
          },
          {
            text: '持续集结采金直至满 3 名金农',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'tug1-3',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '再补 1 农去浆果丛，随后 TC 集结点改指羊群直至升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'tug1-4',
        age: '升封建',
        time: '2:15',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 2, gold: 2, stone: 0 },
        actions: [
          {
            text: '拉 4 名浆果农拍信仰穹顶升级封建时代',
            refs: ['build_landmark'],
          },
          {
            text: '将吃羊农与 1 名金农调去砍门口散树，TC 集结点也指散树直至补满 4 木',
            refs: ['select_tc', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'tug1-5',
        age: '升封建',
        time: '2:40',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 4, gold: 2, stone: 0 },
        actions: [
          {
            text: '4 木到位后，TC 集结点改回羊群',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'tug1-6',
        age: '升封建',
        time: '3:20',
        villagerHint: '16 农',
        villagers: { food: 6, wood: 4, gold: 1, stone: 0 },
        actions: [
          {
            text: '拉 1 名金农补拍房屋防卡人口',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'tug1-7',
        age: '封建时代',
        time: '3:55',
        villagerHint: '17 农',
        villagers: { food: 7, wood: 4, gold: 2, stone: 0 },
        actions: [
          {
            text: '升封建完工，直接用 4 名地标农拍马厩，修完回采浆果',
            refs: ['build_stable'],
          },
        ],
      },
      {
        id: 'tug1-8',
        age: '封建时代',
        time: '4:20',
        villagerHint: '19 农',
        villagers: { food: 13, wood: 4, gold: 2, stone: 0 },
        actions: [
          {
            text: '马厩连产 2 头劫掠战象，集结点直接压往对手基地封锁资源点',
            refs: ['train_knight', 'attack_move'],
          },
        ],
      },
      {
        id: 'tug1-9',
        age: '封建时代',
        time: '5:15',
        villagerHint: '20 农',
        villagers: { food: 15, wood: 3, gold: 2, stone: 0 },
        actions: [
          {
            text: '训练 1 头治疗象赶赴前线支援 2 头劫掠战象',
            refs: ['select_all_landmarks', 'attack_move'],
          },
          {
            text: '拉 1 名伐木农补拍房屋',
            refs: ['build_house'],
          },
          {
            text: '食物凑满 16 农后 TC 集结点转指树林，必要时再补一头劳工象',
            refs: ['select_tc', 'train_villager'],
          },
          {
            text: '前排站稳后继续续产 2 头劫掠战象与 1 头治疗象扩大滚雪球',
            refs: ['train_knight', 'select_all_landmarks'],
          },
        ],
      },
      {
        id: 'tug1-10',
        age: '封建时代',
        time: '7:10',
        villagerHint: '27 农',
        villagers: { food: 16, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '若对手暴长矛兵防守，立刻拍靶场训练弓箭手点杀长矛',
            refs: ['build_archery_range', 'train_archer'],
          },
        ],
      },
    ],
  },
  {
    id: 'tughlaq-OWFiBX39naun6p3S1PSo',
    civId: 'tughlaq',
    title: '图格鲁克王朝 · 巴卡尔总督堡垒经济流',
    styleTag: '稳健运营',
    difficulty: '进阶',
    sourceUrl: 'https://aoe4guides.com/builds/OWFiBX39naun6p3S1PSo',
    author: 'Estem',
    season: 'Season 13',
    summary:
      '参考 Beasty 的图格鲁克核心打法：开局劳工象探图兼采金，200 金转采石配合信仰穹顶升封建，封建在金矿拍图格鲁克巴德堡垒并任命巴卡尔总督，点出大象经济学与手推车后出治疗象推进。',
    steps: [
      {
        id: 'tug2-1',
        age: '黑暗时代',
        time: '第 1 步',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 6 农吃食，TC 集结点指金矿并派劳工象上金矿，同时顺手用劳工象探图',
            refs: ['select_tc', 'train_villager', 'select_scout'],
          },
          {
            text: '第 1 名到达金矿的农民顺手连拍 2 座房屋',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'tug2-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '2 金到位后，TC 集结点改回羊群直至升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'tug2-3',
        age: '黑暗时代',
        time: '200 金时',
        villagerHint: '12 农',
        villagers: { food: 10, wood: 0, gold: 0, stone: 2 },
        actions: [
          {
            text: '采满 200 金后，立刻将金矿农民与劳工象一同转往石矿采石',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'tug2-4',
        age: '升封建',
        time: '第 4 步',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 0, gold: 0, stone: 5 },
        actions: [
          {
            text: '拉 3 名食农拍信仰穹顶升封建（修完转采石），同时再拉 3 名吃羊农去采石，TC 集结点也指石矿',
            refs: ['build_landmark', 'select_tc'],
          },
        ],
      },
      {
        id: 'tug2-5',
        age: '升封建',
        time: '第 5 步',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 0, gold: 0, stone: 7 },
        actions: [
          {
            text: '7 石到位后 TC 集结点改指金矿，同时在外探图的劳工象回防落位金矿',
            refs: ['select_tc'],
          },
        ],
      },
      {
        id: 'tug2-6',
        age: '封建时代',
        time: '第 6 步',
        villagerHint: '18 农',
        villagers: { food: 4, wood: 0, gold: 4, stone: 10 },
        actions: [
          {
            text: '拉 4 名金农在金矿旁拍图格鲁克巴德堡垒并准备任命巴卡尔总督（下一名新农协助拍完后继续采金）',
            refs: ['build_keep'],
          },
        ],
      },
      {
        id: 'tug2-7',
        age: '封建时代',
        time: '余石<320',
        villagerHint: '20 农',
        villagers: { food: 4, wood: 10, gold: 6, stone: 0 },
        actions: [
          {
            text: '石矿剩余低于 320 时，石农全转伐木，同时任命巴卡尔总督并升级图格鲁克巴德堡垒',
            refs: ['build_lumber_camp', 'build_keep'],
          },
          {
            text: 'TC 集结点改指树林补足木头',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'tug2-8',
        age: '封建时代',
        time: '第 8 步',
        villagerHint: '22 农',
        villagers: { food: 4, wood: 12, gold: 6, stone: 0 },
        actions: [
          {
            text: '12 木到位后，TC 集结点改回羊群补食',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'tug2-9',
        age: '封建时代',
        time: '第 9 步',
        villagerHint: '23 农',
        villagers: { food: 5, wood: 12, gold: 6, stone: 0 },
        actions: [
          {
            text: '研究【大象经济学】与手推车，同时拉 1 名金农绕图格鲁克巴德堡垒拍房屋吃加成',
            refs: ['select_all_eco_bld', 'build_house'],
          },
        ],
      },
      {
        id: 'tug2-10',
        age: '封建时代',
        time: '第 10 步',
        villagerHint: '25 农',
        villagers: { food: 7, wood: 11, gold: 5, stone: 0 },
        actions: [
          {
            text: '拉 2 农拍下第一座军事建筑（按对局选马厩、兵营或靶场）',
            refs: ['build_stable', 'build_barracks', 'build_archery_range'],
          },
        ],
      },
      {
        id: 'tug2-11',
        age: '封建时代',
        time: '第 11 步',
        villagerHint: '29 农',
        villagers: { food: 12, wood: 12, gold: 5, stone: 0 },
        actions: [
          {
            text: '大象经济学与手推车研发完成后，即可开始训练治疗象配合主力推进',
            refs: ['select_all_landmarks', 'attack_move'],
          },
        ],
      },
    ],
  },

  // ================= 金朝 (Jin Dynasty) — 2 套 =================
  {
    id: 'jin-4QvVeQaYlhiJks8oGPUF',
    civId: 'jin',
    title: '金朝极速城堡 · 牧马草场接龙亭铁浮屠',
    styleTag: '速城堡',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/4QvVeQaYlhiJks8oGPUF',
    author: 'Jupiter01',
    season: 'Season 13',
    summary:
      '参考 Valdemar 的金朝速城流程：开局骑马农民吃驯鹿配采金，2:40 拍牧马草场升封建并补草场与金矿哨站，6:20 拉 5 名骑马农民拍龙亭直冲城堡，落位修道院同步暴铁浮屠控图。',
    steps: [
      {
        id: 'jin1-1',
        age: '黑暗时代',
        time: '第 1 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 TC 持续训练骑马农民，斥候外圈探图摸清驯鹿与金矿位置',
            refs: ['select_tc', 'train_villager', 'select_scout'],
          },
        ],
      },
      {
        id: 'jin1-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagerHint: '3 农',
        villagers: { food: 1, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '1 名骑马农民去吃驯鹿',
            refs: ['train_villager'],
          },
          {
            text: '2 名骑马农民在金矿拍采矿场并采金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'jin1-3',
        age: '黑暗时代',
        time: '第 3 步',
        villagerHint: '6 农',
        villagers: { food: 4, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '持续训练骑马农民，TC 集结点一直指驯鹿',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jin1-4',
        age: '升封建',
        time: '2:40',
        villagerHint: '7 农',
        villagers: { food: 3, wood: 1, gold: 2, stone: 0 },
        actions: [
          {
            text: '第 7 名骑马农民拍牧马草场升级封建时代',
            refs: ['build_landmark'],
          },
          {
            text: '1 名伐木农砍完一整棵树后再转线',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'jin1-5',
        age: '升封建',
        time: '3:00',
        villagerHint: '8 农',
        villagers: { food: 2, wood: 1, gold: 3, stone: 0 },
        actions: [
          {
            text: '第 8 名骑马农民补往金矿（凑 3 金）',
            refs: ['train_villager'],
          },
          {
            text: '第 9 名骑马农民拍房屋后转采食物',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'jin1-6',
        age: '封建时代',
        time: '第 6 步',
        villagerHint: '10 农',
        villagers: { food: 5, wood: 1, gold: 3, stone: 0 },
        actions: [
          {
            text: '修完牧马草场的农民顺手再补建草场拓展食物经济',
            refs: ['build_mill'],
          },
        ],
      },
      {
        id: 'jin1-7',
        age: '封建时代',
        time: '第 7 步',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '伐木农砍完树后转去采食（凑 8 食）',
            refs: ['train_villager'],
          },
          {
            text: '建造农在金矿旁拍哨站防封建骚扰',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'jin1-8',
        age: '封建时代',
        time: '第 8 步',
        villagerHint: '14 农',
        villagers: { food: 9, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '维持 9 食 4 金节奏，全力攒够升城堡时代资源',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'jin1-9',
        age: '升城堡',
        time: '6:20',
        villagerHint: '14 农',
        villagers: { food: 5, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '6:20 拉 5 名骑马农民在 TC 附近中心位置拍龙亭升级城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'jin1-10',
        age: '升城堡',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '龙亭建造期间持续补农并分流伐木，为进城堡秒拍修道院攒木',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jin1-11',
        age: '城堡时代',
        time: '第 11 步',
        villagerHint: '18 农',
        villagers: { food: 6, wood: 4, gold: 5, stone: 0 },
        actions: [
          {
            text: '进城堡立刻拍修道院抢圣物，同时开始暴铁浮屠重骑控图',
            refs: ['build_monastery', 'train_knight'],
          },
        ],
      },
      {
        id: 'jin1-12',
        age: '城堡时代',
        time: '第 12 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '依托铁浮屠与圣物优势持续施压，按对手配兵补骑射或骑乘手雷兵收割战局',
            refs: ['select_all_military_bld', 'attack_move'],
          },
        ],
      },
    ],
  },
  {
    id: 'jin-BVWPo4vb45Ap4Xqn9xZf',
    civId: 'jin',
    title: '天梯第一金朝思路 · 靺鞨血统速推车开局',
    styleTag: '进阶开局',
    difficulty: '进阶',
    sourceUrl: 'https://aoe4guides.com/builds/BVWPo4vb45Ap4Xqn9xZf',
    author: 'Mxswat',
    season: 'Season 13',
    summary:
      '拆解天梯顶尖金朝玩家的丝滑暗期开局：骑马农民抢吃野鹿，3 金早解锁靺鞨血统并早点手推车让骑马农民全图飞驰，10 农按对局灵活选花塔或牧马草场升封建。',
    steps: [
      {
        id: 'jin2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '3 农',
        villagers: { food: 1, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '1 名骑马农民开局吃驯鹿',
            refs: ['select_tc', 'train_villager'],
          },
          {
            text: '2 名骑马农民直接采金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'jin2-2',
        age: '黑暗时代',
        time: '0:37',
        villagerHint: '4 农',
        villagers: { food: 1, wood: 1, gold: 2, stone: 0 },
        actions: [
          {
            text: '第 4 名骑马农民派去伐木',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'jin2-3',
        age: '黑暗时代',
        time: '0:39',
        villagerHint: '4 农',
        villagers: { food: 1, wood: 1, gold: 2, stone: 0 },
        actions: [
          {
            text: '若极早找到野鹿群且对手非黑暗长矛快攻，将驯鹿骑马农民转往野鹿群拍磨坊开吃',
            refs: ['build_mill', 'select_scout'],
          },
        ],
      },
      {
        id: 'jin2-4',
        age: '黑暗时代',
        time: '第 4 步',
        villagerHint: '5 农',
        villagers: { food: 1, wood: 1, gold: 3, stone: 0 },
        actions: [
          {
            text: '再补 1 名骑马农民采金（凑 3 金），加速解锁【靺鞨血统】',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'jin2-5',
        age: '黑暗时代',
        time: '第 5 步',
        villagerHint: '6 农',
        villagers: { food: 2, wood: 1, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指野鹿群持续补食农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jin2-6',
        age: '黑暗时代',
        time: '第 6 步',
        villagerHint: '9 农',
        villagers: { food: 5, wood: 1, gold: 3, stone: 0 },
        actions: [
          {
            text: '用伐木农拍房屋拉高人口上限',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'jin2-7',
        age: '黑暗时代',
        time: '第 7 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '第一时间研究手推车，让骑马农民移速与搬运效率飙升',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'jin2-8',
        age: '升封建',
        time: '第 8 步',
        villagerHint: '10 农',
        villagers: { food: 2, wood: 2, gold: 4, stone: 0 },
        actions: [
          {
            text: '拉 2 名骑马农民拍花塔或牧马草场升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
    ],
  },
];
