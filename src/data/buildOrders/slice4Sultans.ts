import type { BuildOrder } from '../../types';

export const SLICE_4_BUILD_ORDERS: BuildOrder[] = [
  // ================= 拜占庭 (Byzantines) — 2 套 =================
  {
    id: 'byzantines-fnCZRz1f0MP7YeECIdro',
    civId: 'byzantines',
    title: '大酒庄节奏一波（2026）',
    styleTag: '节奏一波',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/fnCZRz1f0MP7YeECIdro',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '开局采石连拍五座蓄水池，拍大酒庄升封建吃浆果攒橄榄油，依靠高水位加成配合雇佣兵与冲车在 8 至 10 分钟发动强势推进，也可灵活转半速城拍金角湾塔。',
    steps: [
      {
        id: 'byz1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 3, wood: 0, gold: 1, stone: 2 },
        actions: [
          { text: '3 农吃羊，TC 持续补农', refs: ['train_villager'] },
          { text: '1 农在金矿拍采矿场并采金', refs: ['build_mining_camp'] },
          { text: '1 农在石矿拍采矿场并采石', refs: ['build_mining_camp'] },
          {
            text: '1 农依次建造房屋与第 1 座蓄水池，完工后转去采石',
            refs: ['build_house', 'build_cistern'],
          },
        ],
      },
      {
        id: 'byz1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 4, wood: 0, gold: 1, stone: 2 },
        actions: [
          {
            text: '新农民全部集结吃羊，直到 7 农采食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'byz1-3',
        age: '黑暗时代',
        time: '1:40',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 0, gold: 2, stone: 2 },
        actions: [
          {
            text: '补 1 农去采金（凑够 2 金农），随后 TC 集结点重新指回食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'byz1-4',
        age: '黑暗时代',
        time: '2:20',
        villagerHint: '13 农',
        villagers: { food: 9, wood: 0, gold: 2, stone: 2 },
        actions: [
          {
            text: '拉采石农民拍下第 2 座蓄水池并用水道连通',
            refs: ['build_cistern'],
          },
        ],
      },
      {
        id: 'byz1-5',
        age: '升封建',
        time: '2:30',
        villagerHint: '13 农',
        villagers: { food: 5, wood: 0, gold: 2, stone: 2 },
        actions: [
          {
            text: '拉 4 名吃羊农民紧贴浆果丛建造大酒庄升级封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'byz1-6',
        age: '升封建',
        time: '2:40',
        villagerHint: '14 农',
        villagers: { food: 4, wood: 2, gold: 2, stone: 2 },
        actions: [
          {
            text: 'TC 集结点改指树林伐木，一直补到 8 木农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'byz1-7',
        age: '升封建',
        time: '3:30',
        villagerHint: '16 农',
        villagers: { food: 4, wood: 4, gold: 2, stone: 2 },
        actions: [
          { text: '木材足够后在树林旁拍下伐木场', refs: ['build_lumber_camp'] },
        ],
      },
      {
        id: 'byz1-8',
        age: '升封建',
        time: '4:00',
        villagerHint: '18 农',
        villagers: { food: 4, wood: 6, gold: 2, stone: 2 },
        actions: [
          {
            text: '拉采金农建造第 3 座蓄水池与 1 座房屋',
            refs: ['build_cistern', 'build_house'],
          },
        ],
      },
      {
        id: 'byz1-9',
        age: '封建时代',
        time: '4:14',
        villagerHint: '18 农',
        villagers: { food: 8, wood: 6, gold: 2, stone: 2 },
        actions: [
          {
            text: '进入封建后研发园艺学与手推车，将吃羊农民拉到大酒庄旁采浆果丛攒橄榄油',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'byz1-10',
        age: '封建时代',
        time: '5:00',
        villagerHint: '21 农',
        villagers: { food: 9, wood: 8, gold: 2, stone: 2 },
        actions: [
          {
            text: '建造兵营并拍下第 4 座蓄水池（第 4 座蓄水池落成后即可停止采石）',
            refs: ['build_barracks', 'build_cistern'],
          },
        ],
      },
      {
        id: 'byz1-11',
        age: '封建时代',
        time: '5:30',
        villagerHint: '22 农',
        villagers: { food: 10, wood: 8, gold: 2, stone: 2 },
        actions: [
          {
            text: '建造雇佣兵之家并签约，利用浆果产出的橄榄油召唤雇佣兵',
            refs: ['select_all_military_bld'],
          },
        ],
      },
      {
        id: 'byz1-12',
        age: '封建时代',
        time: '6:30',
        villagerHint: '25 农',
        villagers: { food: 13, wood: 8, gold: 2, stone: 2 },
        actions: [
          {
            text: '补下第 5 座蓄水池冲满水位，同时建造铁匠铺研发钢制箭头、铁质内甲与攻城工程学',
            refs: ['build_cistern', 'build_blacksmith', 'select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'byz1-13',
        age: '封建时代',
        time: '第 13 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '保持兵营与雇佣兵之家不停暴兵，8 至 10 分钟造冲车发动大波推进；也可视局势转半速城拍金角湾塔',
            refs: ['select_all_military_bld', 'attack_move', 'build_landmark'],
          },
        ],
      },
    ],
  },
  {
    id: 'byzantines-D7Jsk12Fl2FCyiJf7q9L',
    civId: 'byzantines',
    title: '磨坊竞技场开局转 12 分速城',
    styleTag: '节奏转城',
    difficulty: '进阶',
    sourceUrl: 'https://aoe4guides.com/builds/D7Jsk12Fl2FCyiJf7q9L',
    author: 'Valdemar1902',
    season: 'Season 13',
    summary:
      '开局 6 农磨坊采浆果攒橄榄油，专门反制长矛开局文明（对阵法兰西、金帐、贞德、马里、罗斯、战国大名与德里时慎用）；拍帝国竞技场出骑手配雇佣长弓打节奏，11 分钟转升城堡拍金角湾塔出甲胄骑兵终结。',
    steps: [
      {
        id: 'byz2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 6 农前往浆果丛拍磨坊采果，其中 1 农顺手建造第 1 座蓄水池与房屋',
            refs: ['build_mill', 'build_cistern', 'build_house'],
          },
        ],
      },
      {
        id: 'byz2-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '保持 TC 持续补农不间断，斥候绕家收羊并侦察对手是否长矛开局',
            refs: ['train_villager', 'select_scout'],
          },
        ],
      },
      {
        id: 'byz2-3',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结接下来 2 名新农民前往金矿，拍采矿场并采金',
            refs: ['select_tc', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'byz2-4',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 7, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指城镇中心下方吃羊，持续补食物农民',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'byz2-5',
        age: '升封建',
        time: '2:37',
        villagerHint: '13 农',
        villagers: { food: 11, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '拉 5 名吃羊农民建造帝国竞技场升级封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'byz2-6',
        age: '升封建',
        time: '2:40',
        villagerHint: '14 农',
        villagers: { food: 6, wood: 3, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指树林伐木；采金农存够 35 黄金（供升级精锐边界兵）后一并拉去伐木',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'byz2-7',
        age: '封建时代',
        time: '4:00',
        villagerHint: '18 农',
        villagers: { food: 11, wood: 7, gold: 0, stone: 0 },
        actions: [
          {
            text: '帝国竞技场开始出骑手，同时建造雇佣兵之家、伐木场与房屋',
            refs: ['train_horseman', 'build_lumber_camp', 'build_house'],
          },
        ],
      },
      {
        id: 'byz2-8',
        age: '封建时代',
        time: '第 8 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '持续用骑手配合凯旋技能施压控图，同时补足 8 名伐木农保障建筑节奏',
            refs: ['train_horseman', 'attack_move'],
          },
        ],
      },
      {
        id: 'byz2-9',
        age: '封建时代',
        time: '4:50',
        villagerHint: '20 农',
        villagers: { food: 12, wood: 8, gold: 0, stone: 0 },
        actions: [
          {
            text: '木材满 8 农后，TC 集结回羊群补到 12 至 14 食农，随后再补 4 农去采金',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'byz2-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '雇佣兵之家签约西欧契约准备召唤长弓兵，同时保持骑手外围骚扰与侦察',
            refs: ['select_all_military_bld', 'attack_move'],
          },
        ],
      },
      {
        id: 'byz2-11',
        age: '封建时代',
        time: '5:25',
        villagerHint: '22 农',
        villagers: { food: 13, wood: 7, gold: 1, stone: 0 },
        actions: [
          {
            text: '建造兵营，按需出边界兵协防与反制敌方骑兵',
            refs: ['build_barracks', 'train_spearman'],
          },
        ],
      },
      {
        id: 'byz2-12',
        age: '封建时代',
        time: '6:00',
        villagerHint: '23 农',
        villagers: { food: 13, wood: 8, gold: 2, stone: 0 },
        actions: [
          {
            text: '建造第 2 座蓄水池并用水道连通，提高采集与出兵速率',
            refs: ['build_cistern'],
          },
        ],
      },
      {
        id: 'byz2-13',
        age: '封建时代',
        time: '7:30',
        villagerHint: '27 农',
        villagers: { food: 15, wood: 8, gold: 4, stone: 0 },
        actions: [
          {
            text: '建造铁匠铺，队列研发钢制箭头与铁质内甲',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'byz2-14',
        age: '封建时代',
        time: '8:00',
        villagerHint: '29 农',
        villagers: { food: 17, wood: 8, gold: 4, stone: 0 },
        actions: [
          {
            text: '召唤第 2 批雇佣长弓兵；拉 5 农外拓第 2 片浆果丛，拍磨坊并配哨站保护',
            refs: ['train_archer', 'build_mill', 'build_outpost'],
          },
        ],
      },
      {
        id: 'byz2-15',
        age: '封建时代',
        time: '9:30',
        villagerHint: '31 农',
        villagers: { food: 19, wood: 8, gold: 4, stone: 0 },
        actions: [
          {
            text: '外拓第 3 片浆果丛继续积攒橄榄油，并研发手推车',
            refs: ['build_mill', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'byz2-16',
        age: '封建时代',
        time: '第 16 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '稳守外围浆果并维持兵线拉扯，为 11 分钟节点转入升城堡蓄积资源',
            refs: ['train_villager', 'select_all_military_bld'],
          },
        ],
      },
      {
        id: 'byz2-17',
        age: '封建时代',
        time: '11:00',
        villagerHint: '38 农',
        villagers: { food: 23, wood: 3, gold: 12, stone: 0 },
        actions: [
          {
            text: '11 分钟起停止造兵全速冲城堡时代，仅留 2 至 3 农伐木，其余全部配给食物与黄金',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'byz2-18',
        age: '升城堡',
        time: '第 18 步',
        villagerHint: '41 农',
        villagers: { food: 23, wood: 3, gold: 15, stone: 0 },
        actions: [
          {
            text: '拉 8 至 12 农速拍金角湾塔升城堡并补马厩，持续采木准备修道院；进城后暴甲胄骑兵配雇佣长弓兵并抢圣物，趁蓄水池高速研发科技打出强势进攻节点',
            refs: ['build_landmark', 'build_stable', 'build_monastery'],
          },
        ],
      },
      {
        id: 'byz2-19',
        age: '城堡时代',
        time: '第 19 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '步入城堡时代后持续出甲胄骑兵与长弓兵扩大战果，利用修道院回收圣物巩固中后期经济优势',
            refs: ['train_knight', 'train_archer', 'attack_move'],
          },
        ],
      },
    ],
  },

  // ================= 日本 (Japanese) — 2 套 =================
  {
    id: 'japanese-yeDbJIwrrgHzUdJJb7gi',
    civId: 'japanese',
    title: '日本经典速城 · 骑马武士抢圣物（2026）',
    styleTag: '经典速城',
    difficulty: '简单',
    sourceUrl: 'https://aoe4guides.com/builds/yeDbJIwrrgHzUdJJb7gi',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '开局拍农舍研发稻草袋吃浆果提速，单农慢拍仓库商店白嫖农田，金矿起箭孔强化哨站稳守，6 分半 8 农秒拍浮动大门直冲城堡，依靠依代加持暴骑马武士配弓足轻抢圣物。',
    steps: [
      {
        id: 'jpn1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '5 农吃羊，1 农贴浆果丛建造农舍并立即研发稻草袋',
            refs: ['build_house', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'jpn1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结接下来 3 名新农民去采金（金矿旁补锻造厂）',
            refs: ['select_tc', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'jpn1-3',
        age: '黑暗时代',
        time: '1:02',
        villagerHint: '9 农',
        villagers: { food: 6, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '稻草袋科技完工后，将吃羊农民全部拉去采浆果丛',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'jpn1-4',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指羊群继续补食农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jpn1-5',
        age: '升封建',
        time: '2:20',
        villagerHint: '12 农',
        villagers: { food: 9, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '拉 1 名吃羊农民拍下仓库商店慢升封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'jpn1-6',
        age: '升封建',
        time: '2:34',
        villagerHint: '14 农',
        villagers: { food: 6, wood: 3, gold: 4, stone: 0 },
        actions: [
          {
            text: '调配 3 名农民去伐木，为保护金矿的哨站备木',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'jpn1-7',
        age: '升封建',
        time: '3:55',
        villagerHint: '17 农',
        villagers: { food: 9, wood: 3, gold: 4, stone: 0 },
        actions: [
          {
            text: '在金矿旁建造哨站，并依次升级箭孔与强化哨站',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'jpn1-8',
        age: '升封建',
        time: '第 8 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '持续补充采食农民，并再补 1 农去采金（凑够 5 金农）',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jpn1-9',
        age: '封建时代',
        time: '5:41',
        villagerHint: '23 农',
        villagers: { food: 18, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '到达封建时代，保持 18 食 5 金全速攒够资源冲城堡',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'jpn1-10',
        age: '升城堡',
        time: '6:34',
        villagerHint: '25 农',
        villagers: { food: 12, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '拉 8 名采食农民速拍浮动大门升级城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'jpn1-11',
        age: '升城堡',
        time: '6:40',
        villagerHint: '28 农',
        villagers: { food: 7, wood: 5, gold: 8, stone: 0 },
        actions: [
          {
            text: '调 5 至 8 农伐木并补金至 8 农：若遭步弓等木兵一波则拍兵营，若对手出骑士或无压力则拍马厩',
            refs: ['build_stable', 'build_barracks'],
          },
        ],
      },
      {
        id: 'jpn1-12',
        age: '城堡时代',
        time: '7:40',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '落地起马厩不停暴骑马武士并派神主抢圣物，主力组合为骑马武士搭配弓足轻',
            refs: ['build_stable', 'train_knight', 'train_archer'],
          },
        ],
      },
    ],
  },
  {
    id: 'japanese-NPCkQiccctNmVObzl7M9',
    civId: 'japanese',
    title: '日本精细速城（Valdemar 2026 版）',
    styleTag: '精细速城',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/NPCkQiccctNmVObzl7M9',
    author: 'Skol',
    season: 'Season 13',
    summary:
      '拆解至秒级的日本速城流程：开局农舍稻草袋配锻造厂采金，单农拍仓库商店、金矿起箭孔哨站、提前编队 8 农秒拍浮动大门，7 分 45 秒落地即放依代进马厩暴骑马武士抢圣物。',
    steps: [
      {
        id: 'jpn2-1',
        age: '黑暗时代',
        time: '0:05',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '5 农吃羊，1 农贴浆果丛建造农舍',
            refs: ['build_house', 'train_villager'],
          },
        ],
      },
      {
        id: 'jpn2-2',
        age: '黑暗时代',
        time: '0:05',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点先指羊群补 1 名农民吃羊',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jpn2-3',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指金矿，连续补 3 名农民采金',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jpn2-4',
        age: '黑暗时代',
        time: '0:25',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '在金矿旁建造锻造厂', refs: ['build_mining_camp'] },
        ],
      },
      {
        id: 'jpn2-5',
        age: '黑暗时代',
        time: '0:30',
        villagerHint: '8 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '在农舍研发稻草袋科技', refs: ['select_all_eco_bld'] },
        ],
      },
      {
        id: 'jpn2-6',
        age: '黑暗时代',
        time: '1:02',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '稻草袋完成后，立刻将吃羊农民全部拉去采浆果丛',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'jpn2-7',
        age: '黑暗时代',
        time: '1:03',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指回羊群持续补食农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jpn2-8',
        age: '升封建',
        time: '2:25',
        villagerHint: '13 农',
        villagers: { food: 10, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '拉 1 名吃羊农民建造仓库商店升封建，同时 TC 集结点指向金矿',
            refs: ['build_landmark', 'select_tc'],
          },
        ],
      },
      {
        id: 'jpn2-9',
        age: '升封建',
        time: '2:35',
        villagerHint: '13 农',
        villagers: { food: 9, wood: 0, gold: 3, stone: 0 },
        actions: [
          { text: '拉 3 名吃羊农民去伐木', refs: ['train_villager'] },
          { text: '再拉 1 名吃羊农民去采金', refs: ['train_villager'] },
        ],
      },
      {
        id: 'jpn2-10',
        age: '升封建',
        time: '2:45',
        villagerHint: '14 农',
        villagers: { food: 6, wood: 3, gold: 4, stone: 0 },
        actions: [
          {
            text: '核对当前配农：6 食、3 木、4 金、1 农建地标，保持 TC 不断补农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jpn2-11',
        age: '升封建',
        time: '3:55',
        villagerHint: '17 农',
        villagers: { food: 9, wood: 3, gold: 4, stone: 0 },
        actions: [
          {
            text: '木材攒够 100 后，在金矿旁建造哨站防骚扰',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'jpn2-12',
        age: '升封建',
        time: '4:05',
        villagerHint: '17 农',
        villagers: { food: 12, wood: 0, gold: 3, stone: 0 },
        actions: [
          { text: '继续攒够 50 木材后停止伐木', refs: ['train_villager'] },
          { text: '将 3 名伐木农全部拉回羊群吃羊', refs: ['idle_villager'] },
          { text: '抽 1 名农民顺手补建 1 座农舍', refs: ['build_house'] },
        ],
      },
      {
        id: 'jpn2-13',
        age: '升封建',
        time: '4:55',
        villagerHint: '20 农',
        villagers: { food: 15, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '提前框选 8 名吃羊农民编队，准备进封建攒够资源后秒拍升城地标',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'jpn2-14',
        age: '封建时代',
        time: '5:41',
        villagerHint: '23 农',
        villagers: { food: 18, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '升入封建后立刻给金矿哨站升级箭孔',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'jpn2-15',
        age: '升城堡',
        time: '6:30',
        villagerHint: '25 农',
        villagers: { food: 20, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '调用编队的 8 名吃羊农民建造浮动大门升城堡，TC 集结点保持指向羊群',
            refs: ['build_landmark', 'select_tc'],
          },
        ],
      },
      {
        id: 'jpn2-16',
        age: '升城堡',
        time: '6:31',
        villagerHint: '25 农',
        villagers: { food: 12, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '另调 8 名食物农转去伐木，为城堡落地拍军事建筑备足木材',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'jpn2-17',
        age: '升城堡',
        time: '7:15',
        villagerHint: '24 农',
        villagers: { food: 6, wood: 8, gold: 5, stone: 0 },
        actions: [
          {
            text: '人口到达 28/30 时，及时补建 1 座农舍防卡人口',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'jpn2-18',
        age: '升城堡',
        time: '7:44',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '攒够 150 木材立刻拍下马厩', refs: ['build_stable'] },
        ],
      },
      {
        id: 'jpn2-19',
        age: '城堡时代',
        time: '7:45',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '将第 1 个依代放入马厩加速爆骑（第 2 个放城镇中心，第 3 个放农舍）',
            refs: ['select_all_military_bld', 'select_tc'],
          },
        ],
      },
      {
        id: 'jpn2-20',
        age: '城堡时代',
        time: '08:30',
        villagerHint: '31 农',
        villagers: { food: 17, wood: 9, gold: 5, stone: 0 },
        actions: [
          {
            text: '从食物调派 5 名农民去采金，支撑骑马武士与科技消耗',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'jpn2-21',
        age: '城堡时代',
        time: '8:35',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          { text: '马厩不停产骑马武士', refs: ['train_knight'] },
          { text: '石料足够时在城镇中心升级大名庄园', refs: ['select_tc'] },
          { text: '派出神主全力抢夺场上圣物', refs: ['select_all_landmarks'] },
          {
            text: '按兵种配比补建 3 座靶场与 1 座兵营',
            refs: ['build_archery_range', 'build_barracks'],
          },
          { text: '在锻造厂优先研发铁质内甲', refs: ['select_all_tech_bld'] },
          {
            text: '建造神道神社用于存放回收的圣物',
            refs: ['build_monastery'],
          },
          {
            text: '若偏运营，在农舍研发竹细工、仓库商店研发双刃宽斧',
            refs: ['select_all_eco_bld'],
          },
          {
            text: '锻造厂补齐踏鞴炼铁、钢制箭头与专业矿镐',
            refs: ['select_all_tech_bld'],
          },
        ],
      },
    ],
  },

  // ================= 阿尤布 (Ayyubids) — 2 套 =================
  {
    id: 'ayyubids-8MtH2BAnxcC4isz3GqK3',
    civId: 'ayyubids',
    title: '阿尤布工业偏殿速城节奏（2026）',
    styleTag: '工业速城',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/8MtH2BAnxcC4isz3GqK3',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '智慧宫封建走文化偏殿·后勤（回教苦行僧）控图抢点，6 分 12 秒转经济偏殿·工业秒拿赠木直冲城堡，8 分半落地多马厩多靶场加清真寺，依靠满攻防骆驼长矛骑兵与弓箭手打出强节奏压制。',
    steps: [
      {
        id: 'ayy1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 6 农去采浆果丛，其中 2 农先拍磨坊',
            refs: ['build_mill', 'train_villager'],
          },
        ],
      },
      {
        id: 'ayy1-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '新农民拍房屋把磨坊与城镇中心连入黄金时代网格，完工后去吃羊',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'ayy1-3',
        age: '黑暗时代',
        time: '0:40',
        villagerHint: '8 农',
        villagers: { food: 7, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '连续补 4 名新农民采金：第 1 农拍采矿场，第 2 农贴近金矿拍智慧宫',
            refs: ['build_mining_camp', 'build_landmark'],
          },
        ],
      },
      {
        id: 'ayy1-4',
        age: '黑暗时代',
        time: '2:00',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 0, gold: 4, stone: 0 },
        actions: [
          { text: '补 1 名新农民去吃羊', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'ayy1-5',
        age: '升封建',
        time: '2:15',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '智慧宫点击升级封建：选择文化偏殿·后勤（回教苦行僧偏殿）',
            refs: ['build_landmark', 'select_all_landmarks'],
          },
        ],
      },
      {
        id: 'ayy1-6',
        age: '升封建',
        time: '2:20',
        villagerHint: '13 农',
        villagers: { food: 4, wood: 5, gold: 4, stone: 0 },
        actions: [
          {
            text: '拉 4 名食农加 1 名 TC 新农砍树林，采够 150 木后直接转采 50 石料（不用拍采矿场）',
            refs: ['train_villager'],
          },
          { text: '城镇中心集结点保持指向食物', refs: ['select_tc'] },
        ],
      },
      {
        id: 'ayy1-7',
        age: '升封建',
        time: '3:00',
        villagerHint: '5 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 1 名采金农在金矿旁建造哨站，攒够 50 石后立即强化哨站',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'ayy1-8',
        age: '升封建',
        time: '3:20',
        villagerHint: '15 农',
        villagers: { food: 6, wood: 0, gold: 4, stone: 5 },
        actions: [{ text: '补建 1 座房屋防卡人口', refs: ['build_house'] }],
      },
      {
        id: 'ayy1-9',
        age: '升封建',
        time: '3:50',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '5 名采石农采满 50 石后全部转去采食物',
            refs: ['idle_villager'],
          },
        ],
      },
      {
        id: 'ayy1-10',
        age: '封建时代',
        time: '4:15',
        villagerHint: '18 农',
        villagers: { food: 13, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '按配农调整至 13 食 5 金，TC 持续集结采食直至升城堡',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'ayy1-11',
        age: '升城堡',
        time: '6:12',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '全员交回资源，智慧宫点击升级城堡：选择经济偏殿·工业',
            refs: ['build_landmark', 'select_all_landmarks'],
          },
        ],
      },
      {
        id: 'ayy1-12',
        age: '升城堡',
        time: '6:25',
        villagerHint: '26 农',
        villagers: { food: 8, wood: 8, gold: 10, stone: 0 },
        actions: [
          {
            text: '按配农重新分配至 8 食 8 木 10 金，TC 集结新农民采金直至 12 金农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'ayy1-13',
        age: '升城堡',
        time: '7:30',
        villagerHint: '29 农',
        villagers: { food: 11, wood: 8, gold: 10, stone: 0 },
        actions: [
          {
            text: '研发手推车科技提升采集与搬运效率',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'ayy1-14',
        age: '城堡时代',
        time: '8:25',
        villagerHint: '30 农',
        villagers: { food: 12, wood: 8, gold: 10, stone: 0 },
        actions: [
          {
            text: '利用工业偏殿赠木速拍 2 至 3 座马厩、3 座靶场（暴弓箭手）与清真寺',
            refs: ['build_stable', 'build_archery_range', 'build_monastery'],
          },
          { text: '有余钱时及时补研发园艺学', refs: ['select_all_eco_bld'] },
        ],
      },
      {
        id: 'ayy1-15',
        age: '城堡时代',
        time: '10:00',
        villagerHint: '33 农',
        villagers: { food: 15, wood: 8, gold: 10, stone: 0 },
        actions: [
          {
            text: '建造铁匠铺，依次研发铁质内甲、楔形铆钉、钢制箭头、平衡箭矢，随后补苏丹马穆鲁克',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
        ],
      },
    ],
  },
  {
    id: 'ayyubids-zhLqmRvLHXcdL4pegLmW',
    civId: 'ayyubids',
    title: '阿尤布标准速城指南（沙漠劫掠者转成长）',
    styleTag: '标准速城',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/zhLqmRvLHXcdL4pegLmW',
    author: 'Valdemar1902',
    season: 'Season 7',
    summary:
      '阿尤布最通用的标准速城流程（高分段对阵德里与英格兰时建议变阵）：封建走军事偏殿·增援用免费沙漠劫掠者骚扰控场，城堡走经济偏殿·成长获赠大量农民，落地抢圣物转骆驼长矛骑兵+弓箭手+曼贾尼克推进。',
    steps: [
      {
        id: 'ayy2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 6 农去采浆果丛，其中 2 农先拍磨坊',
            refs: ['build_mill', 'train_villager'],
          },
        ],
      },
      {
        id: 'ayy2-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '新农民拍房屋连接磨坊与城镇中心，完工后继续采浆果丛',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'ayy2-3',
        age: '黑暗时代',
        time: '0:40',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '连续补 4 名新农民采金：第 1 农拍采矿场，第 2 农贴近金矿拍智慧宫',
            refs: ['build_mining_camp', 'build_landmark'],
          },
        ],
      },
      {
        id: 'ayy2-4',
        age: '黑暗时代',
        time: '2:00',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          { text: '补 1 名新农民去吃羊', refs: ['select_tc', 'train_villager'] },
        ],
      },
      {
        id: 'ayy2-5',
        age: '升封建',
        time: '2:15',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '智慧宫升级封建选择军事偏殿·增援，利用免费沙漠劫掠者骚扰或反制骑兵并拖出速城时间',
            refs: ['build_landmark', 'select_all_landmarks'],
          },
        ],
      },
      {
        id: 'ayy2-6',
        age: '升封建',
        time: '2:20',
        villagerHint: '13 农',
        villagers: { food: 4, wood: 5, gold: 4, stone: 0 },
        actions: [
          {
            text: '拉 4 名食农加 1 名 TC 新农砍树林，采满 150 木后直接转采 50 石料（无需采矿场）',
            refs: ['train_villager'],
          },
          { text: '城镇中心集结点保持指向食物', refs: ['select_tc'] },
        ],
      },
      {
        id: 'ayy2-7',
        age: '升封建',
        time: '3:00',
        villagerHint: '5 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 1 名采金农在金矿旁建造哨站，凑够 50 石后立即强化升级',
            refs: ['build_outpost'],
          },
        ],
      },
      {
        id: 'ayy2-8',
        age: '升封建',
        time: '3:20',
        villagerHint: '15 农',
        villagers: { food: 6, wood: 0, gold: 4, stone: 5 },
        actions: [{ text: '补建 1 座房屋防卡人口', refs: ['build_house'] }],
      },
      {
        id: 'ayy2-9',
        age: '升封建',
        time: '3:50',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '5 名采石农采满 50 石后全员转采食物',
            refs: ['idle_villager'],
          },
        ],
      },
      {
        id: 'ayy2-10',
        age: '封建时代',
        time: '4:15',
        villagerHint: '18 农',
        villagers: { food: 13, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '按配农调整至 13 食 5 金，TC 持续集结采食直至升城堡',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'ayy2-11',
        age: '升城堡',
        time: '6:20',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '农民交回资源，智慧宫点击升级城堡：选择经济偏殿·成长',
            refs: ['build_landmark', 'select_all_landmarks'],
          },
        ],
      },
      {
        id: 'ayy2-12',
        age: '升城堡',
        time: '6:25',
        villagerHint: '25 农',
        villagers: { food: 8, wood: 12, gold: 5, stone: 0 },
        actions: [
          {
            text: '按配农调整至 8 食 12 木 5 金，TC 集结新农民采金直至 12 金农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'ayy2-13',
        age: '升城堡',
        time: '7:30',
        villagerHint: '28 农',
        villagers: { food: 8, wood: 12, gold: 8, stone: 0 },
        actions: [
          { text: '研发双刃宽斧与手推车', refs: ['select_all_eco_bld'] },
        ],
      },
      {
        id: 'ayy2-14',
        age: '升城堡',
        time: '8:00',
        villagerHint: '29 农',
        villagers: { food: 8, wood: 12, gold: 9, stone: 0 },
        actions: [
          {
            text: '落地前提前拍下第 1 座马厩与房屋',
            refs: ['build_stable', 'build_house'],
          },
        ],
      },
      {
        id: 'ayy2-15',
        age: '城堡时代',
        time: '8:25',
        villagerHint: '31 农',
        villagers: { food: 8, wood: 12, gold: 11, stone: 0 },
        actions: [
          {
            text: '经济偏殿·成长赠送的免费农民全部拉去采食物',
            refs: ['idle_villager'],
          },
          {
            text: '建造清真寺并训练 3 名回教苦行僧，尽可能多抢圣物',
            refs: ['build_monastery'],
          },
          { text: '有余钱时补研发园艺学', refs: ['select_all_eco_bld'] },
        ],
      },
      {
        id: 'ayy2-16',
        age: '城堡时代',
        time: '9:30',
        villagerHint: '41 农',
        villagers: { food: 17, wood: 12, gold: 12, stone: 0 },
        actions: [
          {
            text: '补建第 2 座马厩提高骆驼长矛骑兵产量',
            refs: ['build_stable', 'train_knight'],
          },
        ],
      },
      {
        id: 'ayy2-17',
        age: '城堡时代',
        time: '10:00',
        villagerHint: '43 农',
        villagers: { food: 17, wood: 14, gold: 12, stone: 0 },
        actions: [
          {
            text: '拍下铁匠铺，依次研发铁质内甲、楔形铆钉、钢制箭头、平衡箭矢，再补苏丹马穆鲁克',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'ayy2-18',
        age: '城堡时代',
        time: '11:00',
        villagerHint: '45 农',
        villagers: { food: 17, wood: 16, gold: 12, stone: 0 },
        actions: [
          {
            text: '补齐 3 座靶场，保证 15 名伐木农支撑三靶场不停产弓箭手（每座靶场配 5 木农）',
            refs: ['build_archery_range', 'train_archer'],
          },
        ],
      },
      {
        id: 'ayy2-19',
        age: '城堡时代',
        time: '第 19 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '进阶运营要点：资源溢出时持续追加军事建筑，保持弓箭手与骆驼长矛骑兵不断线，推进时造 2 至 4 台曼贾尼克投石机切燃烧弹逼迫对手出城决战',
            refs: [
              'select_all_military_bld',
              'build_siege_workshop',
              'attack_move',
            ],
          },
          {
            text: '攻防科技（平衡箭矢与楔形铆钉）极为关键，满攻防弓箭手作战持久力极强，可省去前期昂贵弩手，必要时补第 2 座铁匠铺，骆驼长矛骑兵配弓箭手组合强度极高',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
          {
            text: '经济科技同样要抽空补齐，但优先级排在铁匠铺攻防与回教苦行僧之后',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
    ],
  },

  // ================= 圣女贞德 (Jeanne d'Arc) — 2 套 =================
  {
    id: 'jeanne_darc-ss0UMX3M9DRmkcPLRvk5',
    civId: 'jeanne_darc',
    title: '圣女贞德猎鹿双马厩快攻（2026）',
    styleTag: '双马厩快攻',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/ss0UMX3M9DRmkcPLRvk5',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '开局速探基地近鹿群拍磨坊升生存技术与手推车，贞德带 3 农拍骑兵学校升封建，4 分 37 秒出皇家骑士配专业矿镐，5 分半起双马厩持续施压并按需补靶场与哨站。',
    steps: [
      {
        id: 'jda1-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 6 农先吃羊，斥候绕家优先寻找第 1 群鹿（基地附近必有两群，其中一群紧挨 TC 视野边缘）',
            refs: ['select_scout', 'train_villager'],
          },
        ],
      },
      {
        id: 'jda1-2',
        age: '黑暗时代',
        time: '0:35',
        villagerHint: '7 农',
        villagers: { food: 2, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '找到鹿群后立刻拉 5 农采够 50 木材并补建 1 座房屋',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'jda1-3',
        age: '黑暗时代',
        time: '0:50',
        villagerHint: '8 农',
        villagers: { food: 3, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '在鹿群旁建造磨坊，立即依次研发生存技术与手推车',
            refs: ['build_mill', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'jda1-4',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '10 农',
        villagers: { food: 6, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '磨坊完工后，从吃羊农民中拉 4 农转去采金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'jda1-5',
        age: '黑暗时代',
        time: '第 5 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点保持指向食物直至凑够资源升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jda1-6',
        age: '升封建',
        time: '3:13',
        villagerHint: '15 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '用圣女贞德带 3 名吃羊农民拍骑兵学校升级封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'jda1-7',
        age: '升封建',
        time: '3:13',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 2, gold: 4, stone: 0 },
        actions: [
          {
            text: '将其余吃羊农民全部拉去伐木',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'jda1-8',
        age: '升封建',
        time: '3:20',
        villagerHint: '16 农',
        villagers: { food: 5, wood: 3, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指树林伐木，一直补满 8 木农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jda1-9',
        age: '封建时代',
        time: '4:37',
        villagerHint: '15 农',
        villagers: { food: 5, wood: 6, gold: 4, stone: 0 },
        actions: [
          {
            text: '升入封建后立刻队列研发专业矿镐，骑兵学校第一时间训练皇家骑士',
            refs: ['select_all_eco_bld', 'train_knight'],
          },
        ],
      },
      {
        id: 'jda1-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '伐木满 8 农后集结点转指金矿补至 8 金农，随后再指回食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jda1-11',
        age: '封建时代',
        time: '5:36',
        villagerHint: '21 农',
        villagers: { food: 8, wood: 8, gold: 5, stone: 0 },
        actions: [
          {
            text: '建造第 2 座马厩，开启双马厩皇家骑士持续压制',
            refs: ['build_stable', 'train_knight'],
          },
        ],
      },
      {
        id: 'jda1-12',
        age: '封建时代',
        time: '6:30',
        villagerHint: '25 农',
        villagers: { food: 9, wood: 8, gold: 8, stone: 0 },
        actions: [
          {
            text: '补建靶场出弓箭手反长矛，视对手骚扰情况在金矿与鹿群旁补哨站',
            refs: ['build_archery_range', 'build_outpost'],
          },
        ],
      },
    ],
  },
  {
    id: 'jeanne_darc-wT9Oo9t8OGNbkqcgtzru',
    civId: 'jeanne_darc',
    title: '圣女贞德简易封建重压',
    styleTag: '新手推荐',
    difficulty: '简单',
    sourceUrl: 'https://aoe4guides.com/builds/wT9Oo9t8OGNbkqcgtzru',
    author: 'Valdemar1902',
    season: 'Season 6',
    summary:
      '结构清晰的贞德重封建打法，前期贞德独建建筑采金并速拍骑兵学校，进封建转“战士之路”打双野猪刷经验，配合皇家骑士与弓箭手交战，力争升到 3 级解锁“神圣怒火”一波打穿。',
    steps: [
      {
        id: 'jda2-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '所有普通农民吃食物，圣女贞德建造房屋与采矿场后采金吃经验',
            refs: ['build_house', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'jda2-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结新农民采食物，一直补到 8 食农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jda2-3',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '10 农',
        villagers: { food: 8, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '集结 2 名新农民去采金，随后集结点重新指回食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jda2-4',
        age: '升封建',
        time: '2:13',
        villagerHint: '12 农',
        villagers: { food: 9, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '金矿剩余 3900/4000 时全员交回食物与黄金，拉圣女贞德加 1 农建造骑兵学校升封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'jda2-5',
        age: '升封建',
        time: '2:20',
        villagerHint: '13 农',
        villagers: { food: 7, wood: 2, gold: 2, stone: 0 },
        actions: [
          {
            text: '按配农调整至 7 食 2 木 2 金，TC 集结树林伐木直至 5 木农，随后再集结回食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'jda2-6',
        age: '升封建',
        time: '3:30',
        villagerHint: '16 农',
        villagers: { food: 7, wood: 5, gold: 2, stone: 0 },
        actions: [
          { text: '抽 1 名采金农补建 1 座房屋', refs: ['build_house'] },
        ],
      },
      {
        id: 'jda2-7',
        age: '封建时代',
        time: '4:14',
        villagerHint: '17 农',
        villagers: { food: 9, wood: 5, gold: 3, stone: 0 },
        actions: [
          {
            text: '按配农调整至 9 食 5 木 3 金；骑兵学校出 1 名皇家骑士；贞德拍靶场后升级“战士之路”；TC 集结食物',
            refs: ['train_knight', 'build_archery_range', 'select_tc'],
          },
        ],
      },
      {
        id: 'jda2-8',
        age: '封建时代',
        time: '4:40',
        villagerHint: '20 农',
        villagers: { food: 12, wood: 5, gold: 3, stone: 0 },
        actions: [
          {
            text: '持续训练皇家骑士与弓箭手压制直至打穿对手，站稳后再补经济科技',
            refs: ['train_knight', 'train_archer', 'select_all_military_bld'],
          },
        ],
      },
      {
        id: 'jda2-9',
        age: '封建时代',
        time: '5:00',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '战士贞德带骑士先后清掉两头野猪快速吃经验，随后主动找敌军交战刷级',
            refs: ['attack_move'],
          },
        ],
      },
      {
        id: 'jda2-10',
        age: '封建时代',
        time: '5:45',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '补建房屋与伐木场，持续暴兵不断线',
            refs: ['build_house', 'build_lumber_camp', 'select_all_military_bld'],
          },
          {
            text: '实战要点：封建节奏一波前尽量让贞德升至 3 级解锁“神圣怒火”，此时配合激励光环与范围爆发可强吃敌方大股部队',
            refs: ['attack_move'],
          },
        ],
      },
    ],
  },

  // ================= 龙骑士团 (Order of the Dragon) — 2 套 =================
  {
    id: 'order_of_dragon-61TWGO1PYlqrceMopatQ',
    civId: 'order_of_dragon',
    title: '龙骑士团亚琛速双 TC（2026）',
    styleTag: '双TC运营',
    difficulty: '简单',
    sourceUrl: 'https://aoe4guides.com/builds/61TWGO1PYlqrceMopatQ',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '极速双 TC 经济开局：仅用 2 名镀金农民拍亚琛教堂升封建，中途拉 4 农采石、半程撤 1 建筑农转伐木，4 分 30 秒进封建瞬间 8 农以上秒拍第二城镇中心，随后稳守转速城。',
    steps: [
      {
        id: 'dra1-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '5 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 5 名镀金农民全部吃羊，TC 保持持续补农',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'dra1-2',
        age: '黑暗时代',
        time: '0:23',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结接下来 2 名镀金农民去采金',
            refs: ['select_tc', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'dra1-3',
        age: '黑暗时代',
        time: '1:09',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改回羊群，持续补食农直至点击升封建',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'dra1-4',
        age: '升封建',
        time: '2:06',
        villagerHint: '8 农',
        villagers: { food: 8, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 2 名镀金农民建造亚琛教堂升级封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'dra1-5',
        age: '升封建',
        time: '2:12',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 2, gold: 0, stone: 4 },
        actions: [
          {
            text: '调配 4 农采石、4 农采食物，TC 集结点指树林伐木直至拍下第二城镇中心',
            refs: ['build_mining_camp', 'select_tc'],
          },
        ],
      },
      {
        id: 'dra1-6',
        age: '升封建',
        time: '3:08',
        villagerHint: '13 农',
        villagers: { food: 4, wood: 4, gold: 0, stone: 4 },
        actions: [
          {
            text: '亚琛教堂建造进度过半时，抽 1 名建造农转去伐木加速攒木',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'dra1-7',
        age: '封建时代',
        time: '4:30',
        villagerHint: '15 农',
        villagers: { food: 4, wood: 7, gold: 0, stone: 4 },
        actions: [
          {
            text: '进封建第一时间拉 8 名以上镀金农民速拍第二城镇中心',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'dra1-8',
        age: '封建时代',
        time: '第 8 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '双 TC 落成后围绕亚琛光环铺开经济，按对手压制强度决定先补防守兵力与哨站还是直接双 TC 转速城',
            refs: ['select_tc', 'train_villager', 'build_outpost'],
          },
        ],
      },
    ],
  },
  {
    id: 'order_of_dragon-Osr0kBDqupiejJsGQcFy',
    civId: 'order_of_dragon',
    title: '龙骑士团亚琛雷格尼茨速城（2026）',
    styleTag: '经典速城',
    difficulty: '简单',
    sourceUrl: 'https://aoe4guides.com/builds/Osr0kBDqupiejJsGQcFy',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '黑暗吃鹿研发生存技术提速，3 农贴树林拍亚琛教堂升封建，落地起马厩出镀金骑手控图侦察，6 分 55 秒 6 农拍雷格尼茨大教堂直冲城堡，进城暴教士抢圣物配镀金骑士与镀金弓手重城推进。',
    steps: [
      {
        id: 'dra2-1',
        age: '黑暗时代',
        time: '00:00',
        villagerHint: '5 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 5 名镀金农民全部吃羊，TC 持续补农',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'dra2-2',
        age: '黑暗时代',
        time: '0:23',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结接下来 2 名镀金农民去采金',
            refs: ['select_tc', 'build_mining_camp'],
          },
        ],
      },
      {
        id: 'dra2-3',
        age: '黑暗时代',
        time: '第 3 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '斥候探出鹿群后，拉 4 至 5 名镀金农民拍磨坊吃鹿并研发生存技术',
            refs: ['select_scout', 'build_mill', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'dra2-4',
        age: '黑暗时代',
        time: '1:09',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指回羊群，一直补到 8 农采食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'dra2-5',
        age: '黑暗时代',
        time: '2:20',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 1, gold: 2, stone: 0 },
        actions: [
          {
            text: '食农满 8 人后，新出镀金农民转去伐木为前期建筑备木',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'dra2-6',
        age: '升封建',
        time: '2:55',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 2, gold: 2, stone: 0 },
        actions: [
          {
            text: '拉 3 名镀金农民贴树林建造亚琛教堂升级封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'dra2-7',
        age: '升封建',
        time: '4:15',
        villagerHint: '12 农',
        villagers: { food: 4, wood: 6, gold: 2, stone: 0 },
        actions: [
          {
            text: '木农调配至 6 人后，TC 集结点重新指回食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'dra2-8',
        age: '封建时代',
        time: '4:25',
        villagerHint: '16 农',
        villagers: { food: 8, wood: 6, gold: 2, stone: 0 },
        actions: [
          {
            text: '进入封建立刻建造马厩并训练 1 名镀金骑手控图侦察',
            refs: ['build_stable', 'train_horseman'],
          },
        ],
      },
      {
        id: 'dra2-9',
        age: '封建时代',
        time: '第 9 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '视对手压力补哨站或防御兵种；若无压力则按 2:1 比例分配食物与黄金全速冲城堡',
            refs: ['build_outpost', 'train_villager'],
          },
        ],
      },
      {
        id: 'dra2-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '保持镀金骑手侦察对手节奏，稳步攒够 1200 食 600 金准备点击升城',
            refs: ['train_villager', 'attack_move'],
          },
        ],
      },
      {
        id: 'dra2-11',
        age: '升城堡',
        time: '6:55',
        villagerHint: '22 农',
        villagers: { food: 14, wood: 0, gold: 8, stone: 0 },
        actions: [
          {
            text: '拉 6 名采食农民建造雷格尼茨大教堂升级城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'dra2-12',
        age: '升城堡',
        time: '第 12 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '升城途中转配木材，准备落地后追加靶场与马厩扩大产能',
            refs: ['build_archery_range', 'build_stable'],
          },
        ],
      },
      {
        id: 'dra2-13',
        age: '城堡时代',
        time: '第 13 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '进入城堡后连续训练教士抢圣物与随军治疗，主产镀金骑士搭配镀金弓手打重城堡节奏，同时围绕亚琛教堂铺开农田并掌控外围金矿',
            refs: ['train_knight', 'train_archer', 'build_farm'],
          },
        ],
      },
    ],
  },
];
