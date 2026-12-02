import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CIV_MAP } from '../data/civilizations';
import { BUILTIN_BUILD_ORDERS, getBuildOrdersForCiv } from '../data/buildOrders';
import { DEFAULT_OVERLAY_HOTKEYS } from '../data/hotkeys';
import type {
  AppSettings,
  BuildOrder,
  CivId,
  OverlayHotkeyAction,
  OverlayHotkeyMap,
  PersistedData,
} from '../types';
import { playGentleCadenceChime } from '../utils/audio';
import { loadPersistedData, savePersistedData } from '../utils/storage';

export const DEFAULT_COMPACT_SIZE = { width: 368, height: 480 };
export const DEFAULT_EXPANDED_SIZE = { width: 880, height: 640 };

export const DEFAULT_SETTINGS: AppSettings = {
  cadenceEnabled: true,
  cadenceCustomSeconds: null,
  civMacroTipEnabled: true,
  audioEnabled: false,
  audioVolume: 0.35,
  visualFlashEnabled: true,
  opacity: 0.94,
  uiScale: 1,
  compactSize: { ...DEFAULT_COMPACT_SIZE },
  expandedSize: { ...DEFAULT_EXPANDED_SIZE },
  importLanguage: 'zh',
  favoriteCivIds: ['vikings', 'scots', 'zhu_xi'],
  gameHotkeys: {},
  overlayHotkeys: { ...DEFAULT_OVERLAY_HOTKEYS },
};

export function useOverlayState() {
  const [hydrated, setHydrated] = useState(false);
  const [activeCivId, setActiveCivId] = useState<CivId>('vikings');
  const [activeBuildOrderId, setActiveBuildOrderId] = useState<string>(
    'vik-9UNixlhUDJXE1Dzm6ZJt'
  );
  const [customBuildOrders, setCustomBuildOrders] = useState<BuildOrder[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  // Live match state
  const [stepIndex, setStepIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [cadenceCycleCount, setCadenceCycleCount] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const [clickThroughLocked, setClickThroughLocked] = useState(false);
  const [hotkeyError, setHotkeyError] = useState<string | null>(null);

  const flashTimeoutRef = useRef<number | null>(null);
  const lastCycleRef = useRef<number>(0);

  // Hydrate persisted state on startup
  useEffect(() => {
    let mounted = true;
    void loadPersistedData().then((saved) => {
      if (!mounted) return;
      if (saved) {
        if (saved.activeCivId && CIV_MAP[saved.activeCivId]) {
          setActiveCivId(saved.activeCivId);
        }
        if (Array.isArray(saved.customBuildOrders)) {
          setCustomBuildOrders(saved.customBuildOrders);
        }
        if (saved.activeBuildOrderId) {
          setActiveBuildOrderId(saved.activeBuildOrderId);
        }
        if (saved.settings) {
          setSettings({
            ...DEFAULT_SETTINGS,
            ...saved.settings,
            compactSize: {
              ...DEFAULT_COMPACT_SIZE,
              ...(saved.settings.compactSize ?? {}),
            },
            expandedSize: {
              ...DEFAULT_EXPANDED_SIZE,
              ...(saved.settings.expandedSize ?? {}),
            },
            uiScale:
              saved.settings.uiScale === 0.9 ||
              saved.settings.uiScale === 1 ||
              saved.settings.uiScale === 1.15
                ? saved.settings.uiScale
                : 1,
            importLanguage:
              saved.settings.importLanguage === 'en' ? 'en' : 'zh',
            gameHotkeys: {
              ...DEFAULT_SETTINGS.gameHotkeys,
              ...(saved.settings.gameHotkeys ?? {}),
            },
            overlayHotkeys: {
              ...DEFAULT_OVERLAY_HOTKEYS,
              ...(saved.settings.overlayHotkeys ?? {}),
            },
            favoriteCivIds:
              Array.isArray(saved.settings.favoriteCivIds) &&
              saved.settings.favoriteCivIds.length > 0
                ? saved.settings.favoriteCivIds
                : DEFAULT_SETTINGS.favoriteCivIds,
          });
        }
      }
      setHydrated(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Save state whenever persistent pieces change
  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedData = {
      activeCivId,
      activeBuildOrderId,
      settings,
      customBuildOrders,
    };
    const timer = window.setTimeout(() => {
      void savePersistedData(payload);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [hydrated, activeCivId, activeBuildOrderId, settings, customBuildOrders]);

  const activeCiv = CIV_MAP[activeCivId] ?? CIV_MAP.vikings;

  const civBuildOrders = useMemo(
    () => getBuildOrdersForCiv(activeCivId, customBuildOrders),
    [activeCivId, customBuildOrders]
  );

  const allBuildOrders = useMemo(
    () => [...customBuildOrders, ...BUILTIN_BUILD_ORDERS],
    [customBuildOrders]
  );

  const activeBuildOrder = useMemo(() => {
    const match = civBuildOrders.find((b) => b.id === activeBuildOrderId);
    return match ?? civBuildOrders[0] ?? BUILTIN_BUILD_ORDERS[0];
  }, [civBuildOrders, activeBuildOrderId]);

  // Clamp stepIndex when switching build order
  useEffect(() => {
    setStepIndex(0);
  }, [activeBuildOrder.id]);

  const effectiveCadenceSeconds = useMemo(() => {
    if (
      settings.cadenceCustomSeconds !== null &&
      settings.cadenceCustomSeconds >= 5
    ) {
      return settings.cadenceCustomSeconds;
    }
    return activeCiv.cadenceSeconds;
  }, [settings.cadenceCustomSeconds, activeCiv.cadenceSeconds]);

  const triggerCadencePulse = useCallback(() => {
    if (settings.visualFlashEnabled) {
      setIsFlashing(false);
      window.requestAnimationFrame(() => {
        setIsFlashing(true);
      });
      if (flashTimeoutRef.current) {
        window.clearTimeout(flashTimeoutRef.current);
      }
      flashTimeoutRef.current = window.setTimeout(() => {
        setIsFlashing(false);
      }, 1350);
    }
    if (settings.audioEnabled) {
      playGentleCadenceChime(settings.audioVolume);
    }
  }, [settings.visualFlashEnabled, settings.audioEnabled, settings.audioVolume]);

  // Match timer loop (drift-resistant 250ms tick)
  useEffect(() => {
    if (!isRunning) return;
    let lastNow = Date.now();
    let accMs = 0;

    const id = window.setInterval(() => {
      const now = Date.now();
      accMs += now - lastNow;
      lastNow = now;
      if (accMs >= 1000) {
        const wholeSec = Math.floor(accMs / 1000);
        accMs -= wholeSec * 1000;
        setElapsedSeconds((prev) => prev + wholeSec);
      }
    }, 250);

    return () => window.clearInterval(id);
  }, [isRunning]);

  // Trigger cadence pulse whenever a full cycle elapses
  useEffect(() => {
    if (!isRunning || !settings.cadenceEnabled || elapsedSeconds === 0) return;
    const cycle = Math.floor(elapsedSeconds / effectiveCadenceSeconds);
    if (cycle > lastCycleRef.current) {
      lastCycleRef.current = cycle;
      setCadenceCycleCount(cycle);
      triggerCadencePulse();
    }
  }, [
    elapsedSeconds,
    effectiveCadenceSeconds,
    isRunning,
    settings.cadenceEnabled,
    triggerCadencePulse,
  ]);

  const toggleTimer = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const resetMatch = useCallback(() => {
    setIsRunning(false);
    setElapsedSeconds(0);
    setStepIndex(0);
    setCadenceCycleCount(0);
    lastCycleRef.current = 0;
  }, []);

  const nextStep = useCallback(() => {
    setStepIndex((prev) =>
      Math.min(prev + 1, Math.max(0, activeBuildOrder.steps.length - 1))
    );
  }, [activeBuildOrder.steps.length]);

  const prevStep = useCallback(() => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const selectBuildOrder = useCallback((order: BuildOrder) => {
    setActiveCivId(order.civId);
    setActiveBuildOrderId(order.id);
    setStepIndex(0);
  }, []);

  const selectCiv = useCallback(
    (civId: CivId) => {
      setActiveCivId(civId);
      const list = getBuildOrdersForCiv(civId, customBuildOrders);
      if (list[0]) {
        setActiveBuildOrderId(list[0].id);
      }
      setStepIndex(0);
    },
    [customBuildOrders]
  );

  const toggleFavoriteCiv = useCallback((civId: CivId) => {
    setSettings((prev) => {
      const exists = prev.favoriteCivIds.includes(civId);
      const nextFavs = exists
        ? prev.favoriteCivIds.filter((id) => id !== civId)
        : [civId, ...prev.favoriteCivIds];
      return { ...prev, favoriteCivIds: nextFavs };
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateGameHotkey = useCallback((hotkeyId: string, keyValue: string) => {
    setSettings((prev) => ({
      ...prev,
      gameHotkeys: {
        ...prev.gameHotkeys,
        [hotkeyId]: keyValue,
      },
    }));
  }, []);

  const resetAllGameHotkeys = useCallback(() => {
    setSettings((prev) => ({ ...prev, gameHotkeys: {} }));
  }, []);

  const updateOverlayHotkey = useCallback(
    async (action: OverlayHotkeyAction, accelerator: string) => {
      const nextMap: OverlayHotkeyMap = {
        ...settings.overlayHotkeys,
        [action]: accelerator,
      };
      setSettings((prev) => ({ ...prev, overlayHotkeys: nextMap }));
      if (window.aoe4Overlay?.isElectron) {
        const res = await window.aoe4Overlay.updateOverlayHotkeys(nextMap);
        if (!res.ok) {
          setHotkeyError(`部分热键注册失败（可能被系统占用）：${res.failed.join(', ')}`);
        } else {
          setHotkeyError(null);
        }
      }
    },
    [settings.overlayHotkeys]
  );

  const resetAllOverlayHotkeys = useCallback(async () => {
    const nextMap = { ...DEFAULT_OVERLAY_HOTKEYS };
    setSettings((prev) => ({ ...prev, overlayHotkeys: nextMap }));
    if (window.aoe4Overlay?.isElectron) {
      await window.aoe4Overlay.updateOverlayHotkeys(nextMap);
      setHotkeyError(null);
    }
  }, []);

  const saveCustomBuildOrder = useCallback((order: BuildOrder) => {
    const normalized: BuildOrder = { ...order, isCustom: true };
    setCustomBuildOrders((prev) => {
      const idx = prev.findIndex((b) => b.id === normalized.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = normalized;
        return copy;
      }
      return [normalized, ...prev];
    });
    setActiveCivId(normalized.civId);
    setActiveBuildOrderId(normalized.id);
    setStepIndex(0);
  }, []);

  const deleteCustomBuildOrder = useCallback(
    (orderId: string) => {
      setCustomBuildOrders((prev) => prev.filter((b) => b.id !== orderId));
      if (activeBuildOrderId === orderId) {
        const fallback = BUILTIN_BUILD_ORDERS.find((b) => b.civId === activeCivId);
        if (fallback) setActiveBuildOrderId(fallback.id);
      }
    },
    [activeBuildOrderId, activeCivId]
  );

  const toggleClickThrough = useCallback(async () => {
    const next = !clickThroughLocked;
    if (window.aoe4Overlay?.isElectron) {
      const actual = await window.aoe4Overlay.setClickThrough(next);
      setClickThroughLocked(actual);
    } else {
      setClickThroughLocked(next);
    }
  }, [clickThroughLocked]);

  // Listen to Electron global hotkeys, click-through, and user window resizes
  useEffect(() => {
    if (!window.aoe4Overlay?.isElectron) return;
    const unsubAction = window.aoe4Overlay.onHotkeyAction((action) => {
      if (action === 'toggleTimer') toggleTimer();
      else if (action === 'nextStep') nextStep();
      else if (action === 'prevStep') prevStep();
    });
    const unsubLock = window.aoe4Overlay.onClickThroughChanged((locked) => {
      setClickThroughLocked(locked);
    });
    const unsubResize = window.aoe4Overlay.onWindowResized(
      ({ mode, width, height }) => {
        setSettings((prev) => ({
          ...prev,
          [mode === 'expanded' ? 'expandedSize' : 'compactSize']: {
            width,
            height,
          },
        }));
      }
    );
    return () => {
      unsubAction();
      unsubLock();
      unsubResize();
    };
  }, [toggleTimer, nextStep, prevStep]);

  // Web-preview convenience hotkeys when running outside Electron
  useEffect(() => {
    if (window.aoe4Overlay?.isElectron) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.altKey && e.code === 'KeyS') {
        e.preventDefault();
        toggleTimer();
      } else if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        nextStep();
      } else if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
      } else if (e.altKey && e.code === 'KeyL') {
        e.preventDefault();
        void toggleClickThrough();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleTimer, nextStep, prevStep, toggleClickThrough]);

  const elapsedInCycle = elapsedSeconds % effectiveCadenceSeconds;
  const cadenceSecondsLeft =
    elapsedSeconds === 0
      ? effectiveCadenceSeconds
      : effectiveCadenceSeconds - elapsedInCycle;
  const cadenceProgress =
    elapsedSeconds === 0 ? 0 : (elapsedInCycle / effectiveCadenceSeconds) * 100;

  return {
    hydrated,
    activeCiv,
    activeCivId,
    activeBuildOrder,
    civBuildOrders,
    allBuildOrders,
    customBuildOrders,
    settings,
    stepIndex,
    setStepIndex,
    elapsedSeconds,
    isRunning,
    effectiveCadenceSeconds,
    cadenceSecondsLeft,
    cadenceProgress,
    cadenceCycleCount,
    isFlashing,
    clickThroughLocked,
    hotkeyError,
    toggleTimer,
    resetMatch,
    nextStep,
    prevStep,
    selectCiv,
    selectBuildOrder,
    toggleFavoriteCiv,
    updateSettings,
    updateGameHotkey,
    resetAllGameHotkeys,
    updateOverlayHotkey,
    resetAllOverlayHotkeys,
    saveCustomBuildOrder,
    deleteCustomBuildOrder,
    toggleClickThrough,
    triggerCadencePulse,
  };
}
