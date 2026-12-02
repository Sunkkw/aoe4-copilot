import type { BuildOrder } from '../../types';

export const SLICE_3_BUILD_ORDERS: BuildOrder[] = [
  // ================= 德里苏丹国 (Delhi Sultanate) — 2 套 =================
  {
    id: 'delhi-S3FUuhz7WEB8VYUL5qPb',
    civId: 'delhi',
    title: '速加齐劫掠者转城堡 (2026)',
    styleTag: '封建压制转城堡',
    difficulty: '中等',
    summary: '信仰穹顶速出学者进驻马厩，持续爆加齐劫掠者控图抢鹿，专业斥候吃下两群鹿后顺转城堡出战象与堡垒控图。',
    sourceUrl: 'https://aoe4guides.com/builds/S3FUuhz7WEB8VYUL5qPb',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'del1-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '开局 5 农砍 TC 旁散树凑 50 木，随后去浆果丛拍磨坊采果', refs: ['build_mill', 'train_villager'] },
          { text: '1 农建造清真寺，开局免费挂宗教与效率科技', refs: ['build_monastery'] },
        ],
      },
      {
        id: 'del1-2',
        age: '黑暗时代',
        time: '00:20',
        villagerHint: '7 农',
        villagers: { food: 0, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '新出农民补房屋，建完直接去采浆果', refs: ['build_house', 'train_villager'] },
        ],
      },
      {
        id: 'del1-3',
        age: '黑暗时代',
        time: '00:40',
        villagerHint: '8 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '再补 1 农采集食物（累计 8 食农）', refs: ['train_villager'] },
        ],
      },
      {
        id: 'del1-4',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 8, wood: 0, gold: 1, stone: 0 },
        actions: [
          { text: '接下来 3 名新农派往金矿拍采矿场采金', refs: ['build_mining_camp', 'train_villager'] },
        ],
      },
      {
        id: 'del1-5',
        age: '黑暗时代',
        time: '2:00',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 1, gold: 3, stone: 0 },
        actions: [
          { text: '先派 2 农砍已砍过的散树，再派 1 农去树林边拍伐木场（凑够 50 木把 2 名散树农一并拉入树林）', refs: ['build_lumber_camp', 'train_villager'] },
          { text: 'TC 集结点持续放伐木，补到 5 木农为止', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'del1-6',
        age: '升封建',
        time: '2:30',
        villagerHint: '13 农',
        villagers: { food: 4, wood: 2, gold: 3, stone: 0 },
        actions: [
          { text: '拉 4 名采果农在浆果丛旁拍信仰穹顶升封建', refs: ['build_landmark'] },
        ],
      },
      {
        id: 'del1-7',
        age: '升封建',
        time: '第 7 步',
        villagerHint: '18 农',
        villagers: { food: 10, wood: 5, gold: 3, stone: 0 },
        actions: [
          { text: '木农满 5 人后将集结点切回吃羊直到 12 食农，随后再切回伐木补到 12 木农', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'del1-8',
        age: '封建时代',
        time: '4:15',
        villagerHint: '21 农',
        villagers: { food: 11, wood: 5, gold: 3, stone: 0 },
        actions: [
          { text: '进入封建立刻点满全部免费封建科技', refs: ['select_all_eco_bld'] },
          { text: '拉 2 木农拍马厩，将学者进驻马厩加速，不停爆加齐劫掠者骚扰控图', refs: ['build_stable', 'train_horseman'] },
        ],
      },
      {
        id: 'del1-9',
        age: '封建时代',
        time: '6:25',
        villagerHint: '24 农',
        villagers: { food: 12, wood: 9, gold: 3, stone: 0 },
        actions: [
          { text: '按战局灵活补靶场、兵营与铁匠铺（通常先起出兵建筑，约 8-10 分钟再补双铁匠铺挂免费攻防）', refs: ['build_archery_range', 'build_barracks', 'build_blacksmith'] },
        ],
      },
      {
        id: 'del1-10',
        age: '升城堡',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '先用专业斥候将两群鹿运回基地稳住肉量，再点击升级城堡时代', refs: ['select_scout', 'build_landmark'] },
        ],
      },
      {
        id: 'del1-11',
        age: '城堡时代',
        time: '第 11 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '到城堡立刻训练战象，并追加 2 座靶场爆弓箭手与弩手组成主力部队', refs: ['build_archery_range', 'train_archer', 'train_crossbow'] },
          { text: '同步派农采石拍城堡，并研发村庄要塞科技把城堡变城镇中心爆经济', refs: ['build_keep', 'build_mining_camp'] },
        ],
      },
    ],
  },
  {
    id: 'delhi-cuoaFU7jsHTcEfw46e27',
    civId: 'delhi',
    title: '胜利之塔标准开局 · 封建压制/转城堡',
    styleTag: '圣地控图',
    difficulty: '中等',
    summary: '胜利之塔提供常驻步兵攻速加成，依托清真寺与双铁匠铺白嫖免费科技，木墙圈圣地赚金，可封建强压或转守卫者大院拍堡推进。',
    sourceUrl: 'https://aoe4guides.com/builds/cuoaFU7jsHTcEfw46e27',
    author: 'Valdemar1902',
    season: 'Season 5',
    steps: [
      {
        id: 'del2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '7 农',
        villagers: { food: 1, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '1 农先在浆果旁拍下磨坊地基再转去建清真寺；另 5 农砍 TC 旁散树', refs: ['build_mill', 'build_monastery', 'train_villager'] },
        ],
      },
      {
        id: 'del2-2',
        age: '黑暗时代',
        time: '0:20',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '新出 1 农补房屋；伐木农交木后转去采食（若未完工磨坊距离更近可直接就近交资源并建完）', refs: ['build_house', 'build_mill'] },
        ],
      },
      {
        id: 'del2-3',
        age: '黑暗时代',
        time: '0:40',
        villagerHint: '8 农',
        villagers: { food: 8, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '新出 1 农继续采食，凑齐 8 食农', refs: ['train_villager'] },
        ],
      },
      {
        id: 'del2-4',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 3, stone: 0 },
        actions: [
          { text: '接下来 3 名新农派往金矿拍采矿场采金', refs: ['build_mining_camp', 'train_villager'] },
        ],
      },
      {
        id: 'del2-5',
        age: '黑暗时代',
        time: '2:00',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 3, stone: 0 },
        actions: [
          { text: '2 名新农先砍已伐过的散树，再派 1 名新农去树林边拍伐木场', refs: ['build_lumber_camp', 'train_villager'] },
        ],
      },
      {
        id: 'del2-6',
        age: '升封建',
        time: '2:30',
        villagerHint: '13 农',
        villagers: { food: 4, wood: 2, gold: 3, stone: 0 },
        actions: [
          { text: '拉 4 名食农建造胜利之塔升封建，TC 集结点保持在伐木', refs: ['build_landmark', 'select_tc'] },
        ],
      },
      {
        id: 'del2-7',
        age: '升封建',
        time: '3:40',
        villagerHint: '9 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '金矿采至剩余约 3770 金时撤下采金农，并在清真寺排队训练学者', refs: ['build_monastery'] },
        ],
      },
      {
        id: 'del2-8',
        age: '升封建',
        time: '2:30',
        villagerHint: '9 农',
        villagers: { food: 4, wood: 2, gold: 3, stone: 0 },
        actions: [
          { text: '升本期间保持 TC 集结点持续放伐木', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'del2-9',
        age: '升封建',
        time: '3:40',
        villagerHint: '9 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '金矿采至剩余 3770 金时将采金农全部转去伐木，同时在清真寺训练学者', refs: ['build_lumber_camp', 'build_monastery'] },
        ],
      },
      {
        id: 'del2-10',
        age: '封建时代',
        time: '4:09',
        villagerHint: '18 农',
        villagers: { food: 8, wood: 10, gold: 0, stone: 0 },
        actions: [
          { text: '到封建拍铁匠铺白嫖免费攻防（对手前期不凶就直接拍双铁匠铺）', refs: ['build_blacksmith', 'select_all_tech_bld'] },
        ],
      },
      {
        id: 'del2-11',
        age: '封建时代',
        time: '第 11 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '食木农按约五五开配比，爆肉木兵种并用木墙圈护圣地，靠圣地黄金继续补学者', refs: ['build_palisade', 'build_monastery'] },
        ],
      },
      {
        id: 'del2-12',
        age: '封建时代',
        time: '第 12 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '正式进入封建爆兵阶段，按对手文明选择开局军营组合：', refs: ['select_all_military_bld'] },
          { text: '对阵英格兰、马里、神圣罗马帝国、中国：标准开马厩 + 靶场', refs: ['build_stable', 'build_archery_range'] },
          { text: '对阵阿拔斯、德里、奥斯曼：开兵营 + 靶场', refs: ['build_barracks', 'build_archery_range'] },
          { text: '对阵法兰西、罗斯、蒙古：开兵营 + 马厩', refs: ['build_barracks', 'build_stable'] },
          { text: '务必用斥候勤侦察对手建筑，灵活出克制兵种，切忌死板照搬', refs: ['select_scout'] },
        ],
      },
      {
        id: 'del2-13',
        age: '升城堡',
        time: '第 13 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '对手未升城堡时可拍守卫者大院打城堡节点一波：学者进驻凑齐 3-4 座兵营爆武士，升本农转采石前压拍堡；必要时补攻城器，推不动则靠城堡转经济发育', refs: ['build_landmark', 'build_barracks', 'train_maa'] },
        ],
      },
    ],
  },

  // ================= 中国 (Chinese) — 2 套 =================
  {
    id: 'chinese-gzZ29Jf9aytL113LZOEm',
    civId: 'chinese',
    title: '速税流封建压制 · 专业斥候 (2026)',
    styleTag: '封建压制',
    difficulty: '进阶',
    summary: '翰林院覆盖磨坊与伐木场赚取双倍税收，快速补满 4 名朝廷命官全程监督经济并靠税金研发专业斥候，边压制对手边把鹿群运回家。',
    sourceUrl: 'https://aoe4guides.com/builds/gzZ29Jf9aytL113LZOEm',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'cn1-1',
        age: '黑暗时代',
        time: '第 1 步',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '开局 6 农朝树林方向拍磨坊采食，注意为后续伐木场和翰林院预留紧邻空位', refs: ['build_mill', 'train_villager'] },
        ],
      },
      {
        id: 'cn1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 0, gold: 2, stone: 0 },
        actions: [
          { text: '派接下来 2 名新农去采黄金', refs: ['build_mining_camp', 'train_villager'] },
        ],
      },
      {
        id: 'cn1-3',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 7, wood: 0, gold: 2, stone: 0 },
        actions: [
          { text: 'TC 集结点切回食物，持续补食农直至点击升级封建', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'cn1-4',
        age: '升封建',
        time: '2:15',
        villagerHint: '12 农',
        villagers: { food: 10, wood: 0, gold: 2, stone: 0 },
        actions: [
          { text: '拉 5 农拍翰林院升封建，选址面向树林与磨坊以吃满双倍税收', refs: ['build_landmark'] },
        ],
      },
      {
        id: 'cn1-5',
        age: '升封建',
        time: '2:20',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 0, gold: 2, stone: 0 },
        actions: [
          { text: '升本期间多采 35 金备出朝廷命官，随后金农撤去砍散树；TC 先续农吃羊至 7 食农再转伐木，记得拍村庄并补伐木场', refs: ['build_village', 'build_lumber_camp', 'train_villager'] },
        ],
      },
      {
        id: 'cn1-6',
        age: '封建时代',
        time: '3:12',
        villagerHint: '15 农',
        villagers: { food: 7, wood: 8, gold: 0, stone: 0 },
        actions: [
          { text: '到封建持续训练朝廷命官直至 4 名，优先监督磨坊与伐木场提升采集效率', refs: ['zhuxi_io', 'zhuxi_supervise'] },
        ],
      },
      {
        id: 'cn1-7',
        age: '封建时代',
        time: '3:45',
        villagerHint: '16 农',
        villagers: { food: 7, wood: 9, gold: 0, stone: 0 },
        actions: [
          { text: '补建一座村庄扩展人口上限并保护经济区', refs: ['build_village'] },
        ],
      },
      {
        id: 'cn1-8',
        age: '封建时代',
        time: '4:00',
        villagerHint: '17 农',
        villagers: { food: 7, wood: 10, gold: 0, stone: 0 },
        actions: [
          { text: '第 2 名朝廷命官出炉，同步在树林补建伐木场并派命官监督', refs: ['build_lumber_camp', 'zhuxi_supervise'] },
        ],
      },
      {
        id: 'cn1-9',
        age: '封建时代',
        time: '4:20',
        villagerHint: '19 农',
        villagers: { food: 8, wood: 11, gold: 0, stone: 0 },
        actions: [
          { text: '排队第 3 名朝廷命官，余木按局势拍靶场、兵营或马厩，TC 集结点重新切回采食', refs: ['zhuxi_io', 'build_archery_range', 'build_barracks'] },
        ],
      },
      {
        id: 'cn1-10',
        age: '封建时代',
        time: '6:50',
        villagerHint: '26 农',
        villagers: { food: 12, wood: 14, gold: 0, stone: 0 },
        actions: [
          { text: '研发专业斥候，拍马厩出 4 名斥候运鹿，同时补铁匠铺研发攻防科技', refs: ['build_stable', 'build_blacksmith', 'select_scout'] },
        ],
      },
      {
        id: 'cn1-11',
        age: '封建时代',
        time: '第 11 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '后续按需调节经济并保持命官收税，税金凑够立刻点专业斥候、出斥候拉鹿，同时维持前线压制节奏', refs: ['zhuxi_supervise', 'select_all_military_bld'] },
        ],
      },
    ],
  },
  {
    id: 'chinese-AZKk4EEKB2llBxA1uqwf',
    civId: 'chinese',
    title: '中国封建税流一波 · 前置太阳瓮城',
    styleTag: '封建一波',
    difficulty: '进阶',
    summary: '开局首造朝廷命官监督磨坊白嫖 72 木，依托翰林院高额税收免挖金持续暴兵，10 分钟顺势在对手命脉前拍太阳瓮城锁死局势。',
    sourceUrl: 'https://aoe4guides.com/builds/AZKk4EEKB2llBxA1uqwf',
    author: 'Valdemar1902',
    season: 'Season 8',
    steps: [
      {
        id: 'cn2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 6, gold: 0, stone: 0 },
        actions: [
          { text: '开局 6 农全部砍 TC 旁散树，TC 首发训练 1 名朝廷命官', refs: ['zhuxi_io', 'select_tc'] },
        ],
      },
      {
        id: 'cn2-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '命官出炉且 6 农往回交木时立刻拉住别让他们交回 TC，改在浆果丛拍磨坊并用命官监督磨坊（不要 Shift 排采果，完工直接交出 72 木）', refs: ['build_mill', 'zhuxi_supervise'] },
        ],
      },
      {
        id: 'cn2-3',
        age: '黑暗时代',
        time: '0:53',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '新出农民在树林反方向拍村庄，再从之前的散树补砍 3 木后转去采金', refs: ['build_village', 'build_mining_camp'] },
          { text: '累计补足 3 名采金农', refs: ['train_villager'] },
        ],
      },
      {
        id: 'cn2-4',
        age: '黑暗时代',
        time: '1:35',
        villagerHint: '9 农',
        villagers: { food: 6, wood: 0, gold: 3, stone: 0 },
        actions: [
          { text: 'TC 集结点放食物，持续补食农直至点击升封建', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'cn2-5',
        age: '升封建',
        time: '2:45',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 7, gold: 0, stone: 0 },
        actions: [
          { text: '拉 3 农建造翰林院升封建，选址同时覆盖树林与磨坊吃满双倍税收', refs: ['build_landmark'] },
        ],
      },
      {
        id: 'cn2-6',
        age: '升封建',
        time: '3:12',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 7, gold: 0, stone: 0 },
        actions: [
          { text: '升本途中及时重调配农，木农先砍散树过渡直至补出伐木场', refs: ['train_villager'] },
        ],
      },
      {
        id: 'cn2-7',
        age: '升封建',
        time: '3:25',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 7, gold: 0, stone: 0 },
        actions: [
          { text: '凑够木材后在树林边拍下伐木场', refs: ['build_lumber_camp'] },
        ],
      },
      {
        id: 'cn2-8',
        age: '封建时代',
        time: '3:55',
        villagerHint: '18 农',
        villagers: { food: 6, wood: 12, gold: 0, stone: 0 },
        actions: [
          { text: '到达封建后补满 3 名朝廷命官，起靶场与兵营立刻开始暴兵压制', refs: ['zhuxi_io', 'build_archery_range', 'build_barracks'] },
        ],
      },
      {
        id: 'cn2-9',
        age: '封建时代',
        time: '5:25',
        villagerHint: '20 农',
        villagers: { food: 12, wood: 8, gold: 0, stone: 0 },
        actions: [
          { text: '在伐木场研发双刃宽斧并同步补齐基础经济科技', refs: ['select_all_eco_bld'] },
        ],
      },
      {
        id: 'cn2-10',
        age: '封建时代',
        time: '6:40',
        villagerHint: '24 农',
        villagers: { food: 12, wood: 12, gold: 0, stone: 0 },
        actions: [
          { text: '研发手推车，并训练第 4 名朝廷命官拉满税收与监督覆盖', refs: ['zhuxi_io', 'select_all_eco_bld'] },
        ],
      },
      {
        id: 'cn2-11',
        age: '封建时代',
        time: '8:00',
        villagerHint: '28 农',
        villagers: { food: 13, wood: 15, gold: 0, stone: 0 },
        actions: [
          { text: '拍铁匠铺研发攻防，并根据对手兵种继续追加马厩或靶场拉大兵力雪球', refs: ['build_blacksmith', 'build_stable', 'build_archery_range'] },
        ],
      },
      {
        id: 'cn2-12',
        age: '封建时代',
        time: '10:00',
        villagerHint: '33 农',
        villagers: { food: 8, wood: 20, gold: 0, stone: 0 },
        actions: [
          { text: '大军推进时拉 5 农在对手核心资源点或军事建筑前拍太阳瓮城（同步开启宋朝），无需急造冲车也能将对手逼入绝境', refs: ['build_landmark', 'attack_move'] },
        ],
      },
    ],
  },

  // ================= 阿拔斯王朝 (Abbasid Dynasty) — 2 套 =================
  {
    id: 'abbasid-q7ShhrWaVgMCyDjPQX9F',
    civId: 'abbasid',
    title: '经济侧翼速双 TC (2026)',
    styleTag: '双TC发育',
    difficulty: '简单',
    summary: '阿拔斯经典经济侧翼开局，不拉农即可升封建，到封建立刻研发肥沃新月与新鲜食材，4:50 极速落二本护木，进退自如。',
    sourceUrl: 'https://aoe4guides.com/builds/q7ShhrWaVgMCyDjPQX9F',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'abb1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '5 农去浆果丛拍磨坊与房屋后采果（阿拔斯采果效率极高）', refs: ['build_mill', 'build_house', 'train_villager'] },
          { text: '1 农在 TC 旁建造智慧宫，完工后直接去吃羊', refs: ['build_landmark'] },
        ],
      },
      {
        id: 'abb1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          { text: '新出 2 农派往金矿拍采矿场采金', refs: ['build_mining_camp', 'train_villager'] },
        ],
      },
      {
        id: 'abb1-3',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 7, wood: 0, gold: 2, stone: 0 },
        actions: [
          { text: 'TC 集结点放羊群，不停补农吃羊直至点击经济侧翼', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'abb1-4',
        age: '升封建',
        time: '2:10',
        villagerHint: '12 农',
        villagers: { food: 10, wood: 0, gold: 2, stone: 0 },
        actions: [
          { text: '资源凑齐后在智慧宫点击经济侧翼升级封建时代（无需拉农施工）', refs: ['select_all_landmarks'] },
        ],
      },
      {
        id: 'abb1-5',
        age: '升封建',
        time: '2:12',
        villagerHint: '12 农',
        villagers: { food: 5, wood: 5, gold: 2, stone: 0 },
        actions: [
          { text: '拉 5 名吃羊农转砍 TC 旁散树（拍完二本前别砍大树林，也别删掉 TC 底下那 3 棵散树）', refs: ['train_villager'] },
        ],
      },
      {
        id: 'abb1-6',
        age: '升封建',
        time: '2:20',
        villagerHint: '13 农',
        villagers: { food: 5, wood: 5, gold: 2, stone: 1 },
        actions: [
          { text: 'TC 集结点切往石矿，补足 4 名采石农', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'abb1-7',
        age: '升封建',
        time: '第 7 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '采石农就地拍下采矿场提升采石效率', refs: ['build_mining_camp'] },
        ],
      },
      {
        id: 'abb1-8',
        age: '封建时代',
        time: '4:00',
        villagerHint: '18 农',
        villagers: { food: 5, wood: 7, gold: 2, stone: 4 },
        actions: [
          { text: '到封建第一时间研发肥沃新月（建筑减价）与新鲜食材（农民减价）', refs: ['select_all_landmarks'] },
        ],
      },
      {
        id: 'abb1-9',
        age: '封建时代',
        time: '第 9 步',
        villagerHint: '19 农',
        villagers: { food: 5, wood: 8, gold: 2, stone: 4 },
        actions: [
          { text: 'TC 集结点切砍散树；金矿采至剩余 3750/4000 金时把采金农全撤去伐木', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'abb1-10',
        age: '封建时代',
        time: '4:50',
        villagerHint: '5 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '在树林旁拍下第二城镇中心保护木区，随后视局势决定留封建对拼或直冲城堡', refs: ['build_tc'] },
        ],
      },
    ],
  },
  {
    id: 'abbasid-DhPYrRM8NWmtU70s7SCm',
    civId: 'abbasid',
    title: '阿拔斯全能双 TC · 军事/文化侧翼转城堡',
    styleTag: '全能运营',
    difficulty: '中等',
    summary: '源自 Beastyqt 思路：按对手灵活选择军事侧翼送兵护二本或文化侧翼抗压，冲一级黄金时代稳进城堡，以古拉姆配弩手接管中盘。',
    sourceUrl: 'https://aoe4guides.com/builds/DhPYrRM8NWmtU70s7SCm',
    author: 'MakerOfMagic',
    season: 'Season 7',
    steps: [
      {
        id: 'abb2-1',
        age: '黑暗时代',
        time: '第 1 步',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '开局 4 农直接采浆果，2 农拍磨坊后一起采果', refs: ['build_mill', 'train_villager'] },
        ],
      },
      {
        id: 'abb2-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '下一名新农继续派去采浆果（累计 7 食农）', refs: ['train_villager'] },
        ],
      },
      {
        id: 'abb2-3',
        age: '黑暗时代',
        time: '第 3 步',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          { text: '接下来 4 名新农派去采金，顺手拍采矿场并在基地旁建起智慧宫', refs: ['build_mining_camp', 'build_landmark', 'train_villager'] },
        ],
      },
      {
        id: 'abb2-4',
        age: '升封建',
        time: '第 4 步',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 6, gold: 4, stone: 0 },
        actions: [
          { text: '点击升封建后立刻调配为 4 食 6 木 4 金；凑够 75 金后把金农转去采石备二本', refs: ['select_all_landmarks', 'build_lumber_camp'] },
        ],
      },
      {
        id: 'abb2-5',
        age: '升封建',
        time: '第 5 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '常规选军事侧翼：利用免费赠送步兵骚扰对手，或在对抗快攻文明时护航二本落点', refs: ['select_all_landmarks', 'attack_move'] },
          { text: '对阵英格兰时优先选文化侧翼，降低科技成本稳健防守', refs: ['select_all_landmarks'] },
        ],
      },
      {
        id: 'abb2-6',
        age: '封建时代',
        time: '第 6 步',
        villagerHint: '17 农',
        villagers: { food: 4, wood: 6, gold: 0, stone: 7 },
        actions: [
          { text: 'TC 集结点放石矿凑齐 7 石农，同时研发新鲜食材让农民减价', refs: ['select_tc', 'build_mining_camp'] },
        ],
      },
      {
        id: 'abb2-7',
        age: '封建时代',
        time: '第 7 步',
        villagerHint: '9 农',
        villagers: { food: 0, wood: 9, gold: 0, stone: 0 },
        actions: [
          { text: '集结点切往伐木（至 9 木农），木石资源一够立刻拍下第二城镇中心', refs: ['build_tc', 'select_tc'] },
        ],
      },
      {
        id: 'abb2-8',
        age: '封建时代',
        time: '第 8 步',
        villagerHint: '23 农',
        villagers: { food: 13, wood: 5, gold: 5, stone: 0 },
        actions: [
          { text: '二本落地后重调配农为 13 食 5 木 5 金，围绕智慧宫连建满 10 座建筑冲一级黄金时代', refs: ['build_house', 'train_villager'] },
        ],
      },
      {
        id: 'abb2-9',
        age: '升城堡',
        time: '第 9 步',
        villagerHint: '43 农',
        villagers: { food: 18, wood: 12, gold: 13, stone: 0 },
        actions: [
          { text: '若前线没有太大压力，配齐 18 食 12 木 13 金直接点升城堡时代', refs: ['select_all_landmarks'] },
        ],
      },
      {
        id: 'abb2-10',
        age: '升城堡',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '若遭受高压进攻，封建爆弓箭手顶住并争取尽快上城堡，点复合弓与老练弓箭手反打', refs: ['build_archery_range', 'train_archer'] },
        ],
      },
      {
        id: 'abb2-11',
        age: '升城堡',
        time: '第 11 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '城堡侧翼选文化侧翼：若被压死在基地内部', refs: ['select_all_landmarks'] },
          { text: '城堡侧翼选经济侧翼：若局势安全可以继续爆经济', refs: ['select_all_landmarks'] },
          { text: '城堡侧翼选军事侧翼：若封建选了文化侧翼，此时补齐军事爆发', refs: ['select_all_landmarks'] },
        ],
      },
      {
        id: 'abb2-12',
        age: '城堡时代',
        time: '第 12 步',
        villagerHint: '75 农',
        villagers: { food: 33, wood: 28, gold: 14, stone: 0 },
        actions: [
          { text: '理想主力编队为古拉姆配弩手，同时根据对手实时兵种灵活出克制单位', refs: ['train_maa', 'train_crossbow', 'select_all_military_bld'] },
          { text: '补齐手推车、双刃宽斧、园艺与特制矿镐四项经济科技', refs: ['select_all_eco_bld'] },
        ],
      },
    ],
  },

  // ================= 奥斯曼 (Ottomans) — 2 套 =================
  {
    id: 'ottomans-V125Ljbch5hAHFBNTg7F',
    civId: 'ottomans',
    title: '奥斯曼黑暗军事学院 · 双生尖塔西帕希 (2026)',
    styleTag: '封建压制',
    difficulty: '中等',
    summary: '开局远采 50 石极速拍黑暗军事学院免费出枪兵，双生尖塔神学院提供稳定浆果食物，封建双军事学院配马厩持续爆西帕希压制。',
    sourceUrl: 'https://aoe4guides.com/builds/V125Ljbch5hAHFBNTg7F',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'ott1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 0, gold: 0, stone: 5 },
        actions: [
          { text: '开局 5 农直接远采 50 石矿（不建采矿场），另 1 农拍房屋', refs: ['build_house', 'train_villager'] },
        ],
      },
      {
        id: 'ott1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 2, wood: 0, gold: 0, stone: 5 },
        actions: [
          { text: 'TC 集结点放食物，持续补农不断档', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'ott1-3',
        age: '黑暗时代',
        time: '0:30',
        villagerHint: '7 农',
        villagers: { food: 2, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '交完 50 石后砍 TC 旁散树凑 50 木，随后转采食物', refs: ['train_villager'] },
        ],
      },
      {
        id: 'ott1-4',
        age: '黑暗时代',
        time: '0:30',
        villagerHint: '7 农',
        villagers: { food: 1, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '拉 1 农建造第 1 座军事学院，立刻开始免费自动产长矛兵', refs: ['build_military_school', 'train_spearman'] },
        ],
      },
      {
        id: 'ott1-5',
        age: '黑暗时代',
        time: '0:55',
        villagerHint: '8 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '伐木农交完木全部回到食物，补至 8 食农', refs: ['train_villager'] },
        ],
      },
      {
        id: 'ott1-6',
        age: '黑暗时代',
        time: '1:04',
        villagerHint: '9 农',
        villagers: { food: 8, wood: 0, gold: 1, stone: 0 },
        actions: [
          { text: '食农凑满 8 人后，派接下来 3 名新农去采黄金', refs: ['build_mining_camp', 'train_villager'] },
        ],
      },
      {
        id: 'ott1-7',
        age: '黑暗时代',
        time: '2:00',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 3, stone: 0 },
        actions: [
          { text: '3 金农到位后，TC 集结点切回采食', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'ott1-8',
        age: '升封建',
        time: '2:50',
        villagerHint: '14 农',
        villagers: { food: 11, wood: 0, gold: 3, stone: 0 },
        actions: [
          { text: '拉 4 名食农建造双生尖塔神学院升封建，后续自带高产再生浆果', refs: ['build_landmark'] },
        ],
      },
      {
        id: 'ott1-9',
        age: '升封建',
        time: '3:00',
        villagerHint: '11 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 2 },
        actions: [
          { text: '升本调配经济：采金农转去采石，拉 5 农先砍 TC 旁散树攒木', refs: ['train_villager'] },
        ],
      },
      {
        id: 'ott1-10',
        age: '升封建',
        time: '3:20',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 3 },
        actions: [
          { text: '续 1 农去采石（累计 3 石农），木材凑够 50 后在石矿旁拍采矿场', refs: ['build_mining_camp', 'select_tc'] },
        ],
      },
      {
        id: 'ott1-11',
        age: '升封建',
        time: '3:40',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 3 },
        actions: [
          { text: '补建房屋防卡人口，TC 集结点切往伐木', refs: ['build_house', 'select_tc'] },
        ],
      },
      {
        id: 'ott1-12',
        age: '升封建',
        time: '4:00',
        villagerHint: '13 农',
        villagers: { food: 4, wood: 6, gold: 0, stone: 3 },
        actions: [
          { text: '在主树林边缘拍下伐木场正式稳定伐木', refs: ['build_lumber_camp'] },
        ],
      },
      {
        id: 'ott1-13',
        age: '封建时代',
        time: '4:30',
        villagerHint: '19 农',
        villagers: { food: 8, wood: 8, gold: 0, stone: 3 },
        actions: [
          { text: '双生尖塔神学院完工，4 名升本农直接就地采食（累计 8 食农）', refs: ['train_villager'] },
        ],
      },
      {
        id: 'ott1-14',
        age: '封建时代',
        time: '4:45',
        villagerHint: '20 农',
        villagers: { food: 8, wood: 9, gold: 0, stone: 3 },
        actions: [
          { text: '建造马厩并立刻生产西帕希骑兵控图压制', refs: ['build_stable', 'train_horseman'] },
        ],
      },
      {
        id: 'ott1-15',
        age: '封建时代',
        time: '5:20',
        villagerHint: '22 农',
        villagers: { food: 8, wood: 11, gold: 0, stone: 3 },
        actions: [
          { text: '补建第 2 座军事学院，扩大免费兵力产出', refs: ['build_military_school'] },
        ],
      },
      {
        id: 'ott1-16',
        age: '封建时代',
        time: '第 16 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '再多采 100 石后再把石农全撤去伐木，预留石头供帝国议会点出军事校园后拍第 3 座军事学院', refs: ['build_military_school'] },
        ],
      },
      {
        id: 'ott1-17',
        age: '封建时代',
        time: '5:30',
        villagerHint: '21 农',
        villagers: { food: 8, wood: 13, gold: 0, stone: 0 },
        actions: [
          { text: '紧邻军事建筑拍铁匠铺，一并享受军工加速并研发攻防', refs: ['build_blacksmith'] },
        ],
      },
      {
        id: 'ott1-18',
        age: '封建时代',
        time: '第 18 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '开局流程收尾：此时可视战局选择继续封建爆兵、冲城堡抢圣物，或补双 TC 打强势时间点推进', refs: ['select_all_military_bld', 'build_tc'] },
        ],
      },
    ],
  },
  {
    id: 'ottomans-YzmsZAlYeuZDEq4XoCcD',
    civId: 'ottomans',
    title: '军事学院封建标准开局 · 苏丹哈尼商队 (S9)',
    styleTag: '经典运营',
    difficulty: '中等',
    summary: '奥斯曼标准打法：黑暗速拍军事学院出早期长矛骚扰或帮赶鹿，拍苏丹哈尼商队驿站获被动产金，封建补双军事学院与马厩西帕希。',
    sourceUrl: 'https://aoe4guides.com/builds/YzmsZAlYeuZDEq4XoCcD',
    author: 'Valdemar1902',
    season: 'Season 9',
    steps: [
      {
        id: 'ott2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 0, gold: 0, stone: 5 },
        actions: [
          { text: '开局 5 农远采 50 石矿（不建采矿场），另 1 农建造房屋', refs: ['build_house', 'train_villager'] },
        ],
      },
      {
        id: 'ott2-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 2, wood: 0, gold: 0, stone: 5 },
        actions: [
          { text: 'TC 集结点放食物，持续补农', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'ott2-3',
        age: '黑暗时代',
        time: '0:30',
        villagerHint: '7 农',
        villagers: { food: 2, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '交完 50 石后砍 TC 旁散树凑 50 木，随后转采食物', refs: ['train_villager'] },
        ],
      },
      {
        id: 'ott2-4',
        age: '黑暗时代',
        time: '0:30',
        villagerHint: '7 农',
        villagers: { food: 1, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '拉 1 农建造第 1 座军事学院，免费产长矛兵前期骚扰对手资源或帮赶鹿', refs: ['build_military_school', 'train_spearman'] },
        ],
      },
      {
        id: 'ott2-5',
        age: '黑暗时代',
        time: '0:55',
        villagerHint: '8 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '伐木农全部回到食物，补至 8 食农', refs: ['train_villager'] },
        ],
      },
      {
        id: 'ott2-6',
        age: '黑暗时代',
        time: '1:04',
        villagerHint: '9 农',
        villagers: { food: 8, wood: 0, gold: 1, stone: 0 },
        actions: [
          { text: '食农凑满 8 人后，派 2 名新农去采黄金', refs: ['build_mining_camp', 'train_villager'] },
        ],
      },
      {
        id: 'ott2-7',
        age: '黑暗时代',
        time: '1:40',
        villagerHint: '10 农',
        villagers: { food: 8, wood: 0, gold: 2, stone: 0 },
        actions: [
          { text: '2 金农到位后，TC 集结点切回采食', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'ott2-8',
        age: '升封建',
        time: '2:50',
        villagerHint: '14 农',
        villagers: { food: 12, wood: 0, gold: 2, stone: 0 },
        actions: [
          { text: '拉 4 名食农建造苏丹哈尼商队驿站升封建，内置商人持续产出被动黄金', refs: ['build_landmark'] },
        ],
      },
      {
        id: 'ott2-9',
        age: '升封建',
        time: '3:00',
        villagerHint: '11 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 2 },
        actions: [
          { text: '升本调配经济：采金农转去采石，拉 5 农先砍 TC 旁散树攒木', refs: ['train_villager'] },
        ],
      },
      {
        id: 'ott2-10',
        age: '升封建',
        time: '3:20',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 3 },
        actions: [
          { text: '续 1 农去采石（累计 3 石农），木材凑够 50 后在石矿旁拍采矿场', refs: ['build_mining_camp', 'select_tc'] },
        ],
      },
      {
        id: 'ott2-11',
        age: '升封建',
        time: '3:40',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 3 },
        actions: [
          { text: '补建房屋防卡人口，TC 集结点切往伐木', refs: ['build_house', 'select_tc'] },
        ],
      },
      {
        id: 'ott2-12',
        age: '升封建',
        time: '4:00',
        villagerHint: '13 农',
        villagers: { food: 4, wood: 6, gold: 0, stone: 3 },
        actions: [
          { text: '在主树林边缘拍下伐木场稳定伐木', refs: ['build_lumber_camp'] },
        ],
      },
      {
        id: 'ott2-13',
        age: '封建时代',
        time: '4:30',
        villagerHint: '19 农',
        villagers: { food: 8, wood: 8, gold: 0, stone: 3 },
        actions: [
          { text: '到达封建后，4 名升本农全部回到食物（累计 8 食农）', refs: ['train_villager'] },
        ],
      },
      {
        id: 'ott2-14',
        age: '封建时代',
        time: '4:45',
        villagerHint: '20 农',
        villagers: { food: 8, wood: 9, gold: 0, stone: 3 },
        actions: [
          { text: '建造马厩并立刻训练西帕希骑兵展开压制', refs: ['build_stable', 'train_horseman'] },
        ],
      },
      {
        id: 'ott2-15',
        age: '封建时代',
        time: '5:20',
        villagerHint: '22 农',
        villagers: { food: 8, wood: 11, gold: 0, stone: 3 },
        actions: [
          { text: '补建第 2 座军事学院，持续拉高免费军力产出', refs: ['build_military_school'] },
        ],
      },
      {
        id: 'ott2-16',
        age: '封建时代',
        time: '第 16 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '再多采 100 石后再把石农全撤去伐木，预留石头供帝国议会点出军事校园后拍第 3 座军事学院', refs: ['build_military_school'] },
        ],
      },
      {
        id: 'ott2-17',
        age: '封建时代',
        time: '5:30',
        villagerHint: '21 农',
        villagers: { food: 8, wood: 13, gold: 0, stone: 0 },
        actions: [
          { text: '紧邻军事建筑拍铁匠铺，享受军工加速并同步研发攻防', refs: ['build_blacksmith'] },
        ],
      },
      {
        id: 'ott2-18',
        age: '封建时代',
        time: '第 18 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '标准开局结束：此时可灵活决定继续封建爆兵、冲城堡抢圣物，或开双 TC 打强势节点推进', refs: ['select_all_military_bld', 'build_tc'] },
        ],
      },
    ],
  },

  // ================= 马里 (Malians) — 2 套 =================
  {
    id: 'malians-0DSW4iLRlv22BXBjlirM',
    civId: 'malians',
    title: '速露天矿场转养牛流 · 索法弓骑平推 (2026)',
    styleTag: '养牛发育',
    difficulty: '中等',
    summary: '开局速拍露天矿场围 7 房屋躺赚黄金，曼萨采石场升封建先出东索长矛与标枪投掷手护矿，稳健养足 12 头牛进城堡转索法骑士配弓手全图劫掠。',
    sourceUrl: 'https://aoe4guides.com/builds/0DSW4iLRlv22BXBjlirM',
    author: 'Valdemar1902',
    season: 'Season 12',
    steps: [
      {
        id: 'mal1-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '5 农砍 TC 旁散树凑 150 木后转采食；1 农直奔金矿拍露天矿场并环绕建造 7 座房屋', refs: ['build_pit_mine', 'build_house', 'train_villager'] },
        ],
      },
      {
        id: 'mal1-2',
        age: '黑暗时代',
        time: '00:20',
        villagerHint: '7 农',
        villagers: { food: 0, wood: 6, gold: 0, stone: 0 },
        actions: [
          { text: '续 1 农去砍第 2 棵散树补足 25 木，随后 TC 集结点全程放食物', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'mal1-3',
        age: '升封建',
        time: '2:45',
        villagerHint: '12 农',
        villagers: { food: 12, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '拉 5 名食农建造曼萨采石场升封建，获取稳定被动金/石产出', refs: ['build_landmark'] },
        ],
      },
      {
        id: 'mal1-4',
        age: '升封建',
        time: '2:50',
        villagerHint: '13 农',
        villagers: { food: 4, wood: 4, gold: 0, stone: 0 },
        actions: [
          { text: '先砍散树凑 50 木，随后去主树林拍伐木场；TC 集结点放伐木一直补到 10 木农', refs: ['build_lumber_camp', 'select_tc'] },
        ],
      },
      {
        id: 'mal1-5',
        age: '封建时代',
        time: '4:11',
        villagerHint: '19 农',
        villagers: { food: 9, wood: 9, gold: 0, stone: 0 },
        actions: [
          { text: '升本农回基地吃羊，立刻点出手推车与双刃宽斧两项关键经济科技', refs: ['select_all_eco_bld'] },
        ],
      },
      {
        id: 'mal1-6',
        age: '封建时代',
        time: '4:35',
        villagerHint: '18 农',
        villagers: { food: 8, wood: 10, gold: 0, stone: 0 },
        actions: [
          { text: '拍兵营并立刻生产东索长矛防范对手骑兵骚扰', refs: ['build_barracks', 'train_spearman'] },
        ],
      },
      {
        id: 'mal1-7',
        age: '封建时代',
        time: '4:45',
        villagerHint: '19 农',
        villagers: { food: 8, wood: 10, gold: 0, stone: 0 },
        actions: [
          { text: '木农凑满 10 人后，TC 集结点切回采食', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'mal1-8',
        age: '封建时代',
        time: '5:00',
        villagerHint: '20 农',
        villagers: { food: 10, wood: 10, gold: 0, stone: 0 },
        actions: [
          { text: '拍靶场并生产标枪投掷手，强势压制对手弓箭手', refs: ['build_archery_range', 'train_archer'] },
        ],
      },
      {
        id: 'mal1-9',
        age: '封建时代',
        time: '5:50',
        villagerHint: '23 农',
        villagers: { food: 13, wood: 10, gold: 0, stone: 0 },
        actions: [
          { text: '凑齐 2 名东索长矛与 2 名标枪投掷手护航后，外出开第 2 座露天矿场并围建房屋', refs: ['build_pit_mine', 'build_house'] },
        ],
      },
      {
        id: 'mal1-10',
        age: '封建时代',
        time: '6:10',
        villagerHint: '24 农',
        villagers: { food: 14, wood: 10, gold: 0, stone: 0 },
        actions: [
          { text: '在磨坊研发园艺提升食物采集效率', refs: ['select_all_eco_bld'] },
        ],
      },
      {
        id: 'mal1-11',
        age: '封建时代',
        time: '7:00',
        villagerHint: '20 农',
        villagers: { food: 11, wood: 9, gold: 0, stone: 0 },
        actions: [
          { text: '拉 5 名吃羊农外出吃鹿，顺手拍收费哨站保护鹿群与视野', refs: ['build_outpost'] },
        ],
      },
      {
        id: 'mal1-12',
        age: '升城堡',
        time: '第 12 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '正式开启畜栏养牛经济并持续补兵，进城堡前至少养满 12 头牛；若对手裸冲城堡可直接出兵前压', refs: ['build_mill', 'select_all_military_bld'] },
        ],
      },
      {
        id: 'mal1-13',
        age: '城堡时代',
        time: '12:15',
        villagerHint: '41 农',
        villagers: { food: 1, wood: 30, gold: 10, stone: 0 },
        actions: [
          { text: '牛群供粮成形后仅需极少食农，全力暴弓箭手配索法骑士抢圣物，以高频多线劫掠与扩张赢下对局', refs: ['train_knight', 'train_archer', 'attack_move'] },
        ],
      },
    ],
  },
  {
    id: 'malians-CsxfR38jct8fQOue7MPG',
    civId: 'malians',
    title: '马里极速养牛大运营 · 富拉尼大畜栏冲城堡',
    styleTag: '养牛爆经济',
    difficulty: '简单',
    summary: '标准纯养牛运营：黑暗拍露天矿场围 6 房，封建双磨坊不停买牛塞满畜栏，8:30 拍富拉尼大畜栏直奔城堡，全木金配农爆索法骑士与毒箭弓手。',
    sourceUrl: 'https://aoe4guides.com/builds/CsxfR38jct8fQOue7MPG',
    author: 'DB43Venom',
    season: 'Season 9',
    steps: [
      {
        id: 'mal2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '5 农',
        villagers: { food: 0, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '5 农先合砍 1 棵 TC 旁散树', refs: ['train_villager'] },
          { text: '1 农直奔金矿拍露天矿场', refs: ['build_pit_mine'] },
          { text: 'TC 集结点放羊群持续补农', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'mal2-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '6 农',
        villagers: { food: 0, wood: 6, gold: 0, stone: 0 },
        actions: [
          { text: '露天矿场建完后，该农继续环绕矿场建满 6 座房屋拉高被动产金', refs: ['build_house'] },
        ],
      },
      {
        id: 'mal2-3',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '8 农',
        villagers: { food: 8, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '砍完第 1 棵散树后，立刻将这 5 农派去吃羊', refs: ['train_villager'] },
        ],
      },
      {
        id: 'mal2-4',
        age: '升封建',
        time: '2:40',
        villagerHint: '13 农',
        villagers: { food: 8, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '从羊群拉 5 农建造曼萨采石场升封建', refs: ['build_landmark'] },
        ],
      },
      {
        id: 'mal2-5',
        age: '升封建',
        time: '2:45',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 0 },
        actions: [
          { text: '除保留 4 农吃羊外，其余农民全部转砍 TC 旁散树', refs: ['train_villager'] },
          { text: 'TC 集结点切往伐木', refs: ['select_tc'] },
        ],
      },
      {
        id: 'mal2-6',
        age: '升封建',
        time: '3:25',
        villagerHint: '16 农',
        villagers: { food: 4, wood: 7, gold: 0, stone: 0 },
        actions: [
          { text: '建造 1 座磨坊并开始不间断买牛', refs: ['build_mill'] },
          { text: '散树砍完后在树林边拍 1 座伐木场', refs: ['build_lumber_camp'] },
          { text: '木农凑满 8 人后，将 TC 集结点切往黄金', refs: ['select_tc'] },
        ],
      },
      {
        id: 'mal2-7',
        age: '封建时代',
        time: '4:05',
        villagerHint: '18 农',
        villagers: { food: 4, wood: 8, gold: 6, stone: 0 },
        actions: [
          { text: '曼萨采石场完工后，5 名升本农去金矿拍 1 座采矿场并采金', refs: ['build_mining_camp'] },
          { text: '建造第 1 座畜栏开始放牛产粮', refs: ['build_mill'] },
        ],
      },
      {
        id: 'mal2-8',
        age: '封建时代',
        time: '5:00',
        villagerHint: '20 农',
        villagers: { food: 4, wood: 8, gold: 8, stone: 0 },
        actions: [
          { text: '补建第 2 座磨坊与第 2 座畜栏加速买牛', refs: ['build_mill'] },
          { text: '将磨坊集结点直接设到畜栏，让牛出炉自动入栏产粮', refs: ['select_all_eco_bld'] },
          { text: '若对手封建凶猛施压，及时拍军事建筑出克制兵种防守', refs: ['build_barracks', 'build_archery_range'] },
          { text: '若对手节奏偏慢，则继续买牛并持续扩建畜栏', refs: ['build_mill'] },
        ],
      },
      {
        id: 'mal2-9',
        age: '封建时代',
        time: '6:00',
        villagerHint: '22 农',
        villagers: { food: 4, wood: 8, gold: 10, stone: 0 },
        actions: [
          { text: '金农凑满 10 人后，TC 集结点切回采食', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'mal2-10',
        age: '封建时代',
        time: '8:00',
        villagerHint: '28 农',
        villagers: { food: 10, wood: 8, gold: 10, stone: 0 },
        actions: [
          { text: '外出在第二处金矿建造第 2 座露天矿场并围建房屋', refs: ['build_pit_mine', 'build_house'] },
        ],
      },
      {
        id: 'mal2-11',
        age: '升城堡',
        time: '8:30',
        villagerHint: '28 农',
        villagers: { food: 0, wood: 8, gold: 10, stone: 0 },
        actions: [
          { text: '拉全部食农（10 农）在畜栏群旁建造富拉尼大畜栏升城堡，大幅提升牛群产粮', refs: ['build_landmark'] },
          { text: 'TC 集结点切往伐木', refs: ['select_tc'] },
          { text: '升本期间拍 1 座马厩和 1 座靶场提前铺兵营', refs: ['build_stable', 'build_archery_range'] },
        ],
      },
      {
        id: 'mal2-12',
        age: '升城堡',
        time: '9:00',
        villagerHint: '30 农',
        villagers: { food: 2, wood: 8, gold: 10, stone: 0 },
        actions: [
          { text: '依次研发园艺、手推车与双刃宽斧三项经济科技', refs: ['select_all_eco_bld'] },
          { text: '紧接着补点施肥科技进一步扩大资源优势', refs: ['select_all_eco_bld'] },
        ],
      },
      {
        id: 'mal2-13',
        age: '升城堡',
        time: '9:30',
        villagerHint: '31 农',
        villagers: { food: 3, wood: 8, gold: 10, stone: 0 },
        actions: [
          { text: '再追加 1 座马厩和 1 座靶场准备城堡爆发', refs: ['build_stable', 'build_archery_range'] },
        ],
      },
      {
        id: 'mal2-14',
        age: '城堡时代',
        time: '10:00',
        villagerHint: '34 农',
        villagers: { food: 0, wood: 24, gold: 10, stone: 0 },
        actions: [
          { text: '富拉尼大畜栏完工，牛群供粮已完全充足，将全部升本农转去伐木（24 木 10 金）', refs: ['build_lumber_camp'] },
        ],
      },
      {
        id: 'mal2-15',
        age: '城堡时代',
        time: '10:15',
        villagerHint: '35 农',
        villagers: { food: 0, wood: 25, gold: 10, stone: 0 },
        actions: [
          { text: '拍清真寺出僧侣去抢夺地图圣物', refs: ['build_monastery'] },
        ],
      },
      {
        id: 'mal2-16',
        age: '城堡时代',
        time: '第 16 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '双马厩与双靶场全速暴产索法骑士搭配弓箭手主力部队', refs: ['train_knight', 'train_archer', 'select_all_military_bld'] },
        ],
      },
      {
        id: 'mal2-17',
        age: '城堡时代',
        time: '第 17 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '优先研发进口护甲、钢箭、铁制内甲与精锐兵种升级', refs: ['build_blacksmith', 'select_all_tech_bld'] },
          { text: '随后补齐锻铁炉、贴身皮甲与毒箭科技大幅拉高弓手输出', refs: ['select_all_tech_bld'] },
        ],
      },
      {
        id: 'mal2-18',
        age: '城堡时代',
        time: '第 18 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '中后期可考虑补市场出商人建立贸易线', refs: ['build_market'] },
          { text: '拍攻城武器厂造攻城器配合主力正面平推', refs: ['build_siege_workshop'] },
        ],
      },
    ],
  },
];
