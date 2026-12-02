import { contextBridge, ipcRenderer } from 'electron';

type OverlayHotkeyAction =
  | 'toggleTimer'
  | 'nextStep'
  | 'prevStep'
  | 'toggleClickThrough'
  | 'toggleVisibility';

type WindowMode = 'compact' | 'expanded';

contextBridge.exposeInMainWorld('aoe4Overlay', {
  isElectron: true,
  loadData: () => ipcRenderer.invoke('overlay:load-data'),
  saveData: (data: unknown) => ipcRenderer.invoke('overlay:save-data', data),
  setClickThrough: (enabled: boolean) =>
    ipcRenderer.invoke('overlay:set-click-through', enabled),
  setWindowMode: (mode: WindowMode, width: number, height: number) =>
    ipcRenderer.invoke('overlay:set-window-mode', mode, width, height),
  setWindowSize: (width: number, height: number) =>
    ipcRenderer.invoke('overlay:set-window-size', width, height),
  toggleVisibility: () => ipcRenderer.invoke('overlay:toggle-visibility'),
  updateOverlayHotkeys: (hotkeys: Record<OverlayHotkeyAction, string>) =>
    ipcRenderer.invoke('overlay:update-hotkeys', hotkeys),
  onHotkeyAction: (callback: (action: OverlayHotkeyAction) => void) => {
    const listener = (
      _event: Electron.IpcRendererEvent,
      action: OverlayHotkeyAction
    ) => callback(action);
    ipcRenderer.on('overlay:hotkey-action', listener);
    return () => {
      ipcRenderer.removeListener('overlay:hotkey-action', listener);
    };
  },
  onClickThroughChanged: (callback: (locked: boolean) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, locked: boolean) =>
      callback(locked);
    ipcRenderer.on('overlay:click-through-changed', listener);
    return () => {
      ipcRenderer.removeListener('overlay:click-through-changed', listener);
    };
  },
  onWindowResized: (
    callback: (payload: { mode: WindowMode; width: number; height: number }) => void
  ) => {
    const listener = (
      _event: Electron.IpcRendererEvent,
      payload: { mode: WindowMode; width: number; height: number }
    ) => callback(payload);
    ipcRenderer.on('overlay:window-resized', listener);
    return () => {
      ipcRenderer.removeListener('overlay:window-resized', listener);
    };
  },
  openExternalUrl: (url: string) =>
    ipcRenderer.invoke('overlay:open-external-url', url),
  fetchAoE4GuidesList: (civCode: string, orderBy?: string) =>
    ipcRenderer.invoke('overlay:fetch-aoe4guides-list', civCode, orderBy),
  fetchAoE4GuidesBuild: (buildId: string) =>
    ipcRenderer.invoke('overlay:fetch-aoe4guides-build', buildId),
  translateTexts: (texts: string[], targetLang = 'zh-CN') =>
    ipcRenderer.invoke('overlay:translate-texts', texts, targetLang),
  quitApp: () => ipcRenderer.invoke('overlay:quit'),
});
