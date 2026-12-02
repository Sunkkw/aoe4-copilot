export type CivId =
  | 'vikings'
  | 'scots'
  | 'zhu_xi'
  | 'english'
  | 'french'
  | 'hre'
  | 'mongols'
  | 'rus'
  | 'delhi'
  | 'chinese'
  | 'abbasid'
  | 'ottomans'
  | 'malians'
  | 'byzantines'
  | 'japanese'
  | 'ayyubids'
  | 'jeanne_darc'
  | 'order_of_dragon'
  | 'lancaster'
  | 'templar'
  | 'golden_horde'
  | 'macedonian'
  | 'sengoku'
  | 'tughlaq'
  | 'jin';

export type ExpansionName =
  | '北方劫掠者'
  | '岳飞遗志'
  | '东方王朝'
  | '十字与玫瑰'
  | '苏丹崛起'
  | '周年纪念'
  | '经典本体';

export type CivCadenceMode = 'villager' | 'longhouse';

export interface Civilization {
  id: CivId;
  name: string;
  nameEn: string;
  aoe4GuidesCode: string;
  expansion: ExpansionName;
  accent: string;
  shortTag: string;
  cadenceMode: CivCadenceMode;
  cadenceSeconds: number;
  cadenceLabel: string;
  cadenceHotkeyRef?: string;
  macroTip: string;
  strengths: string;
  coreUnits: string[];
}

export type HotkeyCategory =
  | 'general'
  | 'dark'
  | 'feudal'
  | 'castle_imperial'
  | 'civ_special';

export interface HotkeyEntry {
  id: string;
  label: string;
  category: HotkeyCategory;
  defaultKey: string;
  note?: string;
  civIds?: CivId[];
}

export type OverlayHotkeyAction =
  | 'toggleTimer'
  | 'nextStep'
  | 'prevStep'
  | 'toggleClickThrough'
  | 'toggleVisibility';

export type OverlayHotkeyMap = Record<OverlayHotkeyAction, string>;

export interface VillagerAllocation {
  food: number;
  wood: number;
  gold: number;
  stone: number;
}

export interface BuildAction {
  text: string;
  refs?: string[];
}

export type AgePhase =
  | '黑暗时代'
  | '升封建'
  | '封建时代'
  | '升城堡'
  | '城堡时代'
  | '帝王时代';

export interface BuildStep {
  id: string;
  age: AgePhase;
  time: string;
  villagerHint?: string;
  villagers: VillagerAllocation;
  actions: BuildAction[];
  note?: string;
}

export type BuildLanguage = 'zh' | 'en';

export interface BuildOrder {
  id: string;
  civId: CivId;
  title: string;
  styleTag: string;
  difficulty: '简单' | '中等' | '进阶';
  summary: string;
  steps: BuildStep[];
  language?: BuildLanguage;
  isCustom?: boolean;
  sourceUrl?: string;
  author?: string;
  season?: string;
}

export interface AoE4GuidesListItem {
  id: string;
  title: string;
  author: string;
  civ: string;
  description?: string;
  season?: string;
  strategy?: string;
  views?: number;
  likes?: number;
  video?: string;
}

export type WindowMode = 'compact' | 'expanded';

export interface WindowSize {
  width: number;
  height: number;
}

export interface AppSettings {
  cadenceEnabled: boolean;
  cadenceCustomSeconds: number | null;
  civMacroTipEnabled: boolean;
  audioEnabled: boolean;
  audioVolume: number;
  visualFlashEnabled: boolean;
  opacity: number;
  uiScale: 0.9 | 1 | 1.15;
  compactSize: WindowSize;
  expandedSize: WindowSize;
  importLanguage: BuildLanguage;
  favoriteCivIds: CivId[];
  gameHotkeys: Record<string, string>;
  overlayHotkeys: OverlayHotkeyMap;
}

export interface PersistedData {
  activeCivId: CivId;
  activeBuildOrderId: string;
  settings: AppSettings;
  customBuildOrders: BuildOrder[];
}

export interface CounterRule {
  enemy: string;
  counter: string;
  hotkeyRef?: string;
  tip: string;
}

export interface ElectronOverlayBridge {
  isElectron: boolean;
  loadData: () => Promise<PersistedData | null>;
  saveData: (data: PersistedData) => Promise<boolean>;
  setClickThrough: (enabled: boolean) => Promise<boolean>;
  setWindowMode: (
    mode: WindowMode,
    width: number,
    height: number
  ) => Promise<WindowSize>;
  setWindowSize: (width: number, height: number) => Promise<WindowSize>;
  toggleVisibility: () => Promise<void>;
  updateOverlayHotkeys: (
    hotkeys: OverlayHotkeyMap
  ) => Promise<{ ok: boolean; failed: string[] }>;
  onHotkeyAction: (
    callback: (action: OverlayHotkeyAction) => void
  ) => () => void;
  onClickThroughChanged: (callback: (locked: boolean) => void) => () => void;
  onWindowResized: (
    callback: (payload: { mode: WindowMode; width: number; height: number }) => void
  ) => () => void;
  openExternalUrl: (url: string) => Promise<boolean>;
  fetchAoE4GuidesList: (
    civCode: string,
    orderBy?: string
  ) => Promise<{ ok: boolean; data?: AoE4GuidesListItem[]; error?: string }>;
  fetchAoE4GuidesBuild: (
    buildId: string
  ) => Promise<{ ok: boolean; data?: Record<string, unknown>; error?: string }>;
  translateTexts: (
    texts: string[],
    targetLang?: string
  ) => Promise<{
    ok: boolean;
    translations?: string[];
    provider?: string;
    error?: string;
  }>;
  quitApp: () => Promise<void>;
}

declare global {
  interface Window {
    aoe4Overlay?: ElectronOverlayBridge;
  }
}
