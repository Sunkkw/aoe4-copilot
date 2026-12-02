import { useCallback, useEffect, useState } from 'react';
import type { CheatDrawerMode } from './components/CheatDrawers';
import { CompactHud } from './components/CompactHud';
import { ExpandedPanel } from './components/ExpandedPanel';
import {
  DEFAULT_COMPACT_SIZE,
  DEFAULT_EXPANDED_SIZE,
  useOverlayState,
} from './hooks/useOverlayState';

export function App() {
  const state = useOverlayState();
  const [expanded, setExpanded] = useState(false);
  const [drawerMode, setDrawerMode] = useState<CheatDrawerMode>('none');
  const isElectron = Boolean(window.aoe4Overlay?.isElectron);

  // Sync Electron window bounds ONLY when toggling compact <-> expanded or hydrating
  useEffect(() => {
    if (!isElectron || !window.aoe4Overlay || !state.hydrated) return;
    const target = expanded
      ? state.settings.expandedSize
      : state.settings.compactSize;
    void window.aoe4Overlay.setWindowMode(
      expanded ? 'expanded' : 'compact',
      target.width,
      target.height
    );
    // Intentionally triggered only on mode toggle or initial hydration so user drag-resizes are never fought
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isElectron, expanded, state.hydrated]);

  const handleResizeDelta = useCallback(
    (width: number, height: number, done: boolean) => {
      const clampedW = expanded
        ? Math.max(680, Math.min(1320, width))
        : Math.max(290, Math.min(640, width));
      const clampedH = expanded
        ? Math.max(480, Math.min(980, height))
        : Math.max(260, Math.min(880, height));

      if (!isElectron || done) {
        state.updateSettings(
          expanded
            ? { expandedSize: { width: clampedW, height: clampedH } }
            : { compactSize: { width: clampedW, height: clampedH } }
        );
      }
    },
    [expanded, isElectron, state]
  );

  const handleApplyCompactPreset = useCallback(
    (width: number, height: number) => {
      state.updateSettings({ compactSize: { width, height } });
      if (isElectron && !expanded && window.aoe4Overlay) {
        void window.aoe4Overlay.setWindowSize(width, height);
      }
    },
    [expanded, isElectron, state]
  );

  const handleResetWindowSizes = useCallback(() => {
    state.updateSettings({
      compactSize: { ...DEFAULT_COMPACT_SIZE },
      expandedSize: { ...DEFAULT_EXPANDED_SIZE },
      uiScale: 1,
    });
    if (isElectron && window.aoe4Overlay) {
      const target = expanded ? DEFAULT_EXPANDED_SIZE : DEFAULT_COMPACT_SIZE;
      void window.aoe4Overlay.setWindowMode(
        expanded ? 'expanded' : 'compact',
        target.width,
        target.height
      );
    }
  }, [expanded, isElectron, state]);

  const handleHideWindow = () => {
    if (window.aoe4Overlay?.isElectron) {
      void window.aoe4Overlay.toggleVisibility();
    }
  };

  const handleQuitApp = () => {
    if (window.aoe4Overlay?.isElectron) {
      void window.aoe4Overlay.quitApp();
    }
  };

  // In Electron: fill the entire transparent resizable BrowserWindow cleanly
  // In Web preview: render the sized box over a dark navy backdrop for easy inspection
  const previewStyle = isElectron
    ? { width: '100%', height: '100%' }
    : expanded
      ? {
          width: `${state.settings.expandedSize.width}px`,
          height: `${state.settings.expandedSize.height}px`,
        }
      : {
          width: `${state.settings.compactSize.width}px`,
          height: `${state.settings.compactSize.height}px`,
        };

  return (
    <div
      className={
        isElectron
          ? 'w-screen h-screen p-[2px]'
          : 'min-h-screen w-full bg-[#0a1018] flex items-start justify-center p-6'
      }
    >
      <div style={previewStyle}>
        {expanded ? (
          <ExpandedPanel
            activeCivId={state.activeCivId}
            activeBuildOrderId={state.activeBuildOrder.id}
            customBuildOrders={state.customBuildOrders}
            settings={state.settings}
            hotkeyError={state.hotkeyError}
            onSelectCiv={state.selectCiv}
            onSelectBuildOrder={(order) => state.selectBuildOrder(order)}
            onToggleFavoriteCiv={state.toggleFavoriteCiv}
            onSaveCustomBuildOrder={state.saveCustomBuildOrder}
            onDeleteCustomBuildOrder={state.deleteCustomBuildOrder}
            onUpdateSettings={state.updateSettings}
            onUpdateGameHotkey={state.updateGameHotkey}
            onResetGameHotkeys={state.resetAllGameHotkeys}
            onUpdateOverlayHotkey={state.updateOverlayHotkey}
            onResetOverlayHotkeys={state.resetAllOverlayHotkeys}
            onApplyCompactPreset={handleApplyCompactPreset}
            onResetWindowSizes={handleResetWindowSizes}
            onCollapseToHud={() => setExpanded(false)}
            onQuitApp={handleQuitApp}
            onResizeDelta={handleResizeDelta}
          />
        ) : (
          <CompactHud
            civ={state.activeCiv}
            buildOrder={state.activeBuildOrder}
            stepIndex={state.stepIndex}
            elapsedSeconds={state.elapsedSeconds}
            isRunning={state.isRunning}
            effectiveCadenceSeconds={state.effectiveCadenceSeconds}
            cadenceSecondsLeft={state.cadenceSecondsLeft}
            cadenceProgress={state.cadenceProgress}
            isFlashing={state.isFlashing}
            clickThroughLocked={state.clickThroughLocked}
            settings={state.settings}
            drawerMode={drawerMode}
            onToggleTimer={state.toggleTimer}
            onResetMatch={state.resetMatch}
            onPrevStep={state.prevStep}
            onNextStep={state.nextStep}
            onJumpStep={state.setStepIndex}
            onToggleClickThrough={() => void state.toggleClickThrough()}
            onOpenExpanded={() => {
              setDrawerMode('none');
              setExpanded(true);
            }}
            onToggleDrawer={(mode) => setDrawerMode(mode)}
            onToggleAudio={() =>
              state.updateSettings({ audioEnabled: !state.settings.audioEnabled })
            }
            onHideWindow={handleHideWindow}
            onResizeDelta={handleResizeDelta}
          />
        )}
      </div>
    </div>
  );
}

export default App;
