import type { BuildOrder } from '../../types';

export const SLICE_1_BUILD_ORDERS: BuildOrder[] = [
  // ================= 维京人 (Vikings) — 3 套 =================
  {
    id: 'vik-9UNixlhUDJXE1Dzm6ZJt',
    civId: 'vikings',
    title: 'Beastyqt 单 TC 步兵快攻',
    styleTag: '时机快攻',
    difficulty: '进阶',
    sourceUrl: 'https://aoe4guides.com/builds/9UNixlhUDJXE1Dzm6ZJt',
    author: 'Krayt',
    season: 'Season 14',
    summary:
      '源自 Beastyqt 维京攻略的单 TC 步兵压制流程：黑暗邦迪抢节奏、吃鹿推传奇任务，封建靠环形堡垒与女巫圣林持续爆步兵压迫。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '第 1 步',
        villagerHint: '2 农',
        villagers: { food: 0, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '在 TC 旁建造长屋，持续保持补农；2 农伐木，新农民集结点指向食物',
            refs: ['build_longhouse', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagerHint: '2 农',
        villagers: { food: 0, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '训练 2 名邦迪去骚扰对手金矿，务必保住两人血量（对阵英格兰与兰开斯特效果较弱）',
            refs: ['longhouse_bondi', 'attack_move'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '第 3 步',
        villagerHint: '8 农',
        villagers: { food: 6, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '第 2 名邦迪入队后，派 6 农去吃鹿群并拍磨坊，累计采满 2500 狩猎或岸鱼食物完成经济传奇',
            refs: ['build_mill', 'longhouse_bondi'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '黑暗时代',
        time: '第 4 步',
        villagerHint: '13 农',
        villagers: { food: 8, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '攒够 50 木拍采矿场，随后将伐木农全部转去采金，配农达到 8 食 5 金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '黑暗时代',
        time: '第 5 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '持续骚扰并拆毁对手 2 座经济或科技建筑，解锁科技减价传奇加成',
            refs: ['attack_move'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '升封建',
        time: '第 6 步',
        villagerHint: '7 农',
        villagers: { food: 2, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '拍环形堡垒升封建，保留 2 食 5 金，其余空闲农民转去伐木',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '封建时代',
        time: '第 7 步',
        villagerHint: '11 农',
        villagers: { food: 0, wood: 6, gold: 5, stone: 0 },
        actions: [
          {
            text: '配农凑到 6 木 5 金，集结点指回食物；修完地标的农民回鹿群，研究生存技术并在触及人口上限前补长屋',
            refs: ['build_longhouse', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '封建时代',
        time: '第 8 步',
        villagerHint: '11 农',
        villagers: { food: 0, wood: 6, gold: 5, stone: 0 },
        actions: [
          {
            text: '先出维京亲卫开局，随后转亲卫配狂战士；遇骑兵补邦迪，将环形堡垒与长屋同编方便产邦迪',
            refs: ['longhouse_bondi', 'select_all_military_bld'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '封建时代',
        time: '第 9 步',
        villagerHint: '11 农',
        villagers: { food: 0, wood: 6, gold: 5, stone: 0 },
        actions: [
          {
            text: '训练 3 名女巫在圣物处建立 3 座圣林以免费持续产狂战士，设好集结点并派兵护航',
            refs: ['select_all_military_bld'],
          },
        ],
      },
      {
        id: 'step-10',
        age: '封建时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '残血步兵及时拉撤，利用就地取食在敌方食物点回血，累计回复 1000 血量解锁比约恩传奇',
            refs: ['attack_move'],
          },
        ],
      },
      {
        id: 'step-11',
        age: '封建时代',
        time: '第 11 步',
        villagerHint: '21 农',
        villagers: { food: 10, wood: 6, gold: 5, stone: 0 },
        actions: [
          {
            text: '达到 10 食 6 木后改集结黄金；游戏时间约 7:00 先升长屋牧场与织布机附件，再补铁匠铺附件',
            refs: ['viking_attachment'],
          },
        ],
      },
      {
        id: 'step-12',
        age: '封建时代',
        time: '第 12 步',
        villagerHint: '29 农',
        villagers: { food: 16, wood: 6, gold: 7, stone: 0 },
        actions: [
          {
            text: '目标配农 16 食 6 木 7 金，控住新鹿群并补 1 座兵营；余钱研究手推车与经济科技',
            refs: ['build_barracks', 'select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'step-13',
        age: '封建时代',
        time: '第 13 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '若走封建一波：封死对手食物来源并持续爆兵，补翻边皮鞋移速科技与狂战之怒升级',
            refs: ['select_all_military_bld', 'select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'step-14',
        age: '升城堡',
        time: '第 14 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '若转升城堡：暂停产兵并多调农民采金，步兵流城堡地标首选黄金神殿',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-15',
        age: '城堡时代',
        time: '第 15 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '升城后注意保护或迁移圣林，优先点出最多 6 座长屋农庄附件，再铺常规农田',
            refs: ['viking_attachment', 'build_farm'],
          },
        ],
      },
    ],
  },
  {
    id: 'vik-iwsk3L0UqUcRrOt4pKML',
    civId: 'vikings',
    title: 'Valdemar 城堡双 TC 运营流',
    styleTag: '双TC运营',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/iwsk3L0UqUcRrOt4pKML',
    author: 'Valdemar1902',
    season: 'Season 14',
    summary:
      '维京 2 邦迪开局骚扰转双 TC，拍维京王厅升封建并在鹿群速落二本，10 分钟拍瓦尔德马城堡转入强势中盘。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '5 农吃羊，1 农开局立刻建造长屋',
            refs: ['build_longhouse'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '0:22',
        villagerHint: '7 农',
        villagers: { food: 6, wood: 1, gold: 0, stone: 0 },
        actions: [
          {
            text: '新出 2 名农民集结去伐木',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '第 3 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '长屋队列产 2 名邦迪，前去骚扰对手金矿、石矿或偷拉鹿群',
            refs: ['longhouse_bondi', 'attack_move'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '黑暗时代',
        time: '1:06',
        villagerHint: '9 农',
        villagers: { food: 6, wood: 2, gold: 1, stone: 0 },
        actions: [
          {
            text: '新出 2 农集结采金并准备拍采矿场；木材够建采矿场后把 2 名伐木农一并拉去采金',
            refs: ['build_mining_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '黑暗时代',
        time: '1:30',
        villagerHint: '10 农',
        villagers: { food: 6, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '立刻放下采矿场，4 农稳定采金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '黑暗时代',
        time: '1:50',
        villagerHint: '11 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指回食物，持续补农直至攒够升封建资源',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '黑暗时代',
        time: '第 7 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '采满 200 黄金后立刻将采金农全部转去采石',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '升封建',
        time: '2:30',
        villagerHint: '10 农',
        villagers: { food: 1, wood: 5, gold: 0, stone: 4 },
        actions: [
          {
            text: '拉 2~3 名农民建造维京王厅升级封建时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '升封建',
        time: '第 9 步',
        villagerHint: '11 农',
        villagers: { food: 0, wood: 7, gold: 0, stone: 4 },
        actions: [
          {
            text: '在石矿拍采矿场并大力攒木，新农民全部集结伐木',
            refs: ['build_mining_camp', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'step-10',
        age: '升封建',
        time: '4:30',
        villagerHint: '16 农',
        villagers: { food: 0, wood: 3, gold: 0, stone: 4 },
        actions: [
          {
            text: '提前拉 9 名伐木农动身前往鹿群点，准备落封建瞬间合建第二城镇中心',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'step-11',
        age: '封建时代',
        time: '第 11 步',
        villagerHint: '21 农',
        villagers: { food: 4, wood: 8, gold: 0, stone: 0 },
        actions: [
          {
            text: '第一时间拍下第二城镇中心并迅速完工',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'step-12',
        age: '封建时代',
        time: '5:25',
        villagerHint: '21 农',
        villagers: { food: 2, wood: 10, gold: 0, stone: 0 },
        actions: [
          {
            text: '资源一够立刻补建长屋，防止双 TC 爆农卡人口上限',
            refs: ['build_longhouse'],
          },
        ],
      },
      {
        id: 'step-13',
        age: '升城堡',
        time: '第 13 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开始持续产兵稳住防线，力争在 10 分钟左右拍瓦尔德马城堡进入城堡时代',
            refs: ['select_all_military_bld', 'build_landmark'],
          },
        ],
      },
    ],
  },
  {
    id: 'vik-iXnT8zQbpj6dikgWhspr',
    civId: 'vikings',
    title: 'Beasty 环形堡垒压制流',
    styleTag: '封建快攻',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/iXnT8zQbpj6dikgWhspr',
    author: 'daltor',
    season: 'Season 14',
    summary:
      '带精确时间轴的 Beasty 维京压制流程：黑暗双邦迪抢传奇与鹿群，3:00 贴鹿拍环形堡垒，4:30 出 3 女巫铺圣林配合长屋附件持续施压。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 3, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '紧贴 TC 建造第一座长屋',
            refs: ['build_longhouse'],
          },
          {
            text: '集结点指食物直至攒够 150 食，准备出 2 名邦迪',
            refs: ['select_tc', 'longhouse_bondi'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '0:30',
        villagerHint: '7 农',
        villagers: { food: 5, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '长屋队列训练 2 名邦迪',
            refs: ['longhouse_bondi'],
          },
          {
            text: '若对手同样黑暗进攻，继续补长矛兵护住鹿群',
            refs: ['train_spearman'],
          },
          {
            text: '无论对局如何，尽量用长矛拆敌方建筑推进拉芬传奇进度',
            refs: ['attack_move'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '1:00',
        villagerHint: '9 农',
        villagers: { food: 7, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点保持指羊群',
            refs: ['select_tc'],
          },
          {
            text: '调 6 名农民前往鹿群采集，推进约弗尔经济传奇',
            refs: ['build_mill'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '黑暗时代',
        time: '1:45',
        villagerHint: '10 农',
        villagers: { food: 8, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '攒够 50 木后，将 2 名伐木农转去金矿并拍采矿场',
            refs: ['build_mining_camp'],
          },
          {
            text: 'TC 集结黄金直至 5 农采金',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '升封建',
        time: '3:00',
        villagerHint: '14 农',
        villagers: { food: 2, wood: 3, gold: 5, stone: 0 },
        actions: [
          {
            text: '拉 4 名吃鹿农贴鹿群建造环形堡垒升封建（不用食农修会导致食物过多溢出）',
            refs: ['build_landmark'],
          },
          {
            text: '鹿群仅留 2 名农民持续采食',
            refs: ['idle_villager'],
          },
          {
            text: 'TC 集结点改指木材',
            refs: ['select_tc'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '升封建',
        time: '4:00',
        villagerHint: '13 农',
        villagers: { food: 2, wood: 6, gold: 5, stone: 0 },
        actions: [
          {
            text: '研究生存技术提升打鹿采集速度',
            refs: ['select_all_eco_bld'],
          },
          {
            text: 'TC 集结改指食物（若鹿群不安全则改为吃羊）',
            refs: ['select_tc'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '封建时代',
        time: '4:30',
        villagerHint: '18 农',
        villagers: { food: 7, wood: 6, gold: 5, stone: 0 },
        actions: [
          {
            text: '环形堡垒完工，按对手兵种组合持续出兵',
            refs: ['select_all_landmarks', 'select_all_military_bld'],
          },
          {
            text: '训练 3 名女巫在圣林树旁建立免费狂战士产线（每座约 69 资源/分钟）',
            refs: ['select_all_military_bld'],
          },
          {
            text: '补建长屋扩充农民人口上限',
            refs: ['build_longhouse'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '封建时代',
        time: '5:30',
        villagerHint: '21 农',
        villagers: { food: 10, wood: 6, gold: 5, stone: 0 },
        actions: [
          {
            text: '再补一座长屋保障人口与自动招农节奏',
            refs: ['build_longhouse'],
          },
          {
            text: '此时应有 6~7 名部队持续骚扰敌方食物点，顺便完成比约恩传奇',
            refs: ['attack_move'],
          },
          {
            text: 'TC 集结点改指黄金',
            refs: ['select_tc'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '封建时代',
        time: '6:30',
        villagerHint: '23 农',
        villagers: { food: 10, wood: 6, gold: 7, stone: 0 },
        actions: [
          {
            text: '第一时间在长屋升牧场与织布机附件拿护甲，随后补铁匠铺附件升级攻防',
            refs: ['viking_attachment'],
          },
        ],
      },
      {
        id: 'step-10',
        age: '封建时代',
        time: '7:00',
        villagerHint: '25 农',
        villagers: { food: 12, wood: 6, gold: 7, stone: 0 },
        actions: [
          {
            text: '在鹿群旁建造哨站保护采集与视野',
            refs: ['build_outpost'],
          },
          {
            text: '此时部队规模应达到约 15 人保持压制',
            refs: ['attack_move'],
          },
        ],
      },
      {
        id: 'step-11',
        age: '封建时代',
        time: '8:30',
        villagerHint: '28 农',
        villagers: { food: 15, wood: 6, gold: 7, stone: 0 },
        actions: [
          {
            text: '补齐手推车与专业矿镐两项核心经济科技',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'step-12',
        age: '升城堡',
        time: '10:00',
        villagerHint: '30 农',
        villagers: { food: 17, wood: 6, gold: 7, stone: 0 },
        actions: [
          {
            text: '准备升城堡时调满 10 农采金，并暂时停产部队快速攒资源',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-13',
        age: '城堡时代',
        time: '第 13 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉农拍下城堡地标完成升级，随后补长屋附件与兵营延续强势压制',
            refs: ['build_landmark', 'viking_attachment'],
          },
        ],
      },
    ],
  },

  // ================= 苏格兰 (Scots) — 3 套 =================
  {
    id: 'sco-wSxw5DnqUmpt4xH0MZta',
    civId: 'scots',
    title: 'Beasty 高地牛 + 命运之石骑射压制',
    styleTag: '封建压制',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/wSxw5DnqUmpt4xH0MZta',
    author: 'daltor',
    season: 'Season 14',
    summary:
      '苏格兰经典 Beasty 流程：黑暗用箭楼屋补高地牛滚食物，命运之石贴建马厩靶场白嫖返金，配合双鱼塘与征召大厅打出强力骑弓压制。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 3, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '初始高地牛拉去浆果丛，2 农伐木，1 农在浆果外侧建造箭楼屋防黑暗快攻',
            refs: ['build_tower_house', 'scots_cattle'],
          },
          {
            text: 'TC 集结点指向食物并保持补农',
            refs: ['select_tc', 'train_villager'],
          },
          {
            text: '把羊群赶至树林一侧，便于后续苏格兰教士造鱼塘同时吃食木光环',
            refs: ['select_scout'],
          },
          {
            text: '若遇黑暗快攻，从箭楼屋出高地猎兵并可直接集结进驻箭楼屋防守',
            refs: ['seek_shelter'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '0:45',
        villagerHint: '9 农',
        villagers: { food: 6, wood: 0, gold: 2, stone: 0 },
        actions: [
          {
            text: '采满 50 木后将伐木农调去金矿并建造采矿场',
            refs: ['build_mining_camp'],
          },
          {
            text: '建完箭楼屋的农民也一并转去采金',
            refs: ['idle_villager'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '维持 3 农采金不断买牛（每头高地牛约产 30 食/分钟，相当于 0.75 名农民）',
            refs: ['scots_cattle'],
          },
          {
            text: '箭楼屋落成立刻排产高地牛直至 6 头（视浆果丛数量灵活增减）',
            refs: ['scots_cattle'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '黑暗时代',
        time: '2:00',
        villagerHint: '14 农',
        villagers: { food: 11, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '节点检查：此时应已有 3 头高地牛在浆果持续产粮',
            refs: ['scots_cattle', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '黑暗时代',
        time: '3:00',
        villagerHint: '19 农',
        villagers: { food: 16, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '节点检查：此时应已有 5 头高地牛，准备拉农升封建',
            refs: ['scots_cattle', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '升封建',
        time: '3:30',
        villagerHint: '23 农',
        villagers: { food: 6, wood: 10, gold: 3, stone: 0 },
        actions: [
          {
            text: '拉 4 农在开阔地建造命运之石，周边留足空地以便后续贴建建筑触发黄金返还',
            refs: ['build_landmark'],
          },
          {
            text: '全部食农转去伐木，高地牛产粮已足够支撑 TC 不断出农',
            refs: ['build_lumber_camp'],
          },
          {
            text: 'TC 集结点保持指向食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '升封建',
        time: '4:30',
        villagerHint: '25 农',
        villagers: { food: 8, wood: 10, gold: 3, stone: 0 },
        actions: [
          {
            text: '派 1 农去另一片浆果丛拍箭楼屋扩人口兼拿视野，继续补高地牛至 9 头',
            refs: ['build_tower_house', 'scots_cattle'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '封建时代',
        time: '5:00',
        villagerHint: '28 农',
        villagers: { food: 15, wood: 9, gold: 3, stone: 0 },
        actions: [
          {
            text: '进入封建立刻队列训练 1 名苏格兰教士，并拉 1 名伐木农在命运之石影响圈内拍马厩',
            refs: ['build_stable', 'scots_fishpond'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '封建时代',
        time: '5:30',
        villagerHint: '30 农',
        villagers: { food: 16, wood: 8, gold: 4, stone: 0 },
        actions: [
          {
            text: '紧贴马厩建造靶场吃命运之石返金',
            refs: ['build_archery_range'],
          },
          {
            text: '苏格兰教士在羊群与树林之间拍鱼塘，预留后续铺农田空间',
            refs: ['scots_fishpond'],
          },
          {
            text: '马厩立刻排产骑手',
            refs: ['train_horseman'],
          },
          {
            text: '续产第 2 名苏格兰教士',
            refs: ['scots_fishpond'],
          },
        ],
      },
      {
        id: 'step-10',
        age: '封建时代',
        time: '6:00',
        villagerHint: '33 农',
        villagers: { food: 19, wood: 10, gold: 4, stone: 0 },
        actions: [
          {
            text: '食物满 10 农（另加 9 头高地牛）后，TC 集结改指伐木',
            refs: ['select_tc'],
          },
          {
            text: '保持骑手与弓箭手双线不停产兵',
            refs: ['train_horseman', 'train_archer'],
          },
          {
            text: '研究双刃宽斧提升伐木效率',
            refs: ['select_all_eco_bld'],
          },
        ],
      },
      {
        id: 'step-11',
        age: '封建时代',
        time: '6:30',
        villagerHint: '34 农',
        villagers: { food: 18, wood: 11, gold: 4, stone: 0 },
        actions: [
          {
            text: '在浆果丛旁建造磨坊',
            refs: ['build_mill'],
          },
          {
            text: '贴着命运之石建造房屋拿黄金返还',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'step-12',
        age: '封建时代',
        time: '7:00',
        villagerHint: '36 农',
        villagers: { food: 19, wood: 13, gold: 4, stone: 0 },
        actions: [
          {
            text: '在磨坊研究园艺学',
            refs: ['select_all_eco_bld'],
          },
          {
            text: '增补第 2 座马厩与第 2 座靶场拉满产能',
            refs: ['build_stable', 'build_archery_range'],
          },
        ],
      },
      {
        id: 'step-13',
        age: '封建时代',
        time: '7:30',
        villagerHint: '37 农',
        villagers: { food: 19, wood: 14, gold: 4, stone: 0 },
        actions: [
          {
            text: '用第 2 名苏格兰教士在金矿旁建造鱼塘，同时吃采金加速与被动产金',
            refs: ['scots_fishpond'],
          },
        ],
      },
      {
        id: 'step-14',
        age: '封建时代',
        time: '8:00',
        villagerHint: '39 农',
        villagers: { food: 20, wood: 14, gold: 5, stone: 0 },
        actions: [
          {
            text: '补研究手推车与林业科技',
            refs: ['select_all_eco_bld'],
          },
          {
            text: '节点检查：此时应已攒出约 5 骑手与 7 弓箭手',
            refs: ['select_all_military_bld'],
          },
        ],
      },
      {
        id: 'step-15',
        age: '封建时代',
        time: '9:00',
        villagerHint: '42 农',
        villagers: { food: 20, wood: 17, gold: 4, stone: 0 },
        actions: [
          {
            text: '拍铁匠铺；此时应凑齐约 9 骑手与 12 弓箭手，可以主动多线劫掠',
            refs: ['build_blacksmith', 'attack_move'],
          },
          {
            text: '贴近马厩与靶场建造征召大厅蓄能爆兵',
            refs: ['scots_mustering'],
          },
          {
            text: '在铁匠铺优先点出精钢箭头（远程 1 攻）',
            refs: ['select_all_tech_bld'],
          },
        ],
      },
    ],
  },
  {
    id: 'sco-yL9jKN3ctmvmz1yLDSCK',
    civId: 'scots',
    title: 'BeastyQT 苏格兰高地牛转斯诺登山门',
    styleTag: '稳健运营',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/yL9jKN3ctmvmz1yLDSCK',
    author: 'Jitterbug',
    season: 'Season 14',
    summary:
      'BeastyQT 苏格兰精简速查版：箭楼屋补满 6 头高地牛后拍命运之石，封建骑手配高地弓手加双鱼塘运营，城堡走斯诺登山门享低地科技减价。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 3, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '5 农吃羊，初始高地牛派往浆果丛放牧',
            refs: ['scots_cattle'],
          },
          {
            text: '1 农在浆果丛后侧建造箭楼屋',
            refs: ['build_tower_house'],
          },
          {
            text: 'TC 集结点指向食物并持续补农',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '第 2 步',
        villagerHint: '7 农',
        villagers: { food: 4, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '立刻将高地牛拉到空置浆果丛产粮',
            refs: ['scots_cattle'],
          },
          {
            text: '攒够 50 木拍采矿场后，将伐木农全部转去采金',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '第 3 步',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '箭楼屋完工后将建造农派去采金',
            refs: ['idle_villager'],
          },
          {
            text: '持续从箭楼屋生产高地牛直至 6 头',
            refs: ['scots_cattle'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '升封建',
        time: '第 4 步',
        villagerHint: '15 农',
        villagers: { food: 12, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '拉 4 名食农动工建造命运之石升封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '升封建',
        time: '3:21',
        villagerHint: '16 农',
        villagers: { food: 0, wood: 9, gold: 3, stone: 0 },
        actions: [
          {
            text: '建造伐木场并将 TC 集结点改为伐木',
            refs: ['build_lumber_camp', 'select_tc'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '升封建',
        time: '第 6 步',
        villagerHint: '14 农',
        villagers: { food: 1, wood: 10, gold: 3, stone: 0 },
        actions: [
          {
            text: '伐木农达到 10 人后将 TC 集结点指回食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '升封建',
        time: '第 7 步',
        villagerHint: '20 农',
        villagers: { food: 3, wood: 10, gold: 3, stone: 0 },
        actions: [
          {
            text: '在下一片浆果丛拍箭楼屋，或先补常规房屋扩人口',
            refs: ['build_tower_house', 'build_house'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '升封建',
        time: '第 8 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '等待命运之石落成进入封建时代，期间持续补农不断档',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '封建时代',
        time: '第 9 步',
        villagerHint: '19 农',
        villagers: { food: 6, wood: 10, gold: 3, stone: 0 },
        actions: [
          {
            text: '修完封建地标的农民返回采食',
            refs: ['idle_villager'],
          },
          {
            text: '立刻出苏格兰教士建造鱼塘，确保光环同时覆盖食物与木材',
            refs: ['scots_fishpond'],
          },
        ],
      },
      {
        id: 'step-10',
        age: '封建时代',
        time: '第 10 步',
        villagerHint: '20 农',
        villagers: { food: 7, wood: 8, gold: 3, stone: 0 },
        actions: [
          {
            text: '拍马厩与靶场，双线训练骑手配高地弓手',
            refs: ['build_stable', 'build_archery_range', 'train_horseman'],
          },
        ],
      },
      {
        id: 'step-11',
        age: '封建时代',
        time: '第 11 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '保持骑手与高地弓手持续产兵，控图防骚扰',
            refs: ['train_horseman', 'train_archer'],
          },
        ],
      },
      {
        id: 'step-12',
        age: '封建时代',
        time: '第 12 步',
        villagerHint: '23 农',
        villagers: { food: 10, wood: 10, gold: 3, stone: 0 },
        actions: [
          {
            text: '食木各满 10 农后集结改指伐木，同时补建铁匠铺升攻防',
            refs: ['build_blacksmith', 'select_tc'],
          },
        ],
      },
      {
        id: 'step-13',
        age: '封建时代',
        time: '第 13 步',
        villagerHint: '25 农',
        villagers: { food: 10, wood: 12, gold: 3, stone: 0 },
        actions: [
          {
            text: '再补 1 名苏格兰教士在金矿旁建造鱼塘',
            refs: ['scots_fishpond'],
          },
          {
            text: '陆续增补更多马厩与靶场扩大爆兵产能',
            refs: ['build_stable', 'build_archery_range'],
          },
        ],
      },
      {
        id: 'step-14',
        age: '封建时代',
        time: '第 14 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '维持产兵并攒齐升城食金，准备拍城堡地标',
            refs: ['select_all_military_bld'],
          },
        ],
      },
      {
        id: 'step-15',
        age: '升城堡',
        time: '第 15 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '建造斯诺登山门升级城堡时代，享受更便宜的低地兵种升级科技',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-16',
        age: '城堡时代',
        time: '第 16 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '抵达城堡时代后利用斯诺登山门折扣迅速补齐核心科技与精锐兵种',
            refs: ['select_all_tech_bld'],
          },
        ],
      },
    ],
  },
  {
    id: 'sco-UKoPjtsbOrfRwydUySsG',
    civId: 'scots',
    title: '黑暗极限高地牛 · 5:48 速双 TC',
    styleTag: '极限双TC',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/UKoPjtsbOrfRwydUySsG',
    author: 'Mango',
    season: 'Season 14',
    summary:
      '黑暗时代直接用高地牛吃满安全浆果丛，升封建途中 7 农爆采石料，5:48 极速落成第二城镇中心建立巨大经济领先。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局立刻派 1 农在浆果丛建造箭楼屋，建完迅速回去吃羊',
            refs: ['build_tower_house'],
          },
          {
            text: '初始高地牛拉往浆果丛开始放牧产粮',
            refs: ['scots_cattle'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '8 农',
        villagers: { food: 5, wood: 2, gold: 0, stone: 0 },
        actions: [
          {
            text: '新出 2 农砍主基地旁零散树凑 25 木，随后转回吃羊',
            refs: ['train_villager'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '0:40',
        villagerHint: '8 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '新出 3 农集结金矿并建造采矿场',
            refs: ['build_mining_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '黑暗时代',
        time: '1:13',
        villagerHint: '9 农',
        villagers: { food: 8, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: '箭楼屋排产 5 头高地牛全部派往浆果丛',
            refs: ['scots_cattle'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '黑暗时代',
        time: '1:40',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '新出 3 农先砍零散树，木够后拍伐木场正式伐木',
            refs: ['build_lumber_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '升封建',
        time: '3:34',
        villagerHint: '17 农',
        villagers: { food: 0, wood: 6, gold: 0, stone: 7 },
        actions: [
          {
            text: '拉 4 名食农建造命运之石升级封建时代',
            refs: ['build_landmark'],
          },
          {
            text: '另外 4 名食农转去石矿并建造采矿场',
            refs: ['build_mining_camp'],
          },
          {
            text: '原有 3 名采金农一并转去采石，凑齐 7 农速攒二本石料',
            refs: ['idle_villager'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '封建时代',
        time: '5:26',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '命运之石完工进入封建时代',
            refs: ['select_all_landmarks'],
          },
          {
            text: '第一时间拉农动工拍下第二城镇中心',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '封建时代',
        time: '5:48',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '多名农民合建，5:48 极速落成第二城镇中心',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '封建时代',
        time: '第 9 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '双 TC 持续不断补农，并视局势补建教士鱼塘与防守军事建筑兑现经济领先',
            refs: ['select_tc', 'train_villager', 'scots_fishpond'],
          },
        ],
      },
    ],
  },

  // ================= 朱子遗训 (Zhu Xi's Legacy) — 3 套 =================
  {
    id: 'zxl-axY2p0OCUpKZgZelOlux',
    civId: 'zhu_xi',
    title: 'Valdemar 6:15 极速城堡少林流 (2026)',
    styleTag: '极速城堡',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/axY2p0OCUpKZgZelOlux',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      'Valdemar 极速跳城打法：开局磨坊加村庄省木提速，1 农拍冥想花园、5:15 拍少林寺，6:15 极速到城出武僧与重骑横扫全图圣物与圣地。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '5 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 5 农直接在浆果丛旁合建磨坊并采食（朝廷命官及时监督磨坊）',
            refs: ['build_mill', 'zhuxi_supervise'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '在磨坊与城镇中心之间拍 1 座村庄解决人口并护矿',
            refs: ['build_village'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '0:40',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指食物直至 8 农采食',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '9 农',
        villagers: { food: 8, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指黄金直至 4 农采金',
            refs: ['build_mining_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '升封建',
        time: '2:30',
        villagerHint: '12 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '从食物拉 1 农在多资源聚集点拍冥想花园升封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '升封建',
        time: '2:40',
        villagerHint: '12 农',
        villagers: { food: 8, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指回食物并不断补农，直至攒够升城堡资源',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '升城堡',
        time: '5:15',
        villagerHint: '21 农',
        villagers: { food: 17, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '拉 4 名采金农建造少林寺极速升级城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '升城堡',
        time: '5:20',
        villagerHint: '21 农',
        villagers: { food: 12, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '调 5 名食农去伐木，为城堡军事建筑备木',
            refs: ['build_lumber_camp'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '城堡时代',
        time: '6:15',
        villagerHint: '23 农',
        villagers: { food: 14, wood: 5, gold: 4, stone: 0 },
        actions: [
          {
            text: '少林寺出 1~3 名少林武僧；拍马厩出枪骑兵控图，若遇封建猛压则改拍兵营防守',
            refs: ['build_stable', 'build_barracks', 'train_knight'],
          },
        ],
      },
      {
        id: 'step-10',
        age: '城堡时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '持续爆兵收割全图圣物与圣地，凭借城堡质量优势强势进攻',
            refs: ['select_all_military_bld', 'attack_move'],
          },
        ],
      },
    ],
  },
  {
    id: 'zxl-uKhbeD49dz5DnwZYkcDD',
    civId: 'zhu_xi',
    title: 'Valdemar 宋朝 5:30 速双 TC (2026)',
    styleTag: '双TC运营',
    difficulty: '中等',
    sourceUrl: 'https://aoe4guides.com/builds/uKhbeD49dz5DnwZYkcDD',
    author: 'Valdemar1902',
    season: 'Season 12',
    summary:
      '2026 版朱子双地标宋朝双 TC：冥想花园加江南塔极速进宋朝，朝廷命官监督石矿，5:30 享宋朝折扣拍下第二城镇中心。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '5 农',
        villagers: { food: 5, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '开局 5 农直接在浆果丛旁合建磨坊并采食（朝廷命官监督磨坊）',
            refs: ['build_mill', 'zhuxi_supervise'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '0:20',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '在磨坊与城镇中心之间拍 1 座村庄',
            refs: ['build_village'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '0:40',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指食物直至 8 农采食',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '黑暗时代',
        time: '1:20',
        villagerHint: '9 农',
        villagers: { food: 8, wood: 0, gold: 1, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指黄金直至 4 农采金',
            refs: ['build_mining_camp', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '升封建',
        time: '2:30',
        villagerHint: '12 农',
        villagers: { food: 7, wood: 0, gold: 4, stone: 0 },
        actions: [
          {
            text: '从食物拉 1 农在多资源聚集点建造冥想花园升封建',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '升封建',
        time: '2:40',
        villagerHint: '13 农',
        villagers: { food: 7, wood: 1, gold: 4, stone: 0 },
        actions: [
          {
            text: 'TC 集结点改指木材',
            refs: ['select_tc', 'build_lumber_camp'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '升封建',
        time: '3:25',
        villagerHint: '15 农',
        villagers: { food: 7, wood: 3, gold: 0, stone: 4 },
        actions: [
          {
            text: '将全部 4 名采金农转去石矿并拍采矿场',
            refs: ['build_mining_camp'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '升封建',
        time: '4:00',
        villagerHint: '17 农',
        villagers: { food: 4, wood: 5, gold: 0, stone: 4 },
        actions: [
          {
            text: '拉 3 名食农建造江南塔，准备双地标进宋朝',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '升封建',
        time: '4:05',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '切换朝廷命官去监督石矿采矿场加速采石',
            refs: ['zhuxi_supervise'],
          },
        ],
      },
      {
        id: 'step-10',
        age: '封建时代',
        time: '4:25',
        villagerHint: '15 农',
        villagers: { food: 4, wood: 7, gold: 0, stone: 4 },
        actions: [
          {
            text: '冥想花园落成，建造农转去伐木',
            refs: ['idle_villager'],
          },
        ],
      },
      {
        id: 'step-11',
        age: '封建时代',
        time: '5:15',
        villagerHint: '20 农',
        villagers: { food: 7, wood: 9, gold: 0, stone: 4 },
        actions: [
          {
            text: '江南塔完工触发宋朝，建造农返回采食',
            refs: ['idle_villager'],
          },
        ],
      },
      {
        id: 'step-12',
        age: '封建时代',
        time: '5:30',
        villagerHint: '21 农',
        villagers: { food: 7, wood: 10, gold: 0, stone: 4 },
        actions: [
          {
            text: '趁宋朝建筑降价立刻拍下第二城镇中心，双 TC 爆农起飞',
            refs: ['build_tc', 'train_villager'],
          },
        ],
      },
    ],
  },
  {
    id: 'zxl-WZ08iydzsuERZYo15SlQ',
    civId: 'zhu_xi',
    title: 'Aussie Drongo 速城少林抢圣物转宋朝',
    styleTag: '速城圣物',
    difficulty: '简单',
    sourceUrl: 'https://aoe4guides.com/builds/WZ08iydzsuERZYo15SlQ',
    author: 'Sazed',
    season: 'Season 6',
    summary:
      '经典 Aussie Drongo 朱子速城圣物流：冥想花园优先覆盖食物与石矿，5:50 少林寺出武僧狂抢圣物圣地，8:00 补江南塔进宋朝再顺势开二本转粮仓农田。',
    steps: [
      {
        id: 'step-1',
        age: '黑暗时代',
        time: '0:00',
        villagerHint: '6 农',
        villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '1 农在浆果丛旁拍磨坊，建完后转吃羊',
            refs: ['build_mill'],
          },
          {
            text: '5 农先采浆果，羊群赶至磨坊旁后转吃羊',
            refs: ['select_scout'],
          },
          {
            text: '朝廷命官立刻监督磨坊提高食物掉率',
            refs: ['zhuxi_supervise'],
          },
        ],
      },
      {
        id: 'step-2',
        age: '黑暗时代',
        time: '~0:45',
        villagerHint: '7 农',
        villagers: { food: 7, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: 'TC 集结点指向羊群直至 7 农采食',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-3',
        age: '黑暗时代',
        time: '~1:40',
        villagerHint: '10 农',
        villagers: { food: 7, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: 'TC 集结黄金直至 3 农，第 1 名采金农顺手拍房屋与采矿场',
            refs: ['build_house', 'build_mining_camp'],
          },
          {
            text: '满 3 金农后立刻将 TC 集结点指回羊群',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-4',
        age: '黑暗时代',
        time: '~2:00',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '税额满 40 金时，立刻让朝廷命官收税交回黄金',
            refs: ['zhuxi_supervise'],
          },
        ],
      },
      {
        id: 'step-5',
        age: '升封建',
        time: '~2:25',
        villagerHint: '11 农',
        villagers: { food: 8, wood: 0, gold: 3, stone: 0 },
        actions: [
          {
            text: '拉 2 名食农在资源聚集点拍冥想花园（优先覆盖食物与石矿），修完直接集结去采金',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-6',
        age: '封建时代',
        time: '第 6 步',
        villagerHint: '15 农',
        villagers: { food: 10, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '进入封建后 TC 集结点全程保持指向食物',
            refs: ['select_tc', 'train_villager'],
          },
        ],
      },
      {
        id: 'step-7',
        age: '封建时代',
        time: '4:00~',
        villagerHint: '17 农',
        villagers: { food: 12, wood: 0, gold: 5, stone: 0 },
        actions: [
          {
            text: '拉 1 名采金农补建房屋防止卡人口',
            refs: ['build_house'],
          },
        ],
      },
      {
        id: 'step-8',
        age: '升城堡',
        time: '~5:15',
        villagerHint: '12 农',
        villagers: { food: 12, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 5 名采金农加 3 名食农合建少林寺极速升级城堡时代',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-9',
        age: '城堡时代',
        time: '~5:50',
        villagerHint: '17 农',
        villagers: { food: 12, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '修完少林寺的农民拆分为 3 人采食、5 人伐木',
            refs: ['build_lumber_camp'],
          },
          {
            text: '少林寺立刻排产少林武僧出动抢夺全图圣物',
            refs: ['select_all_landmarks'],
          },
        ],
      },
      {
        id: 'step-10',
        age: '城堡时代',
        time: '第 10 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '若对手出骑手骚扰，调部分食农转木补长矛兵护矿与护僧',
            refs: ['build_barracks', 'train_spearman'],
          },
        ],
      },
      {
        id: 'step-11',
        age: '城堡时代',
        time: '~6:50',
        villagerHint: '25 农',
        villagers: { food: 20, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '利用朝廷命官收税交金，专注攒资源准备补地标进宋朝',
            refs: ['zhuxi_supervise'],
          },
        ],
      },
      {
        id: 'step-12',
        age: '城堡时代',
        time: '~8:00',
        villagerHint: '27 农',
        villagers: { food: 22, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 9~10 名食农速拍江南塔正式进入宋朝',
            refs: ['build_landmark'],
          },
        ],
      },
      {
        id: 'step-13',
        age: '城堡时代',
        time: '第 13 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '再训练 1 名朝廷命官自动收税补充黄金',
            refs: ['zhuxi_io'],
          },
        ],
      },
      {
        id: 'step-14',
        age: '城堡时代',
        time: '~9:00',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '按侦察到的对手兵种拍兵营、靶场或马厩展开反制',
            refs: ['build_barracks', 'build_archery_range', 'build_stable'],
          },
        ],
      },
      {
        id: 'step-15',
        age: '城堡时代',
        time: '~9:30',
        villagerHint: '31 农',
        villagers: { food: 26, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '继续收齐剩余圣物并占领圣地，大幅拉高被动黄金收益',
            refs: ['attack_move'],
          },
        ],
      },
      {
        id: 'step-16',
        age: '城堡时代',
        time: '第 16 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '量产长矛兵与弩手搭配少林武僧组成强力中盘主力',
            refs: ['train_spearman', 'train_crossbow'],
          },
        ],
      },
      {
        id: 'step-17',
        age: '城堡时代',
        time: '~11:00',
        villagerHint: '33 农',
        villagers: { food: 28, wood: 5, gold: 0, stone: 0 },
        actions: [
          {
            text: '拉 1 名食农拍铁匠铺并开始升级核心攻防科技',
            refs: ['build_blacksmith', 'select_all_tech_bld'],
          },
        ],
      },
      {
        id: 'step-18',
        age: '城堡时代',
        time: '第 18 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '平衡食木配农，用冥想花园产出的石料拍下第二城镇中心',
            refs: ['build_tc'],
          },
        ],
      },
      {
        id: 'step-19',
        age: '城堡时代',
        time: '第 19 步',
        villagers: { food: 0, wood: 0, gold: 0, stone: 0 },
        actions: [
          {
            text: '继续增补兵营、靶场或马厩针对性压制对手主力',
            refs: ['build_barracks', 'build_archery_range', 'build_stable'],
          },
        ],
      },
      {
        id: 'step-20',
        age: '城堡时代',
        time: '~15:00',
        villagerHint: '53 农',
        villagers: { food: 28, wood: 25, gold: 0, stone: 0 },
        actions: [
          {
            text: '野外食物耗尽时平滑过渡至粮仓加环绕农田经济',
            refs: ['build_mill', 'build_farm'],
          },
        ],
      },
      {
        id: 'step-21',
        age: '城堡时代',
        time: '~18:00',
        villagerHint: '61 农',
        villagers: { food: 35, wood: 26, gold: 0, stone: 0 },
        actions: [
          {
            text: '按局势选择再拍第三城镇中心扩经济，或直接拍地标升帝王时代',
            refs: ['build_tc', 'build_landmark'],
          },
        ],
      },
    ],
  },
];
