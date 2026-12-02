import type { HotkeyEntry, OverlayHotkeyAction, OverlayHotkeyMap } from '../types';

export const DEFAULT_OVERLAY_HOTKEYS: OverlayHotkeyMap = {
  toggleTimer: 'Alt+S',
  nextStep: 'Alt+Right',
  prevStep: 'Alt+Left',
  toggleClickThrough: 'Alt+L',
  toggleVisibility: 'Alt+H',
};

export const OVERLAY_HOTKEY_LABELS: Record<
  OverlayHotkeyAction,
  { label: string; desc: string }
> = {
  toggleTimer: { label: '开始 / 暂停计时', desc: '同时启停防断农节拍条' },
  nextStep: { label: '切换下一步', desc: '推进当前攻略步骤' },
  prevStep: { label: '返回上一步', desc: '回退上一步骤' },
  toggleClickThrough: { label: '锁定 / 解锁鼠标穿透', desc: '锁定后点击直接穿透到游戏' },
  toggleVisibility: { label: '显示 / 隐藏悬浮窗', desc: '紧急藏起或呼出窗口' },
};

export const DEFAULT_GAME_HOTKEYS: HotkeyEntry[] = [
  // 通用高频
  { id: 'select_tc', label: '选中城镇中心', category: 'general', defaultKey: 'H', note: '按一下跳转主 TC' },
  { id: 'train_villager', label: '生产农民', category: 'general', defaultKey: 'H → Q', note: '选中 TC 后按 Q' },
  { id: 'idle_villager', label: '找闲置农民', category: 'general', defaultKey: '.', note: '句号键，高频救命键' },
  { id: 'all_idle_villagers', label: '全选闲置农民', category: 'general', defaultKey: 'Ctrl + .' },
  { id: 'select_scout', label: '选中斥候', category: 'general', defaultKey: 'Ctrl + /', note: '建议开局编队 1' },
  { id: 'select_all_military_bld', label: '全选军事建筑', category: 'general', defaultKey: 'F1', note: '不停产兵核心键' },
  { id: 'select_all_eco_bld', label: '全选经济建筑', category: 'general', defaultKey: 'F2', note: '一键补经济科技' },
  { id: 'select_all_tech_bld', label: '全选科技建筑', category: 'general', defaultKey: 'F3', note: '铁匠铺/大学升攻防' },
  { id: 'select_all_landmarks', label: '全选地标/TC', category: 'general', defaultKey: 'F4' },
  { id: 'attack_move', label: 'A 地板攻击移动', category: 'general', defaultKey: 'A + 左键', note: '接战别右键单点' },
  { id: 'seek_shelter', label: '农民进驻避难', category: 'general', defaultKey: 'G', note: '被骚扰时保命' },
  { id: 'return_to_work', label: '农民出驻干活', category: 'general', defaultKey: 'D', note: '解除警报恢复采集' },

  // 黑暗时代建造 (默认网格 Q)
  { id: 'build_house', label: '房屋', category: 'dark', defaultKey: 'Q → Q', note: '人口+10' },
  { id: 'build_mill', label: '磨坊', category: 'dark', defaultKey: 'Q → W', note: '食物采集点与科技' },
  { id: 'build_lumber_camp', label: '伐木场', category: 'dark', defaultKey: 'Q → E', note: '木材采集点与科技' },
  { id: 'build_mining_camp', label: '采矿场', category: 'dark', defaultKey: 'Q → R', note: '金矿/石矿采集点' },
  { id: 'build_farm', label: '农田', category: 'dark', defaultKey: 'Q → A', note: '贴磨坊自动环绕' },
  { id: 'build_barracks', label: '兵营', category: 'dark', defaultKey: 'Q → S', note: '长矛兵 / 重步兵' },
  { id: 'build_dock', label: '码头', category: 'dark', defaultKey: 'Q → D', note: '水图渔船/战船' },
  { id: 'build_outpost', label: '哨站', category: 'dark', defaultKey: 'Q → Z', note: '防守金矿与视野' },
  { id: 'build_palisade', label: '木墙', category: 'dark', defaultKey: 'Q → X', note: '封路口防骑兵绕后' },
  { id: 'build_palisade_gate', label: '木门', category: 'dark', defaultKey: 'Q → C' },

  // 封建时代建造 (默认网格 W)
  { id: 'build_blacksmith', label: '铁匠铺', category: 'feudal', defaultKey: 'W → Q', note: '攻防科技与攻城工程' },
  { id: 'build_market', label: '市场', category: 'feudal', defaultKey: 'W → W', note: '倒卖资源与商队' },
  { id: 'build_tc', label: '第二城镇中心', category: 'feudal', defaultKey: 'W → E', note: '双 TC 运营核心' },
  { id: 'build_archery_range', label: '靶场', category: 'feudal', defaultKey: 'W → A', note: '弓箭手 / 弩手 / 诸葛弩' },
  { id: 'build_stable', label: '马厩', category: 'feudal', defaultKey: 'W → S', note: '骑手 / 骑士' },
  { id: 'build_stone_tower', label: '石墙塔', category: 'feudal', defaultKey: 'W → Z' },
  { id: 'build_stone_wall', label: '石墙', category: 'feudal', defaultKey: 'W → X' },

  // 城堡 & 帝王建造 (默认网格 E / R)
  { id: 'build_monastery', label: '修道院', category: 'castle_imperial', defaultKey: 'E → Q', note: '造僧侣抢圣物' },
  { id: 'build_keep', label: '大型箭塔/城堡', category: 'castle_imperial', defaultKey: 'E → W', note: '控图核心防御' },
  { id: 'build_siege_workshop', label: '攻城武器厂', category: 'castle_imperial', defaultKey: 'E → A', note: '投石车 / 扭力弩炮' },
  { id: 'build_university', label: '大学', category: 'castle_imperial', defaultKey: 'R → Q', note: '帝王终极科技' },

  // 常用出兵 & 文明特色快捷
  { id: 'train_spearman', label: '造长矛兵', category: 'civ_special', defaultKey: '兵营 → Q', note: '克制骑兵' },
  { id: 'train_archer', label: '造弓箭手', category: 'civ_special', defaultKey: '靶场 → Q', note: '克制长矛与轻甲' },
  { id: 'train_horseman', label: '造骑手', category: 'civ_special', defaultKey: '马厩 → Q', note: '克制弓箭手与攻城' },
  { id: 'train_knight', label: '造骑士/重骑', category: 'civ_special', defaultKey: '马厩 → W', note: '冲阵与骚扰农民' },
  { id: 'train_crossbow', label: '造弩手', category: 'civ_special', defaultKey: '靶场 → E', note: '专破重甲骑士/武士' },
  { id: 'train_maa', label: '造重步/武士', category: 'civ_special', defaultKey: '兵营 → W', note: '抗箭强推前排' },

  // 维京 / 苏格兰 / 朱子等特色
  { id: 'build_longhouse', label: '长屋 (维京)', category: 'civ_special', defaultKey: 'Q → Q', note: '替代房屋，+10自动招农上限', civIds: ['vikings'] },
  { id: 'longhouse_bondi', label: '长屋造邦迪', category: 'civ_special', defaultKey: '长屋 → Q', note: '黑暗早期长矛骚扰', civIds: ['vikings'] },
  { id: 'viking_attachment', label: '长屋附件升级', category: 'civ_special', defaultKey: '长屋 → W/E', note: '农庄/蜂箱/军工附件', civIds: ['vikings'] },
  { id: 'build_tower_house', label: '箭楼屋 (苏格兰)', category: 'civ_special', defaultKey: 'Q → Z', note: '加人口并产高地牛', civIds: ['scots'] },
  { id: 'scots_cattle', label: '产高地牛', category: 'civ_special', defaultKey: '箭楼屋 → Q', note: '派往浆果丛持续产粮', civIds: ['scots'] },
  { id: 'scots_fishpond', label: '教士建鱼塘', category: 'civ_special', defaultKey: '教士 → Q', note: '产金并加速附近采集', civIds: ['scots'] },
  { id: 'scots_mustering', label: '征召大厅', category: 'civ_special', defaultKey: 'W → F', note: '积攒征召充能爆兵', civIds: ['scots'] },
  { id: 'zhuxi_io', label: '造朝廷命官', category: 'civ_special', defaultKey: 'H → W', note: '监督建筑+自动收税', civIds: ['zhu_xi', 'chinese'] },
  { id: 'zhuxi_supervise', label: '命官监督', category: 'civ_special', defaultKey: '命官 → E', note: '加速采集点或兵营出兵', civIds: ['zhu_xi', 'chinese'] },
  { id: 'build_village', label: '村庄 (宋朝)', category: 'civ_special', defaultKey: 'Q → F', note: '+40人口并带箭矢防守', civIds: ['zhu_xi', 'chinese'] },
  { id: 'train_zhugenu', label: '造诸葛弩', category: 'civ_special', defaultKey: '靶场 → W', note: '轻甲收割机', civIds: ['zhu_xi', 'chinese'] },
  { id: 'build_ovoo', label: '敖包 (蒙古/金帐)', category: 'civ_special', defaultKey: 'Q → R', note: '采石双倍爆兵', civIds: ['mongols', 'golden_horde'] },
  { id: 'build_pit_mine', label: '露天矿场 (马里)', category: 'civ_special', defaultKey: 'Q → R', note: '围建房屋产黄金', civIds: ['malians'] },
  { id: 'build_cistern', label: '蓄水池 (拜占庭)', category: 'civ_special', defaultKey: 'Q → F', note: '连通提升全基地效率', civIds: ['byzantines', 'macedonian'] },
  { id: 'build_manor', label: '庄园 (兰开斯特)', category: 'civ_special', defaultKey: 'W → D', note: '人口+被动产出资源', civIds: ['lancaster'] },
  { id: 'build_military_school', label: '军事学院 (奥斯曼)', category: 'civ_special', defaultKey: 'Q → F', note: '免费持续产兵', civIds: ['ottomans'] },
  { id: 'build_landmark', label: '建造时代地标', category: 'general', defaultKey: '选中农民 → 顶栏地标', note: '资源够后拉 3~5 农同修' },
];

export const HOTKEY_CATEGORY_LABELS: Record<HotkeyEntry['category'], string> = {
  general: '通用高频',
  dark: '黑暗建造 (Q)',
  feudal: '封建建造 (W)',
  castle_imperial: '城堡/帝王 (E/R)',
  civ_special: '出兵与文明特色',
};

export function resolveHotkey(
  refId: string,
  customOverrides: Record<string, string>
): { label: string; key: string } | null {
  const entry = DEFAULT_GAME_HOTKEYS.find((item) => item.id === refId);
  if (!entry) return null;
  return {
    label: entry.label,
    key: customOverrides[refId] ?? entry.defaultKey,
  };
}
