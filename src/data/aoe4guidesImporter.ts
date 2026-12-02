import type {
  AgePhase,
  BuildAction,
  BuildLanguage,
  BuildOrder,
  BuildStep,
  CivId,
} from '../types';
import { translateTexts } from '../utils/aoe4guidesApi';
import { protectAoE4Glossary, restoreAoE4Glossary } from './aoe4Glossary';

const CIV_ALIAS_MAP: Record<string, CivId> = {
  vikings: 'vikings',
  vik: 'vikings',
  scots: 'scots',
  sco: 'scots',
  scotland: 'scots',
  "zhu xi's legacy": 'zhu_xi',
  zxl: 'zhu_xi',
  zhu_xi: 'zhu_xi',
  english: 'english',
  eng: 'english',
  french: 'french',
  fre: 'french',
  'holy roman empire': 'hre',
  hre: 'hre',
  mongols: 'mongols',
  mon: 'mongols',
  rus: 'rus',
  'delhi sultanate': 'delhi',
  del: 'delhi',
  chinese: 'chinese',
  chi: 'chinese',
  'abbasid dynasty': 'abbasid',
  abb: 'abbasid',
  ottomans: 'ottomans',
  ott: 'ottomans',
  malians: 'malians',
  mal: 'malians',
  byzantines: 'byzantines',
  byz: 'byzantines',
  japanese: 'japanese',
  jpn: 'japanese',
  jap: 'japanese',
  ayyubids: 'ayyubids',
  ayy: 'ayyubids',
  "jeanne d'arc": 'jeanne_darc',
  jda: 'jeanne_darc',
  'order of the dragon': 'order_of_dragon',
  dra: 'order_of_dragon',
  ootd: 'order_of_dragon',
  'house of lancaster': 'lancaster',
  hol: 'lancaster',
  hos: 'lancaster',
  lancaster: 'lancaster',
  'knights templar': 'templar',
  kte: 'templar',
  kt: 'templar',
  templar: 'templar',
  'golden horde': 'golden_horde',
  goh: 'golden_horde',
  gh: 'golden_horde',
  'macedonian dynasty': 'macedonian',
  mac: 'macedonian',
  'sengoku daimyo': 'sengoku',
  sen: 'sengoku',
  'tughlaq dynasty': 'tughlaq',
  tug: 'tughlaq',
  'jin dynasty': 'jin',
  jin: 'jin',
};

const FLAG_CODE_EN: Record<string, string> = {
  vik: 'Vikings',
  sco: 'Scots',
  zxl: "Zhu Xi's Legacy",
  eng: 'English',
  fre: 'French',
  hre: 'HRE',
  mon: 'Mongols',
  rus: 'Rus',
  del: 'Delhi Sultanate',
  chi: 'Chinese',
  abb: 'Abbasid Dynasty',
  ott: 'Ottomans',
  mal: 'Malians',
  byz: 'Byzantines',
  jap: 'Japanese',
  jpn: 'Japanese',
  ayy: 'Ayyubids',
  jda: "Jeanne d'Arc",
  dra: 'Order of the Dragon',
  hol: 'House of Lancaster',
  hos: 'House of Lancaster',
  kte: 'Knights Templar',
  goh: 'Golden Horde',
  mac: 'Macedonian Dynasty',
  sen: 'Sengoku Daimyo',
  tug: 'Tughlaq Dynasty',
  jin: 'Jin Dynasty',
};

const ICON_TOKEN_RULES: Array<{
  pattern: RegExp;
  en: string;
  zh: string;
  hotkeyRef?: string;
}> = [
  // Ages & general icons
  { pattern: /^age[-_ ]?1$/i, en: 'Dark Age', zh: '黑暗时代' },
  { pattern: /^age[-_ ]?2$/i, en: 'Feudal Age', zh: '封建时代' },
  { pattern: /^age[-_ ]?3$/i, en: 'Castle Age', zh: '城堡时代' },
  { pattern: /^age[-_ ]?4$/i, en: 'Imperial Age', zh: '帝王时代' },
  { pattern: /^goldenagetier1$/i, en: 'Golden Age Tier 1', zh: '黄金时代一阶' },
  { pattern: /^gaiatreeprototypetree$/i, en: 'wood', zh: '树林' },
  { pattern: /^resource[-_ ]food$/i, en: 'food', zh: '食物' },
  { pattern: /^resource[-_ ]wood$/i, en: 'wood', zh: '木材' },
  { pattern: /^resource[-_ ]gold$/i, en: 'gold', zh: '黄金' },
  { pattern: /^resource[-_ ]stone$/i, en: 'stone', zh: '石料' },
  { pattern: /^berrybush$/i, en: 'berries', zh: '浆果丛' },
  { pattern: /^sacred[-_ ]sites?$/i, en: 'Sacred Site', zh: '圣地' },
  { pattern: /^relics?$/i, en: 'Relic', zh: '圣物' },
  { pattern: /^rally$/i, en: 'rally', zh: '集结' },
  { pattern: /^sheep$/i, en: 'sheep', zh: '羊' },
  { pattern: /^deer$/i, en: 'deer', zh: '鹿群' },
  { pattern: /^boar$/i, en: 'boar', zh: '野猪' },
  { pattern: /^cattle$/i, en: 'cattle', zh: '牛' },
  { pattern: /^supervise$/i, en: 'Supervise', zh: '监督', hotkeyRef: 'zhuxi_supervise' },
  { pattern: /^repair$/i, en: 'build', zh: '建造' },

  // Worker & Economy buildings
  { pattern: /\bmounted[-_ ]villager\b/i, en: 'Mounted Villager', zh: '骑马农民', hotkeyRef: 'train_villager' },
  { pattern: /\bvillager(?:-[a-z]+)?\b/i, en: 'villager', zh: '农民', hotkeyRef: 'train_villager' },
  { pattern: /\blonghouse\b/i, en: 'Longhouse', zh: '长屋', hotkeyRef: 'build_longhouse' },
  { pattern: /\bsacred[-_ ]grove\b/i, en: 'Sacred Grove', zh: '圣林' },
  { pattern: /\bbee[-_ ]skeps\b/i, en: 'Bee Skeps', zh: '蜂箱' },
  { pattern: /\bpasture[-_ ]and[-_ ]loom\b/i, en: 'Pasture and Loom', zh: '牧场与织机' },
  { pattern: /\bbondi\b/i, en: 'Bondi', zh: '邦迪长矛', hotkeyRef: 'longhouse_bondi' },
  { pattern: /\bhirdman\b/i, en: 'Hirdman', zh: '维京亲卫' },
  { pattern: /\bjylland[-_ ]knight\b/i, en: 'Jylland Knight', zh: '日德兰骑士', hotkeyRef: 'train_knight' },
  { pattern: /\bberserker\b/i, en: 'Berserker', zh: '狂战士' },
  { pattern: /\bshield[-_ ]?maiden\b/i, en: 'Shieldmaiden', zh: '盾女' },
  { pattern: /\bvolur\b/i, en: 'Volur', zh: '维京女巫' },
  { pattern: /\btower[-_ ]house\b/i, en: 'Tower House', zh: '箭楼屋', hotkeyRef: 'build_tower_house' },
  { pattern: /\bhighland[-_ ]cattle\b/i, en: 'Highland Cattle', zh: '高地牛', hotkeyRef: 'scots_cattle' },
  { pattern: /\bfishpond\b/i, en: 'Fishpond', zh: '鱼塘', hotkeyRef: 'scots_fishpond' },
  { pattern: /\bmustering[-_ ]hall\b/i, en: 'Mustering Hall', zh: '征召大厅', hotkeyRef: 'scots_mustering' },
  { pattern: /\bkirkman\b/i, en: 'Kirkman', zh: '苏格兰教士', hotkeyRef: 'scots_fishpond' },
  { pattern: /\bhighland[-_ ]archer\b/i, en: 'Highland Archer', zh: '高地弓箭手' },
  { pattern: /\bgallowglass\b/i, en: 'Gallowglass', zh: '加洛格拉斯重步' },
  { pattern: /\bghillie\b/i, en: 'Ghillie', zh: '高地猎兵' },
  { pattern: /\bborder[-_ ]reiver\b/i, en: 'Border Reiver', zh: '边境劫掠骑' },
  { pattern: /\bmeditation[-_ ]gardens\b/i, en: 'Meditation Gardens', zh: '冥想花园', hotkeyRef: 'build_landmark' },
  { pattern: /\bjiangnan[-_ ]tower\b/i, en: 'Jiangnan Tower', zh: '江南塔', hotkeyRef: 'build_landmark' },
  { pattern: /\bmount[-_ ]lu[-_ ]academy\b/i, en: 'Mount Lu Academy', zh: '庐山书院', hotkeyRef: 'build_landmark' },
  { pattern: /\bshaolin[-_ ]monastery\b/i, en: 'Shaolin Monastery', zh: '少林寺', hotkeyRef: 'build_landmark' },
  { pattern: /\bshaolin[-_ ]monk\b/i, en: 'Shaolin Monk', zh: '少林武僧' },
  { pattern: /\bhouse[-_ ]of[-_ ]wisdom\b/i, en: 'House of Wisdom', zh: '智慧宫', hotkeyRef: 'build_landmark' },
  { pattern: /\btown[-_ ]center\b/i, en: 'Town Center', zh: '城镇中心', hotkeyRef: 'build_tc' },
  { pattern: /\bhouse\b/i, en: 'House', zh: '房屋', hotkeyRef: 'build_house' },
  { pattern: /\bmill\b/i, en: 'Mill', zh: '磨坊', hotkeyRef: 'build_mill' },
  { pattern: /\blumber[-_ ]camp\b/i, en: 'Lumber Camp', zh: '伐木场', hotkeyRef: 'build_lumber_camp' },
  { pattern: /\bmining[-_ ]camp\b/i, en: 'Mining Camp', zh: '采矿场', hotkeyRef: 'build_mining_camp' },
  { pattern: /\bfarmhouse\b/i, en: 'Farmhouse', zh: '农舍', hotkeyRef: 'build_house' },
  { pattern: /\bfarm\b/i, en: 'Farm', zh: '农田', hotkeyRef: 'build_farm' },
  { pattern: /\bbarracks\b/i, en: 'Barracks', zh: '兵营', hotkeyRef: 'build_barracks' },
  { pattern: /\barchery[-_ ]range\b/i, en: 'Archery Range', zh: '靶场', hotkeyRef: 'build_archery_range' },
  { pattern: /\bstable\b/i, en: 'Stable', zh: '马厩', hotkeyRef: 'build_stable' },
  { pattern: /\bblacksmith\b/i, en: 'Blacksmith', zh: '铁匠铺', hotkeyRef: 'build_blacksmith' },
  { pattern: /\bmarket\b/i, en: 'Market', zh: '市场', hotkeyRef: 'build_market' },
  { pattern: /\bwooden[-_ ]fortress\b/i, en: 'Wooden Fortress', zh: '木堡垒', hotkeyRef: 'build_outpost' },
  { pattern: /\bfortified[-_ ]outpost\b/i, en: 'Fortified Outpost', zh: '强化哨站', hotkeyRef: 'build_outpost' },
  { pattern: /\btoll[-_ ]outpost\b/i, en: 'Toll Outpost', zh: '收费哨站', hotkeyRef: 'build_outpost' },
  { pattern: /\boutpost\b/i, en: 'Outpost', zh: '哨站', hotkeyRef: 'build_outpost' },
  { pattern: /\bdock\b/i, en: 'Dock', zh: '码头', hotkeyRef: 'build_dock' },
  { pattern: /\bmonastery\b/i, en: 'Monastery', zh: '修道院', hotkeyRef: 'build_monastery' },
  { pattern: /\bmosque\b/i, en: 'Mosque', zh: '清真寺', hotkeyRef: 'build_monastery' },
  { pattern: /\bprayer[-_ ]tent\b/i, en: 'Prayer Tent', zh: '祈祷帐篷', hotkeyRef: 'build_monastery' },
  { pattern: /\bsiege[-_ ]workshop\b/i, en: 'Siege Workshop', zh: '攻城武器厂', hotkeyRef: 'build_siege_workshop' },
  { pattern: /\bkeep\b/i, en: 'Keep', zh: '城堡', hotkeyRef: 'build_keep' },
  { pattern: /\buniversity\b/i, en: 'University', zh: '大学', hotkeyRef: 'build_university' },
  { pattern: /\bimperial[-_ ]official\b/i, en: 'Imperial Official', zh: '朝廷命官', hotkeyRef: 'zhuxi_io' },
  { pattern: /\bzhuge[-_ ]nu\b/i, en: 'Zhuge Nu', zh: '诸葛弩', hotkeyRef: 'train_zhugenu' },
  { pattern: /\bspearman\b/i, en: 'Spearman', zh: '长矛兵', hotkeyRef: 'train_spearman' },
  { pattern: /\blongbowman\b/i, en: 'Longbowman', zh: '长弓兵', hotkeyRef: 'train_archer' },
  { pattern: /\byumi[-_ ]ashigaru\b/i, en: 'Yumi Ashigaru', zh: '和弓足轻', hotkeyRef: 'train_archer' },
  { pattern: /\barcher\b/i, en: 'Archer', zh: '弓箭手', hotkeyRef: 'train_archer' },
  { pattern: /\bhorse[-_ ]archer\b/i, en: 'Horse Archer', zh: '骑射手', hotkeyRef: 'train_archer' },
  { pattern: /\bhorseman\b/i, en: 'Horseman', zh: '骑手', hotkeyRef: 'train_horseman' },
  { pattern: /\broyal[-_ ]knight\b/i, en: 'Royal Knight', zh: '皇家骑士', hotkeyRef: 'train_knight' },
  { pattern: /\bknight\b/i, en: 'Knight', zh: '骑士', hotkeyRef: 'train_knight' },
  { pattern: /\bcrossbowman\b/i, en: 'Crossbowman', zh: '弩手', hotkeyRef: 'train_crossbow' },
  { pattern: /\bman[-_ ]at[-_ ]arms\b/i, en: 'Man-at-Arms', zh: '武士', hotkeyRef: 'train_maa' },
  { pattern: /\bovoo\b/i, en: 'Ovoo', zh: '敖包', hotkeyRef: 'build_ovoo' },
  { pattern: /\bger\b/i, en: 'Ger', zh: '蒙古包' },
  { pattern: /\bpit[-_ ]mine\b/i, en: 'Pit Mine', zh: '露天矿场', hotkeyRef: 'build_pit_mine' },
  { pattern: /\bcattle[-_ ]ranch\b/i, en: 'Cattle Ranch', zh: '牧牛场' },
  { pattern: /\bcistern\b/i, en: 'Cistern', zh: '蓄水池', hotkeyRef: 'build_cistern' },
  { pattern: /\bmercenary[-_ ]house\b/i, en: 'Mercenary House', zh: '雇佣兵营' },
  { pattern: /\bmanor\b/i, en: 'Manor', zh: '庄园', hotkeyRef: 'build_manor' },
  { pattern: /\bgranary\b/i, en: 'Granary', zh: '谷仓' },
  { pattern: /\bvillage\b/i, en: 'Village', zh: '村庄' },
  { pattern: /\bmilitary[-_ ]school\b/i, en: 'Military School', zh: '军事学院', hotkeyRef: 'build_military_school' },
  { pattern: /\bhunting[-_ ]cabin\b/i, en: 'Hunting Cabin', zh: '狩猎小屋', hotkeyRef: 'build_mill' },
  { pattern: /\bforge\b/i, en: 'Forge', zh: '锻造厂', hotkeyRef: 'build_mining_camp' },
  { pattern: /\bpalisade[-_ ]wall\b/i, en: 'Palisade Wall', zh: '木墙', hotkeyRef: 'build_palisade' },
  { pattern: /\bstone[-_ ]wall\b/i, en: 'Stone Wall', zh: '石墙', hotkeyRef: 'build_stone_wall' },
  { pattern: /\bscout\b/i, en: 'Scout', zh: '斥候', hotkeyRef: 'select_scout' },
  { pattern: /\btrader\b/i, en: 'Trader', zh: '商人' },
  { pattern: /\bfishing[-_ ]boat\b/i, en: 'Fishing Boat', zh: '渔船' },
  { pattern: /\bbattering[-_ ]ram\b/i, en: 'Battering Ram', zh: '冲车' },
  { pattern: /\bmangonel\b/i, en: 'Mangonel', zh: '投石车', hotkeyRef: 'build_siege_workshop' },
  { pattern: /\bspringald\b/i, en: 'Springald', zh: '扭力弩炮', hotkeyRef: 'build_siege_workshop' },
  { pattern: /\bwheelbarrow\b/i, en: 'Wheelbarrow', zh: '手推车' },
  { pattern: /\bdouble[-_ ]broadaxe?\b/i, en: 'Double Broadaxe', zh: '双刃宽斧' },
  { pattern: /\bhorticulture\b/i, en: 'Horticulture', zh: '园艺学' },
  { pattern: /\bspecialized[-_ ]pick\b/i, en: 'Specialized Pick', zh: '专业矿镐' },
  { pattern: /\bsurvival[-_ ]techniques\b/i, en: 'Survival Techniques', zh: '生存技术' },
  { pattern: /\bprofessional[-_ ]scouts\b/i, en: 'Professional Scouts', zh: '专业斥候' },
  { pattern: /\bforestry\b/i, en: 'Forestry', zh: '林业' },
  { pattern: /\btextiles\b/i, en: 'Textiles', zh: '纺织术' },
  { pattern: /\bkeshik\b/i, en: 'Keshik', zh: '怯薛骑兵', hotkeyRef: 'train_knight' },
  { pattern: /\bprelate\b/i, en: 'Prelate', zh: '教士' },
  { pattern: /\bmonk\b/i, en: 'Monk', zh: '僧侣' },
  { pattern: /\bscholars?\b/i, en: 'Scholar', zh: '学者' },
  { pattern: /\bmounted[-_ ]samurai\b/i, en: 'Mounted Samurai', zh: '骑马武士', hotkeyRef: 'train_knight' },
  { pattern: /\bsamurai\b/i, en: 'Samurai', zh: '武士', hotkeyRef: 'train_maa' },
  { pattern: /\bonna[-_ ]bugeisha\b/i, en: 'Onna-Bugeisha', zh: '薙刀女武者' },
  { pattern: /\bvarangian[-_ ]guard\b/i, en: 'Varangian Guard', zh: '瓦兰吉卫队' },
  { pattern: /\blimitanei\b/i, en: 'Limitanei', zh: '边界兵' },
  { pattern: /\bcataphract\b/i, en: 'Cataphract', zh: '甲胄骑兵', hotkeyRef: 'train_knight' },
  { pattern: /\bsipahi\b/i, en: 'Sipahi', zh: '西帕希骑兵', hotkeyRef: 'train_horseman' },
  { pattern: /\bjanissary\b/i, en: 'Janissary', zh: '耶尼切里' },
  { pattern: /\bmehter\b/i, en: 'Mehter', zh: '军乐手' },
  { pattern: /\bdesert[-_ ]raider\b/i, en: 'Desert Raider', zh: '沙漠劫掠者' },
  { pattern: /\bdonso\b/i, en: 'Donso', zh: '东索长矛', hotkeyRef: 'train_spearman' },
  { pattern: /\bjavelin[-_ ]thrower\b/i, en: 'Javelin Thrower', zh: '标枪投掷手' },
  { pattern: /\bsofa\b/i, en: 'Sofa', zh: '索法骑士', hotkeyRef: 'train_knight' },
  { pattern: /\bjeanne[-_ ]darc/i, en: "Jeanne d'Arc", zh: '贞德' },
  { pattern: /\biron[-_ ]pagoda\b/i, en: 'Iron Pagoda', zh: '铁浮屠' },
  { pattern: /\bmounted[-_ ]grenadier\b/i, en: 'Mounted Grenadier', zh: '骑乘手雷兵' },
  { pattern: /\byeoman\b/i, en: 'Yeoman', zh: '自耕农弓手' },
  { pattern: /\bhobilar\b/i, en: 'Hobilar', zh: '轻骑斥候' },
];

const LOWERCASE_WORDS = new Set(['of', 'the', 'and', 'in', 'to', 'on', 'for', 'at']);

function humanizeSlugEn(folder: string, rawSlug: string): string {
  const cleanSlug = rawSlug
    .replace(/[-_]?age[-_ ]?[1-4]$/i, '')
    .replace(/[-_][1-4]$/i, '')
    .trim();

  if (folder.toLowerCase() === 'civilization_flag') {
    return FLAG_CODE_EN[cleanSlug.toLowerCase()] ?? cleanSlug.toUpperCase();
  }

  const words = cleanSlug
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

  return words
    .map((w, idx) => {
      const lower = w.toLowerCase();
      if (idx > 0 && LOWERCASE_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

function resolveIconToken(
  folder: string,
  slug: string,
  refs: Set<string>,
  mode: 'en' | 'zh'
): string {
  if (folder.toLowerCase().includes('landmark')) {
    refs.add('build_landmark');
  }
  const stripped = slug
    .replace(/[-_]?age[-_ ]?[1-4]$/i, '')
    .replace(/[-_][1-4]$/i, '')
    .trim();

  for (const rule of ICON_TOKEN_RULES) {
    rule.pattern.lastIndex = 0;
    if (rule.pattern.test(slug) || rule.pattern.test(stripped)) {
      if (rule.hotkeyRef) refs.add(rule.hotkeyRef);
      return mode === 'zh' ? rule.zh : rule.en;
    }
  }

  return humanizeSlugEn(folder, slug);
}

function mapAge(rawAge: unknown, prevAge: AgePhase = '黑暗时代'): AgePhase {
  if (typeof rawAge === 'number') {
    if (rawAge <= 0) return prevAge;
    if (rawAge === 1) return '黑暗时代';
    if (rawAge === 2) return '封建时代';
    if (rawAge === 3) return '城堡时代';
    return '帝王时代';
  }
  const str = String(rawAge ?? '').toLowerCase();
  if (str.includes('imperial') || str.includes('4') || str.includes('帝王')) return '帝王时代';
  if (str.includes('castle') || str.includes('3') || str.includes('城堡')) return '城堡时代';
  if (str.includes('feudal') || str.includes('2') || str.includes('封建')) return '封建时代';
  if (str.includes('dark') || str.includes('1') || str.includes('黑暗')) return '黑暗时代';
  return prevAge;
}

export function formatAgeLabel(age: AgePhase, language?: BuildLanguage): string {
  if (language !== 'en') return age;
  switch (age) {
    case '黑暗时代':
      return 'Dark Age';
    case '升封建':
      return 'Feudal Age-Up';
    case '封建时代':
      return 'Feudal Age';
    case '升城堡':
      return 'Castle Age-Up';
    case '城堡时代':
      return 'Castle Age';
    case '帝王时代':
      return 'Imperial Age';
    default:
      return age;
  }
}

function isPredominantlyChinese(text: string): boolean {
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = (text.match(/[a-zA-Z]{2,}/g) ?? []).length;
  return cjk >= 6 && cjk >= latinWords * 2;
}

export function hasEnglishOrMixedText(order: BuildOrder): boolean {
  const sample = [
    order.title,
    order.summary,
    ...order.steps.flatMap((s) => s.actions.map((a) => a.text)),
  ].join(' ');
  const latinWords = (sample.match(/[a-zA-Z]{3,}/g) ?? []).length;
  return latinWords >= 4;
}

const RESOURCE_ONLY_ACTION_EN = 'Adjust villagers to this resource split';
const RESOURCE_ONLY_ACTION_ZH = '按上方配比调整农民';

function cleanActionText(
  raw: string,
  tokenLang: 'en' | 'zh'
): BuildAction | null {
  const refs = new Set<string>();

  // Replace @folder/icon-name.(webp|png|jpg|svg)@ tokens cleanly
  let cleaned = raw.replace(
    /@([a-z0-9_/-]+)\.(?:png|webp|jpg|svg)@/gi,
    (_full, inner: string) => {
      const parts = inner.split('/');
      const slug = parts.pop() ?? inner;
      const folder = parts.join('/');
      return ` ${resolveIconToken(folder, slug, refs, tokenLang)} `;
    }
  );

  // Clean HTML tags & decode basic entities
  cleaned = cleaned
    .replace(/<br\s*\/?>/gi, ' · ')
    .replace(/<img[^>]*title="([^"]+)"[^>]*>/gi, (_full, title: string) => {
      return ` ${resolveIconToken('', title, refs, tokenLang)} `;
    })
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');

  // Replace bare @icon@ tokens (single slug without whitespace)
  cleaned = cleaned.replace(/@([a-z0-9_-]+)@/gi, (_full, token: string) => {
    return ` ${resolveIconToken('', token, refs, tokenLang)} `;
  });

  cleaned = cleaned
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return null;

  return {
    text: cleaned,
    refs: refs.size > 0 ? Array.from(refs).slice(0, 3) : undefined,
  };
}

/**
 * Normalizes AoE4 RTS shorthand and grammar idioms BEFORE protecting glossary terms
 * and sending the remaining sentence skeleton to machine translation.
 */
function preNormalizeForZhTranslation(text: string): string {
  return (
    text
      // Normalize leading decimal like ".75" -> "0.75" so MT never drops the decimal point
      .replace(/(?<!\d)\.(\d+)/g, '0.$1')
      // Normalize "Beasty build" / "Vikings build" -> "guide" (preventing "身材")
      .replace(/\b(build)(?=\s*(?:$|[-–—|()]))/gi, 'build order')
      // Normalize RTS "all the way into / into Castle/Feudal/Imperial" phrases
      .replace(/\ball\s+the\s+way\s+into\s+castle(?:\s+age)?\b/gi, 'straight into Castle Age')
      .replace(/\ball\s+the\s+way\s+into\s+feudal(?:\s+age)?\b/gi, 'straight into Feudal Age')
      .replace(/\ball\s+the\s+way\s+into\s+imperial(?:\s+age)?\b/gi, 'straight into Imperial Age')
      .replace(/\b(?:go\s+)?into\s+castle(?:\s+age)?\b/gi, 'transitioning to Castle Age')
      .replace(/\b(?:go\s+)?into\s+feudal(?:\s+age)?\b/gi, 'transitioning to Feudal Age')
      .replace(/\b(?:go\s+)?into\s+imperial(?:\s+age)?\b/gi, 'transitioning to Imperial Age')
      .replace(/\bto\s+castle\b(?!\s+(?:age|of|gate))/gi, 'to Castle Age')
      .replace(/\bin\s+castle\b(?!\s+(?:age|of|gate))/gi, 'in Castle Age')
      .replace(/\b(?:go|going)\s+with\b/gi, 'choose')
      .replace(/\b(?:go|going)\s+into\b/gi, 'transition to')
      .replace(/\bpush\s+in\b/gi, 'attack during')
      // Normalize age-up phrasing so MT never outputs "变老" or "合作"
      .replace(/\bage\s+up\s+(?:with|using)\b/gi, 'advance to the next age by building')
      .replace(/\bage\s+up\s+to\b/gi, 'advance to')
      .replace(/\bage\s+up\b/gi, 'advance to the next age')
      // Normalize verb "train" (preventing "列车") and "open" (preventing "打开")
      .replace(/\btrain\s+(\d+|a\b|an\b|more\b|extra\b|your\b|[a-z]+)/gi, 'recruit $1')
      .replace(/\b[Oo]pen\s+(?:with\s+)?([A-Z][a-z]+)/g, 'start producing $1')
      // Normalize rally phrases cleanly
      .replace(/\brally\s+(\d+)\s+(?:new\s+)?/gi, 'send $1 new ')
      .replace(/\brally\s+(?:new\s+|newly\s+trained\s+)?(?:villagers?\s+)?(?:back\s+)?to\b/gi, 'set rally point to')
      .replace(/\brally\s+TC\s+to\b/gi, 'set Town Center rally point to')
      .replace(/\brally\s+until\b/gi, 'send new villagers until')
      .replace(/^\s*rally\s+(?=[a-z])/i, 'set rally point to ')
      // Normalize Keep (building) vs keep (verb)
      .replace(/\b(build|add|place|drop|make|a|the|stone)\s+keep\b/gi, '$1 Fortress')
      // Normalize resource splits like "6 / 2 split"
      .replace(/\b(\d+)\s*\/\s*(\d+)\s+split\b/gi, '$1 food and $2 wood split')
      // Normalize shorthand connectors
      .replace(/\bvs\.?\b/gi, 'against')
      .replace(/\s*\+\s*/g, ' and ')
  );
}

/**
 * Final Chinese cleanup after restoring protected AOE## glossary placeholders.
 */
function postPolishZhText(text: string): string {
  const replacements: Array<[RegExp, string]> = [
    [/与([^，。；：！？]{1,12})合作/g, '搭配$1'],
    [/一直合作到/g, '一路过渡到'],
    [/城堡要塞|Fortress/gi, '城堡'],
    [/城镇中心\s*城镇中心|城城镇中心/g, '城镇中心'],
    [/采矿营地/g, '采矿场'],
    [/伐木营地/g, '伐木场'],
    [/弓箭靶场|射箭场/g, '靶场'],
    [/前哨站/g, '哨站'],
    [/遗物/g, '圣物'],
    [/集合点|反弹点/g, '集结点'],
    [/将集结点设置为|设置集结点到|设置集结点为/g, '集结到'],
    [/遵循资源分割/g, '按资源配农继续推进'],
    [/构建/g, '建造'],
    [/发送(\s*\d*\s*(?:个|名)?(?:新的)?(?:木材|食物|金矿|石料|羊群|地标)?农民)/g, '派$1'],
    [/颗木材/g, '木材'],
    [/变老/g, '升级时代'],
    [/培训农民|培训村民/g, '训练农民'],
    [/送新(?:训练的)?(?:农民|村民)去?(?:吃饭|吃东西)/g, '新农民集结到食物'],
    [/加入生产队列牛/g, '排队买牛'],
    [/球探/g, '斥候'],
    [/大厦/g, '塔'],
  ];

  let out = text;
  for (const [pattern, replacement] of replacements) {
    out = out.replace(pattern, replacement);
  }
  return out
    .replace(/([\u4e00-\u9fff])\s+([\u4e00-\u9fff])/g, '$1$2')
    .replace(/([\u4e00-\u9fff])\s+(\d)/g, '$1 $2')
    .replace(/(\d)\s+([\u4e00-\u9fff])/g, '$1 $2')
    .replace(/\s+([，。；：！？、）】])/g, '$1')
    .replace(/([（【])\s+/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function parseAoE4GuidesObject(
  parsed: Record<string, unknown>,
  fallbackCivId: CivId,
  extraMeta?: { sourceUrl?: string; season?: string; language?: BuildLanguage }
): { order?: BuildOrder; error?: string } {
  const requestedLang: BuildLanguage = extraMeta?.language ?? 'en';

  // Support native AoE4 Copilot JSON directly
  if (
    typeof parsed.title === 'string' &&
    Array.isArray(parsed.steps) &&
    typeof parsed.civId === 'string'
  ) {
    const nativeSteps = (parsed.steps as BuildStep[]).map((s, idx) => ({
      id: s.id || `imp-step-${idx + 1}`,
      age: s.age || '黑暗时代',
      time: s.time || '',
      villagerHint: s.villagerHint,
      villagers: {
        food: Math.max(0, Number(s.villagers?.food ?? 0) || 0),
        wood: Math.max(0, Number(s.villagers?.wood ?? 0) || 0),
        gold: Math.max(0, Number(s.villagers?.gold ?? 0) || 0),
        stone: Math.max(0, Number(s.villagers?.stone ?? 0) || 0),
      },
      actions:
        Array.isArray(s.actions) && s.actions.length > 0
          ? s.actions
          : [{ text: '推进流程' }],
      note: s.note,
    }));
    const detectedLang: BuildLanguage =
      parsed.language === 'en' || parsed.language === 'zh'
        ? parsed.language
        : isPredominantlyChinese(
              `${parsed.title} ${nativeSteps[0]?.actions[0]?.text ?? ''}`
            )
          ? 'zh'
          : 'en';
    return {
      order: {
        id: `custom-${Date.now()}`,
        civId:
          (CIV_ALIAS_MAP[parsed.civId.toLowerCase()] ?? (parsed.civId as CivId)) ||
          fallbackCivId,
        title: parsed.title,
        styleTag: typeof parsed.styleTag === 'string' ? parsed.styleTag : '导入攻略',
        difficulty:
          parsed.difficulty === '简单' ||
          parsed.difficulty === '中等' ||
          parsed.difficulty === '进阶'
            ? parsed.difficulty
            : '中等',
        summary: typeof parsed.summary === 'string' ? parsed.summary : '外部导入流程',
        steps: nativeSteps,
        language: detectedLang,
        sourceUrl:
          typeof parsed.sourceUrl === 'string'
            ? parsed.sourceUrl
            : extraMeta?.sourceUrl,
        author: typeof parsed.author === 'string' ? parsed.author : undefined,
        season:
          typeof parsed.season === 'string' ? parsed.season : extraMeta?.season,
        isCustom: true,
      },
    };
  }

  // Support AoE4Guides ?overlay=true JSON
  const rawCiv = String(parsed.civilization ?? parsed.civ ?? '')
    .toLowerCase()
    .trim();
  const civId = CIV_ALIAS_MAP[rawCiv] ?? fallbackCivId;
  const rawTitle = String(parsed.name ?? parsed.title ?? 'AoE4Guides Build').trim();
  const author = typeof parsed.author === 'string' ? parsed.author.trim() : undefined;
  const sourceUrl =
    typeof parsed.source === 'string' && parsed.source.startsWith('http')
      ? parsed.source
      : extraMeta?.sourceUrl;
  const summaryRaw = String(
    parsed.description ?? parsed.summary ?? ''
  )
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const rawSteps = (parsed.build_order ?? parsed.steps) as
    | Array<Record<string, unknown>>
    | undefined;
  if (!Array.isArray(rawSteps) || rawSteps.length === 0) {
    return { error: '数据里没有找到 build_order 或 steps 步骤数组，请检查格式。' };
  }

  // Detect whether the raw source prose itself is already authored in Chinese
  const rawProbeText = `${rawTitle} ${summaryRaw} ${rawSteps
    .slice(0, 4)
    .map((s) => JSON.stringify(s.notes ?? s.nodes ?? s.actions ?? ''))
    .join(' ')}`;
  const sourceAlreadyZh = isPredominantlyChinese(rawProbeText);
  // NEVER inject Chinese icon tokens into English prose!
  // Only replace icons with Chinese directly if the source prose itself is already Chinese.
  const iconTokenLang: 'en' | 'zh' = sourceAlreadyZh ? 'zh' : 'en';
  const effectiveLang: BuildLanguage = sourceAlreadyZh ? 'zh' : requestedLang === 'en' ? 'en' : 'en';

  let runningAge: AgePhase = '黑暗时代';
  const steps: BuildStep[] = [];
  const baseTs = Date.now();

  for (const step of rawSteps) {
    runningAge = mapAge(step.age, runningAge);
    const res = (step.resources ?? step.villagers ?? {}) as Record<string, unknown>;
    const food = Math.max(0, Number(res.food ?? 0) || 0);
    const wood = Math.max(0, Number(res.wood ?? 0) || 0);
    const gold = Math.max(0, Number(res.gold ?? 0) || 0);
    const stone = Math.max(0, Number(res.stone ?? 0) || 0);
    const totalRes = food + wood + gold + stone;

    const rawNotes = step.notes ?? step.nodes ?? step.actions ?? [];
    const actions: BuildAction[] = Array.isArray(rawNotes)
      ? rawNotes
          .map((n) =>
            typeof n === 'string'
              ? cleanActionText(n, iconTokenLang)
              : cleanActionText(
                  String((n as Record<string, unknown>)?.text ?? ''),
                  iconTokenLang
                )
          )
          .filter((a): a is BuildAction => a !== null && a.text.length > 0)
      : (() => {
          const single = cleanActionText(String(rawNotes), iconTokenLang);
          return single ? [single] : [];
        })();

    // Filter out pure visual spacer / empty rows left in AoE4Guides tables
    if (actions.length === 0 && totalRes === 0) {
      continue;
    }

    const stepNum = steps.length + 1;
    const rawTime = typeof step.time === 'string' ? step.time.trim() : '';
    const formattedTime = rawTime.startsWith(':')
      ? `0${rawTime}`
      : rawTime || (effectiveLang === 'en' ? `Step ${stepNum}` : `步骤 ${stepNum}`);

    const vilCount = Number(step.villager_count);
    const popCount = Number(step.population_count);
    const villagerHint =
      Number.isFinite(vilCount) && vilCount > 0
        ? effectiveLang === 'en'
          ? `${vilCount} vills`
          : `${vilCount} 农`
        : Number.isFinite(popCount) && popCount > 0
          ? effectiveLang === 'en'
            ? `Pop ${popCount}`
            : `人口 ${popCount}`
          : undefined;

    steps.push({
      id: `imp-${baseTs}-${stepNum}`,
      age: runningAge,
      time: formattedTime,
      villagerHint,
      villagers: { food, wood, gold, stone },
      actions:
        actions.length > 0
          ? actions
          : [
              {
                text:
                  effectiveLang === 'en'
                    ? RESOURCE_ONLY_ACTION_EN
                    : RESOURCE_ONLY_ACTION_ZH,
              },
            ],
    });
  }

  if (steps.length === 0) {
    return { error: '该攻略中没有有效的步骤内容，请检查原网页。' };
  }

  const cleanTitle = cleanActionText(rawTitle, iconTokenLang)?.text ?? rawTitle;
  const cleanSummary = summaryRaw
    ? (cleanActionText(summaryRaw, iconTokenLang)?.text ?? summaryRaw).slice(0, 160)
    : effectiveLang === 'en'
      ? 'Imported from AoE4Guides'
      : '从 AoE4Guides 导入的社区攻略';

  return {
    order: {
      id: `aoe4guides-${Date.now()}`,
      civId,
      title: cleanTitle,
      styleTag: extraMeta?.season ? `AoE4Guides · ${extraMeta.season}` : 'AoE4Guides导入',
      difficulty: '中等',
      summary: cleanSummary,
      steps,
      language: effectiveLang,
      sourceUrl,
      author,
      season: extraMeta?.season,
      isCustom: true,
    },
  };
}

/**
 * Translates an entire BuildOrder (title, summary, all step actions & notes) into pure natural AoE4 Chinese.
 * Never leaves half-translated Chinglish: returns ok=false if translation service is unreachable.
 */
export async function translateBuildOrderToChinese(
  order: BuildOrder
): Promise<{ ok: boolean; order?: BuildOrder; warning?: string }> {
  interface TranslationSlot {
    kind: 'title' | 'summary' | 'action' | 'note';
    stepIdx?: number;
    actionIdx?: number;
    masked: string;
    placeholders: Map<string, string>;
    needsTranslation: boolean;
  }

  const slots: TranslationSlot[] = [];

  const pushText = (
    raw: string,
    meta: {
      kind: 'title' | 'summary' | 'action' | 'note';
      stepIdx?: number;
      actionIdx?: number;
    }
  ) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (trimmed === RESOURCE_ONLY_ACTION_EN || trimmed === RESOURCE_ONLY_ACTION_ZH) {
      slots.push({
        ...meta,
        masked: RESOURCE_ONLY_ACTION_ZH,
        placeholders: new Map(),
        needsTranslation: false,
      });
      return;
    }
    const prepped = preNormalizeForZhTranslation(trimmed);
    const { masked, placeholders, needsTranslation } = protectAoE4Glossary(prepped);
    slots.push({
      ...meta,
      masked,
      placeholders,
      needsTranslation,
    });
  };

  pushText(order.title, { kind: 'title' });
  pushText(order.summary, { kind: 'summary' });
  order.steps.forEach((step, sIdx) => {
    step.actions.forEach((action, aIdx) => {
      pushText(action.text, { kind: 'action', stepIdx: sIdx, actionIdx: aIdx });
    });
    if (step.note?.trim()) {
      pushText(step.note, { kind: 'note', stepIdx: sIdx });
    }
  });

  if (slots.length === 0) {
    return { ok: true, order: { ...order, language: 'zh' } };
  }

  // Only send slots that actually have non-glossary English words left to translate
  const remoteSlotIndices: number[] = [];
  const remoteTexts: string[] = [];
  slots.forEach((slot, idx) => {
    if (slot.needsTranslation) {
      remoteSlotIndices.push(idx);
      remoteTexts.push(slot.masked);
    }
  });

  const translatedMasked = slots.map((s) => s.masked);

  if (remoteTexts.length > 0) {
    const res = await translateTexts(remoteTexts, 'zh-CN');
    if (
      !res.ok ||
      !res.translations ||
      res.translations.length !== remoteTexts.length
    ) {
      return {
        ok: false,
        warning: res.error ?? '在线翻译服务暂不可达，已保留纯英文原版',
      };
    }
    remoteSlotIndices.forEach((slotIdx, i) => {
      translatedMasked[slotIdx] = res.translations![i] ?? slots[slotIdx].masked;
    });
  }

  let nextTitle = order.title;
  let nextSummary = order.summary;
  const nextSteps: BuildStep[] = order.steps.map((s) => ({
    ...s,
    time: s.time.replace(/^Step\s+(\d+)$/i, '步骤 $1'),
    villagerHint: s.villagerHint
      ?.replace(/^(\d+)\s*vills?$/i, '$1 农')
      .replace(/^Pop\s+(\d+)$/i, '人口 $1'),
    actions: s.actions.map((a) => ({ ...a })),
  }));

  slots.forEach((slot, i) => {
    const restored = restoreAoE4Glossary(
      translatedMasked[i] ?? '',
      slot.placeholders
    );
    const polished = postPolishZhText(restored);
    if (!polished) return;
    if (slot.kind === 'title') {
      nextTitle = polished;
    } else if (slot.kind === 'summary') {
      nextSummary = polished.slice(0, 160);
    } else if (
      slot.kind === 'action' &&
      slot.stepIdx !== undefined &&
      slot.actionIdx !== undefined
    ) {
      nextSteps[slot.stepIdx].actions[slot.actionIdx].text = polished;
    } else if (slot.kind === 'note' && slot.stepIdx !== undefined) {
      nextSteps[slot.stepIdx].note = polished;
    }
  });

  return {
    ok: true,
    order: {
      ...order,
      title: nextTitle,
      summary: nextSummary,
      steps: nextSteps,
      language: 'zh',
    },
  };
}

/**
 * Full async import entry for AoE4Guides JSON objects.
 * Supports target language 'zh' (pure Chinese via full-sentence translation + AoE4 glossary)
 * or 'en' (pure original English with clean English icon terms, zero Chinese mixed in).
 */
export async function importAoE4GuidesBuild(
  parsed: Record<string, unknown>,
  fallbackCivId: CivId,
  options?: {
    sourceUrl?: string;
    season?: string;
    language?: BuildLanguage;
    preserveId?: string;
  }
): Promise<{ order?: BuildOrder; warning?: string; error?: string }> {
  const targetLang: BuildLanguage = options?.language ?? 'zh';
  const base = parseAoE4GuidesObject(parsed, fallbackCivId, {
    sourceUrl: options?.sourceUrl,
    season: options?.season,
    language: targetLang,
  });

  if (base.error || !base.order) {
    return { error: base.error ?? '解析攻略失败' };
  }

  let order = base.order;
  if (options?.preserveId) {
    order = { ...order, id: options.preserveId };
  }

  // If user requested pure English, or source is already pure Chinese, return immediately!
  if (targetLang === 'en' || order.language === 'zh') {
    return { order };
  }

  // User requested pure Chinese and source is English -> translate entire build cleanly
  const translated = await translateBuildOrderToChinese(order);
  if (!translated.ok || !translated.order) {
    // Anti-mix guarantee: fall back cleanly to pure English instead of producing Chinglish!
    return {
      order: { ...order, language: 'en' },
      warning:
        '在线翻译暂不可达，已按「纯英文原版」导入（绝不混排，联网后可在列表一键转纯中文）',
    };
  }

  return { order: translated.order };
}

export function parseImportedBuildOrder(
  rawJson: string,
  fallbackCivId: CivId,
  language: BuildLanguage = 'en'
): { order?: BuildOrder; error?: string } {
  try {
    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    return parseAoE4GuidesObject(parsed, fallbackCivId, { language });
  } catch (err) {
    return {
      error: `JSON 解析失败：${err instanceof Error ? err.message : '格式不正确'}`,
    };
  }
}

export async function importBuildOrderFromJson(
  rawJson: string,
  fallbackCivId: CivId,
  language: BuildLanguage = 'zh'
): Promise<{ order?: BuildOrder; warning?: string; error?: string }> {
  try {
    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    return await importAoE4GuidesBuild(parsed, fallbackCivId, { language });
  } catch (err) {
    return {
      error: `JSON 解析失败：${err instanceof Error ? err.message : '格式不正确'}`,
    };
  }
}
