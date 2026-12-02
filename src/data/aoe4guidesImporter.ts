import type {
  AgePhase,
  BuildAction,
  BuildLanguage,
  BuildOrder,
  BuildStep,
  CivId,
} from '../types';
import { translateTexts } from '../utils/aoe4guidesApi';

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
  { pattern: /^repair$/i, en: 'repair', zh: '维修' },

  // Worker & Economy buildings
  { pattern: /\bmounted[-_ ]villager\b/i, en: 'Mounted Villager', zh: '骑马农民', hotkeyRef: 'train_villager' },
  { pattern: /\bvillager(?:-[a-z]+)?\b/i, en: 'villager', zh: '农民', hotkeyRef: 'train_villager' },
  { pattern: /\blonghouse\b/i, en: 'Longhouse', zh: '长屋', hotkeyRef: 'build_longhouse' },
  { pattern: /\bbondi\b/i, en: 'Bondi', zh: '邦迪长矛', hotkeyRef: 'longhouse_bondi' },
  { pattern: /\bhirdman\b/i, en: 'Hirdman', zh: '维京亲卫' },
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

function cleanActionText(
  raw: string,
  tokenLang: 'en' | 'zh'
): BuildAction {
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

  return {
    text: cleaned || (tokenLang === 'zh' ? '执行该步骤操作' : 'Continue build order'),
    refs: refs.size > 0 ? Array.from(refs).slice(0, 3) : undefined,
  };
}

/**
 * Normalizes AoE4 RTS shorthand and idioms BEFORE sending English text to machine translation,
 * preventing classic mistranslations ("Age up" -> "变老", "Train 2..." -> "2号列车", "Wood" -> "伍德").
 */
function preNormalizeForZhTranslation(text: string): string {
  return text
    .replace(/\btrain\s+(\d+|a\b|an\b|more\b|extra\b|your\b|[a-z]+)/gi, 'recruit $1')
    .replace(/\b[Oo]pen\s+(?:with\s+)?([A-Z][a-z]+)/g, 'start producing $1')
    .replace(/\bage\s+up\s+with\b/gi, 'advance to the next age by building')
    .replace(/\bage\s+up\s+using\b/gi, 'advance to the next age using')
    .replace(/\bage\s+up\s+to\b/gi, 'advance to')
    .replace(/\bage\s+up\b/gi, 'advance to the next age')
    .replace(/\b2\s*TC\b/gi, 'second town center')
    .replace(/\b3\s*TC\b/gi, 'third town center')
    .replace(/\bTC\b/g, 'town center')
    .replace(/\bvills?\b/gi, 'villagers')
    .replace(/\bvil\b/gi, 'villager')
    .replace(/\bwoodline\b/gi, 'forest wood')
    .replace(/\brally\s+new\s+villagers\s+to\b/gi, 'direct new villagers to gather')
    .replace(/\brally\s+villagers\s+to\b/gi, 'direct new villagers to gather')
    .replace(/\brally\s+TC\s+to\b/gi, 'set town center rally point to')
    .replace(/\brally\s+to\b/gi, 'set rally point to')
    .replace(/\bvs\.?\b/gi, 'against')
    .replace(/\bMAA\b/g, 'Man-at-Arms')
    .replace(/\bFC\b/g, 'Fast Castle')
    .replace(/\bFF\b/g, 'Fast Feudal')
    .replace(/\bFI\b/g, 'Fast Imperial')
    .replace(/\bIO\b/g, 'Imperial Official')
    .replace(/\brax\b/gi, 'barracks')
    .replace(/\bxbows?\b/gi, 'crossbowmen')
    .replace(/\bpro\s+scouts\b/gi, 'Professional Scouts')
    .replace(/\s*\+\s*/g, ' and ')
    // Lowercase resource words when capitalized mid-sentence so MT never treats "Wood" as a surname
    .replace(/\b(Food|Wood|Gold|Stone|Deer|Sheep|Boar|Berries|Mill|House|Barracks|Stable|Market|Outpost|Farm)\b/g, (m) =>
      m.toLowerCase()
    );
}

/**
 * Post-polishes translated Chinese text with official AoE4 Chinese terminology across all 25 civs.
 */
function postPolishZhText(text: string): string {
  const replacements: Array<[RegExp, string]> = [
    // Vikings & Scots (Raiders of the North)
    [/Baugr\s*(?:Fort|堡垒?)|博格尔?堡垒?|鲍格尔?堡垒?/gi, '博格堡垒'],
    [/Gullinn\s*(?:Temple|神庙)|古林神庙/gi, '古林神庙'],
    [/Konungr\s*(?:Hall|大厅)/gi, '国王大厅'],
    [/Valdemar\s*(?:Castle|城堡)/gi, '瓦尔德马城堡'],
    [/Hirdman|赫德曼|希尔德曼/gi, '维京亲卫'],
    [/Bondi|邦迪(?!长矛)/gi, '邦迪长矛'],
    [/V[oö]lur|沃鲁尔|沃卢尔|沃尔瓦/gi, '维京女巫'],
    [/Longhouse/gi, '长屋'],
    [/Berserker/gi, '狂战士'],
    [/Shieldmaiden/gi, '盾女'],
    [/Pasture\s*(?:and|与|和)\s*Loom|牧场和织布机|牧场与织布机/gi, '牧场与织机'],
    [/Tower\s*House/gi, '箭楼屋'],
    [/Highland\s*Cattle/gi, '高地牛'],
    [/Mustering\s*Hall/gi, '征召大厅'],
    [/Fishpond/gi, '鱼塘'],
    [/Kirkman/gi, '苏格兰教士'],
    [/Gallowglass/gi, '加洛格拉斯重步'],
    [/Ghillie/gi, '高地猎兵'],
    [/Border\s*Reiver/gi, '边境劫掠骑'],
    [/Snowdoun\s*Gate/gi, '斯诺登门'],
    [/Stone\s*of\s*Destiny/gi, '命运之石'],

    // Zhu Xi & Chinese & Jin
    [/Meditation\s*Gardens/gi, '冥想花园'],
    [/Jiangnan\s*Tower/gi, '江南塔'],
    [/Mount\s*Lu\s*Academy/gi, '庐山书院'],
    [/Shaolin\s*Monastery/gi, '少林寺'],
    [/Shaolin\s*Monk/gi, '少林武僧'],
    [/Zhuge\s*Nu|诸葛奴|诸葛怒/gi, '诸葛弩'],
    [/Imperial\s*Official|帝国官员|帝国官吏/gi, '朝廷命官'],
    [/Imperial\s*Academy/gi, '翰林院'],
    [/Barbican\s*of\s*the\s*Sun/gi, '瓮城'],
    [/Iron\s*Pagoda/gi, '铁浮屠'],
    [/Mounted\s*Grenadier/gi, '骑乘手雷兵'],

    // Classic & DLC landmarks / units
    [/Council\s*Hall|议事厅/gi, '议会厅'],
    [/Abbey\s*of\s*Kings/gi, '国王修道院'],
    [/The\s*White\s*Tower|White\s*Tower/gi, '白塔'],
    [/King'?s\s*Palace/gi, '国王宫殿'],
    [/School\s*of\s*Cavalry/gi, '骑兵学校'],
    [/Aachen\s*Chapel/gi, '亚琛教堂'],
    [/Meinwerk\s*Palace/gi, '迈因韦克宫殿'],
    [/Regnitz\s*Cathedral/gi, '雷格尼茨大教堂'],
    [/Palace\s*of\s*Swabia/gi, '施瓦本宫殿'],
    [/House\s*of\s*Wisdom/gi, '智慧宫'],
    [/Kremlin/gi, '克里姆林'],
    [/Golden\s*Gate/gi, '金门'],
    [/High\s*Trade\s*House/gi, '高级贸易所'],
    [/Deer\s*Stones/gi, '鹿石'],
    [/The\s*Silver\s*Tree|Silver\s*Tree/gi, '银树'],
    [/Ovoo/gi, '敖包'],
    [/Pit\s*Mine/gi, '露天矿场'],
    [/Military\s*School/gi, '军事学院'],
    [/Cistern/gi, '蓄水池'],
    [/Hunting\s*Cabin/gi, '狩猎小屋'],
    [/Longbowm[ae]n/gi, '长弓兵'],
    [/Royal\s*Knights?/gi, '皇家骑士'],
    [/Keshiks?/gi, '怯薛骑兵'],
    [/Varangian\s*Guards?/gi, '瓦兰吉卫队'],
    [/Limitanei/gi, '边界兵'],
    [/Cataphracts?/gi, '甲胄骑兵'],
    [/Sipahi/gi, '西帕希骑兵'],
    [/Janissar(?:y|ies)/gi, '耶尼切里'],
    [/Mehter/gi, '军乐手'],
    [/Desert\s*Raiders?/gi, '沙漠劫掠者'],
    [/Donso/gi, '东索长矛'],
    [/Javelin\s*Throwers?/gi, '标枪投掷手'],
    [/Sofa/gi, '索法骑士'],
    [/Onna[- ]?Bugeisha/gi, '薙刀女武者'],
    [/Yumi\s*Ashigaru/gi, '和弓足轻'],
    [/Samurai/gi, '武士'],
    [/Yeom[ae]n/gi, '自耕农弓手'],
    [/Hobilar/gi, '轻骑斥候'],
    [/Demilancer/gi, '半甲枪骑'],
    [/Ghulam/gi, '古拉姆'],
    [/Ghazi\s*Raiders?/gi, '加齐劫掠骑'],
    [/Jeanne\s*d'?Arc/gi, '贞德'],

    // Techs, buildings, and classic MT mistranslation fixes
    [/Wheelbarrow|独轮车/gi, '手推车'],
    [/Double\s*Broadaxe?|双阔斧|双宽斧/gi, '双刃宽斧'],
    [/Survival\s*Techniques|生存技巧/gi, '生存技术'],
    [/Professional\s*Scouts/gi, '专业斥候'],
    [/Specialized\s*Pick/gi, '专业矿镐'],
    [/Horticulture/gi, '园艺学'],
    [/Battering\s*Rams?|攻城槌|破城槌/gi, '冲车'],
    [/Springalds?|弹簧弩|弹簧炮/gi, '扭力弩炮'],
    [/Mangonels?/gi, '投石车'],
    [/Town\s*Center|市中心|(?<!城)镇中心/gi, '城镇中心'],
    [/城城镇中心/g, '城镇中心'],
    [/采矿营地/g, '采矿场'],
    [/伐木营地/g, '伐木场'],
    [/弓箭靶场|射箭场/g, '靶场'],
    [/木栅栏|栅栏墙/g, '木墙'],
    [/前哨站/g, '哨站'],
    [/遗物/g, '圣物'],
    [/神圣树林|神圣林地|Sacred\s*Groves?/gi, '圣林'],
    [/英格利希/g, '英格兰'],
    [/兰卡斯特/g, '兰开斯特'],
    [/地标建筑商/g, '造地标的村民'],
    [/集合点/g, '集结点'],
    [/将集结点设置为|设置集结点到/g, '集结到'],
    [/金币/g, '黄金'],
    [/颗木材/g, '木材'],
    [/变老/g, '升级时代'],
    [/培训村民/g, '训练村民'],
    [/送新(?:训练的)?村民去?(?:吃饭|吃东西)/g, '新农民集结到食物'],
    [/转移到伍德/g, '转去伐木'],
    [/在木头上/g, '伐木'],
    [/\b2\s*TC\b/gi, '双城镇中心'],
    [/\bTC\b/g, '城镇中心'],
    [/Fast\s*Castle/gi, '速城堡'],
    [/Fast\s*Feudal/gi, '速封建'],
    [/Fast\s*Imperial/gi, '速帝王'],
    [/Dark\s*Age/gi, '黑暗时代'],
    [/Feudal\s*Age/gi, '封建时代'],
    [/Castle\s*Age/gi, '城堡时代'],
    [/Imperial\s*Age/gi, '帝王时代'],
  ];

  let out = text;
  for (const [pattern, replacement] of replacements) {
    out = out.replace(pattern, replacement);
  }
  return out
    .replace(/([\u4e00-\u9fff])\s+([\u4e00-\u9fff])/g, '$1$2')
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
  const steps: BuildStep[] = rawSteps.map((step, index) => {
    runningAge = mapAge(step.age, runningAge);
    const res = (step.resources ?? step.villagers ?? {}) as Record<string, unknown>;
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
          .filter((a) => a.text.length > 0)
      : [cleanActionText(String(rawNotes), iconTokenLang)];

    const rawTime = typeof step.time === 'string' ? step.time.trim() : '';
    const formattedTime = rawTime.startsWith(':')
      ? `0${rawTime}`
      : rawTime || (effectiveLang === 'en' ? `Step ${index + 1}` : `步骤 ${index + 1}`);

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

    return {
      id: `imp-${Date.now()}-${index}`,
      age: runningAge,
      time: formattedTime,
      villagerHint,
      villagers: {
        food: Math.max(0, Number(res.food ?? 0) || 0),
        wood: Math.max(0, Number(res.wood ?? 0) || 0),
        gold: Math.max(0, Number(res.gold ?? 0) || 0),
        stone: Math.max(0, Number(res.stone ?? 0) || 0),
      },
      actions:
        actions.length > 0
          ? actions
          : [{ text: effectiveLang === 'en' ? 'Follow resource split' : '按照资源配农推进' }],
    };
  });

  const cleanTitle = cleanActionText(rawTitle, iconTokenLang).text;
  const cleanSummary = summaryRaw
    ? cleanActionText(summaryRaw, iconTokenLang).text.slice(0, 160)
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
  const flatTexts: string[] = [];
  const slots: Array<{
    kind: 'title' | 'summary' | 'action' | 'note';
    stepIdx?: number;
    actionIdx?: number;
  }> = [];

  const pushText = (
    raw: string,
    slot: {
      kind: 'title' | 'summary' | 'action' | 'note';
      stepIdx?: number;
      actionIdx?: number;
    }
  ) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    flatTexts.push(preNormalizeForZhTranslation(trimmed));
    slots.push(slot);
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

  if (flatTexts.length === 0) {
    return { ok: true, order: { ...order, language: 'zh' } };
  }

  const res = await translateTexts(flatTexts, 'zh-CN');
  if (!res.ok || !res.translations || res.translations.length !== flatTexts.length) {
    return {
      ok: false,
      warning: res.error ?? '在线翻译服务暂不可达，已保留纯英文原版',
    };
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
    const polished = postPolishZhText(res.translations![i] ?? '');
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
