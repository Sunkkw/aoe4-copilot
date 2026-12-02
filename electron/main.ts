import {
  app,
  BrowserWindow,
  globalShortcut,
  ipcMain,
  Menu,
  nativeImage,
  screen,
  shell,
  Tray,
} from 'electron';
import * as fs from 'fs';
import * as path from 'path';

type OverlayHotkeyAction =
  | 'toggleTimer'
  | 'nextStep'
  | 'prevStep'
  | 'toggleClickThrough'
  | 'toggleVisibility';

type OverlayHotkeyMap = Record<OverlayHotkeyAction, string>;
type WindowMode = 'compact' | 'expanded';

const DEFAULT_HOTKEYS: OverlayHotkeyMap = {
  toggleTimer: 'Alt+S',
  nextStep: 'Alt+Right',
  prevStep: 'Alt+Left',
  toggleClickThrough: 'Alt+L',
  toggleVisibility: 'Alt+H',
};

const MODE_CONSTRAINTS: Record<
  WindowMode,
  { minW: number; minH: number; maxW: number; maxH: number; defW: number; defH: number }
> = {
  compact: { minW: 290, minH: 260, maxW: 640, maxH: 880, defW: 368, defH: 480 },
  expanded: { minW: 680, minH: 480, maxW: 1320, maxH: 980, defW: 880, defH: 640 },
};

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let clickThroughLocked = false;
let currentMode: WindowMode = 'compact';
let currentHotkeys: OverlayHotkeyMap = { ...DEFAULT_HOTKEYS };
let suppressResizeEmit = false;

function getDataFilePath(): string {
  return path.join(app.getPath('userData'), 'aoe4-copilot-data.json');
}

function readPersistedData(): Record<string, unknown> | null {
  try {
    const filePath = getDataFilePath();
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function writePersistedData(data: unknown): boolean {
  try {
    const filePath = getDataFilePath();
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Failed to save persisted data:', err);
    return false;
  }
}

function loadAppIcon(size: number): Electron.NativeImage {
  const iconPath = path.join(__dirname, '../build/icon.png');
  if (fs.existsSync(iconPath)) {
    const img = nativeImage.createFromPath(iconPath);
    if (!img.isEmpty()) {
      return img.resize({ width: size, height: size, quality: 'best' });
    }
  }
  return createShieldIcon(size);
}

function createShieldIcon(size = 32): Electron.NativeImage {
  // Crisp BGRA bitmap: midnight navy shield with antique brass trim & center heraldic ridge
  const buf = Buffer.alloc(size * size * 4);
  const half = (size - 1) / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const nx = Math.abs(x - half) / half; // 0..1
      const ny = y / (size - 1); // 0..1

      // Classic kite/heater shield silhouette
      const maxWidth =
        ny < 0.08 || ny > 0.94
          ? -1
          : ny < 0.56
            ? 0.82
            : Math.max(0, 0.82 * (1 - Math.pow((ny - 0.56) / 0.38, 1.35)));

      const inside = maxWidth > 0 && nx <= maxWidth;
      const isOuterBorder =
        inside && (ny <= 0.17 || ny >= 0.88 || maxWidth - nx <= 0.14);
      const isCrossbar =
        inside &&
        !isOuterBorder &&
        ((nx <= 0.09 && ny >= 0.26 && ny <= 0.78) ||
          (ny >= 0.42 && ny <= 0.52 && nx <= 0.42));

      if (!inside) {
        buf[idx] = 0;
        buf[idx + 1] = 0;
        buf[idx + 2] = 0;
        buf[idx + 3] = 0;
      } else if (isOuterBorder || isCrossbar) {
        // Antique Brass #c9a45c in BGRA
        buf[idx] = 0x5c;
        buf[idx + 1] = 0xa4;
        buf[idx + 2] = 0xc9;
        buf[idx + 3] = 0xff;
      } else {
        // Midnight Navy #0e1828 in BGRA
        buf[idx] = 0x28;
        buf[idx + 1] = 0x18;
        buf[idx + 2] = 0x0e;
        buf[idx + 3] = 0xff;
      }
    }
  }
  return nativeImage.createFromBitmap(buf, { width: size, height: size });
}

function clampAndSetWindowBounds(
  mode: WindowMode,
  width: number,
  height: number
): { width: number; height: number } {
  const limits = MODE_CONSTRAINTS[mode];
  if (!mainWindow || mainWindow.isDestroyed()) {
    return { width: limits.defW, height: limits.defH };
  }

  const bounds = mainWindow.getBounds();
  const display = screen.getDisplayMatching(bounds);
  const area = display.workArea;

  const clampedW = Math.min(
    Math.max(Math.round(width), limits.minW),
    Math.min(limits.maxW, area.width - 16)
  );
  const clampedH = Math.min(
    Math.max(Math.round(height), limits.minH),
    Math.min(limits.maxH, area.height - 16)
  );

  let nextX = bounds.x;
  let nextY = bounds.y;
  if (nextX + clampedW > area.x + area.width) {
    nextX = Math.max(area.x + 8, area.x + area.width - clampedW - 8);
  }
  if (nextY + clampedH > area.y + area.height) {
    nextY = Math.max(area.y + 8, area.y + area.height - clampedH - 8);
  }

  suppressResizeEmit = true;
  mainWindow.setMinimumSize(limits.minW, limits.minH);
  mainWindow.setMaximumSize(
    Math.min(limits.maxW, area.width - 16),
    Math.min(limits.maxH, area.height - 16)
  );
  mainWindow.setBounds({
    x: nextX,
    y: nextY,
    width: clampedW,
    height: clampedH,
  });
  setTimeout(() => {
    suppressResizeEmit = false;
  }, 60);

  return { width: clampedW, height: clampedH };
}

function setClickThroughState(enabled: boolean): boolean {
  clickThroughLocked = enabled;
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (enabled) {
      mainWindow.setIgnoreMouseEvents(true, { forward: true });
      mainWindow.setResizable(false);
    } else {
      mainWindow.setIgnoreMouseEvents(false);
      mainWindow.setResizable(true);
    }
    mainWindow.webContents.send('overlay:click-through-changed', enabled);
  }
  refreshTrayMenu();
  return clickThroughLocked;
}

function toggleWindowVisibility(): void {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isVisible()) {
    mainWindow.hide();
  } else {
    mainWindow.showInactive();
    mainWindow.setAlwaysOnTop(true, 'screen-saver');
  }
  refreshTrayMenu();
}

function registerOverlayHotkeys(hotkeys: OverlayHotkeyMap): {
  ok: boolean;
  failed: string[];
} {
  globalShortcut.unregisterAll();
  currentHotkeys = { ...hotkeys };
  const failed: string[] = [];

  const entries: Array<[OverlayHotkeyAction, string]> = [
    ['toggleTimer', hotkeys.toggleTimer],
    ['nextStep', hotkeys.nextStep],
    ['prevStep', hotkeys.prevStep],
    ['toggleClickThrough', hotkeys.toggleClickThrough],
    ['toggleVisibility', hotkeys.toggleVisibility],
  ];

  for (const [action, accelerator] of entries) {
    if (!accelerator || !accelerator.trim()) continue;
    try {
      const success = globalShortcut.register(accelerator, () => {
        if (action === 'toggleClickThrough') {
          setClickThroughState(!clickThroughLocked);
          return;
        }
        if (action === 'toggleVisibility') {
          toggleWindowVisibility();
          return;
        }
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send('overlay:hotkey-action', action);
        }
      });
      if (!success) {
        failed.push(`${action}:${accelerator}`);
      }
    } catch {
      failed.push(`${action}:${accelerator}`);
    }
  }

  refreshTrayMenu();
  return { ok: failed.length === 0, failed };
}

function refreshTrayMenu(): void {
  if (!tray) return;
  const isVisible = mainWindow ? mainWindow.isVisible() : false;
  const menu = Menu.buildFromTemplate([
    {
      label: 'AoE4 Copilot',
      enabled: false,
    },
    { type: 'separator' },
    {
      label: `${isVisible ? '隐藏悬浮窗' : '显示悬浮窗'} (${currentHotkeys.toggleVisibility})`,
      click: () => toggleWindowVisibility(),
    },
    {
      label: `${clickThroughLocked ? '解锁窗口拖拽与缩放' : '锁定鼠标穿透'} (${currentHotkeys.toggleClickThrough})`,
      click: () => setClickThroughState(!clickThroughLocked),
    },
    {
      label: '重置悬浮窗位置与默认尺寸',
      click: () => {
        if (!mainWindow || mainWindow.isDestroyed()) return;
        const primary = screen.getPrimaryDisplay().workArea;
        const limits = MODE_CONSTRAINTS[currentMode];
        setClickThroughState(false);
        mainWindow.setPosition(primary.x + 20, primary.y + 20);
        const next = clampAndSetWindowBounds(currentMode, limits.defW, limits.defH);
        mainWindow.webContents.send('overlay:window-resized', {
          mode: currentMode,
          ...next,
        });
        if (!mainWindow.isVisible()) mainWindow.show();
      },
    },
    { type: 'separator' },
    {
      label: '退出 AoE4 Copilot',
      click: () => app.quit(),
    },
  ]);
  tray.setContextMenu(menu);
}

function createOverlayWindow(): void {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { x, y } = primaryDisplay.workArea;

  const saved = readPersistedData() as {
    settings?: {
      compactSize?: { width: number; height: number };
    };
  } | null;

  const initW = saved?.settings?.compactSize?.width ?? MODE_CONSTRAINTS.compact.defW;
  const initH = saved?.settings?.compactSize?.height ?? MODE_CONSTRAINTS.compact.defH;

  mainWindow = new BrowserWindow({
    width: Math.max(MODE_CONSTRAINTS.compact.minW, Math.min(initW, MODE_CONSTRAINTS.compact.maxW)),
    height: Math.max(MODE_CONSTRAINTS.compact.minH, Math.min(initH, MODE_CONSTRAINTS.compact.maxH)),
    minWidth: MODE_CONSTRAINTS.compact.minW,
    minHeight: MODE_CONSTRAINTS.compact.minH,
    maxWidth: MODE_CONSTRAINTS.compact.maxW,
    maxHeight: MODE_CONSTRAINTS.compact.maxH,
    x: x + 20,
    y: y + 20,
    icon: loadAppIcon(64),
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    alwaysOnTop: true,
    resizable: true,
    fullscreenable: false,
    hasShadow: false,
    skipTaskbar: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.setAlwaysOnTop(true, 'screen-saver');
  try {
    mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  } catch {
    // Some Windows builds ignore setVisibleOnAllWorkspaces
  }

  let resizeTimer: NodeJS.Timeout | null = null;
  mainWindow.on('resize', () => {
    if (suppressResizeEmit || !mainWindow || mainWindow.isDestroyed()) return;
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!mainWindow || mainWindow.isDestroyed()) return;
      const [width, height] = mainWindow.getSize();
      mainWindow.webContents.send('overlay:window-resized', {
        mode: currentMode,
        width,
        height,
      });
    }, 120);
  });

  const isDev = !app.isPackaged;
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function setupIpc(): void {
  ipcMain.handle('overlay:load-data', () => {
    return readPersistedData();
  });

  ipcMain.handle('overlay:save-data', (_event, data: unknown) => {
    return writePersistedData(data);
  });

  ipcMain.handle('overlay:set-click-through', (_event, enabled: boolean) => {
    return setClickThroughState(enabled);
  });

  ipcMain.handle('overlay:toggle-visibility', () => {
    toggleWindowVisibility();
  });

  ipcMain.handle(
    'overlay:set-window-mode',
    (_event, mode: WindowMode, width: number, height: number) => {
      currentMode = mode;
      return clampAndSetWindowBounds(mode, width, height);
    }
  );

  ipcMain.handle(
    'overlay:set-window-size',
    (_event, width: number, height: number) => {
      return clampAndSetWindowBounds(currentMode, width, height);
    }
  );

  ipcMain.handle(
    'overlay:update-hotkeys',
    (_event, hotkeys: OverlayHotkeyMap) => {
      return registerOverlayHotkeys(hotkeys);
    }
  );

  ipcMain.handle('overlay:open-external-url', async (_event, url: string) => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return false;
      }
      await shell.openExternal(parsed.toString());
      return true;
    } catch {
      return false;
    }
  });

  const AOE4GUIDES_DIRECT_HOST =
    'https://aoe4-guides-api-7h2vti5ckq-ey.a.run.app';
  const apiCache = new Map<string, { ts: number; data: unknown }>();

  // Persistent on-disk translation cache (v2: AoE4 placeholder-protected glossary format)
  const TRANSLATE_CACHE_VERSION = 2;
  const TRANSLATE_CACHE_MAX = 4000;
  const translateCachePath = path.join(
    app.getPath('userData'),
    'aoe4-translate-cache.json'
  );
  const translateCache = new Map<string, string>();
  let translateCacheLoaded = false;
  let translateCacheSaveTimer: NodeJS.Timeout | null = null;

  function ensureTranslateCacheLoaded(): void {
    if (translateCacheLoaded) return;
    translateCacheLoaded = true;
    try {
      if (!fs.existsSync(translateCachePath)) return;
      const raw = fs.readFileSync(translateCachePath, 'utf-8');
      const parsed = JSON.parse(raw) as {
        version?: number;
        entries?: Record<string, string>;
      };
      // Drop stale v1 cache entries automatically when glossary pipeline upgrades
      if (parsed?.version !== TRANSLATE_CACHE_VERSION || !parsed.entries) {
        return;
      }
      for (const [k, v] of Object.entries(parsed.entries)) {
        if (typeof v === 'string' && v.trim()) {
          translateCache.set(k, v);
        }
      }
    } catch {
      // Ignore corrupt cache file and start fresh
    }
  }

  function flushTranslateCacheNow(): void {
    if (translateCacheSaveTimer) {
      clearTimeout(translateCacheSaveTimer);
      translateCacheSaveTimer = null;
    }
    try {
      // Cap cache size (keep most recent entries)
      while (translateCache.size > TRANSLATE_CACHE_MAX) {
        const oldestKey = translateCache.keys().next().value;
        if (!oldestKey) break;
        translateCache.delete(oldestKey);
      }
      fs.mkdirSync(path.dirname(translateCachePath), { recursive: true });
      const payload = {
        version: TRANSLATE_CACHE_VERSION,
        entries: Object.fromEntries(translateCache.entries()),
      };
      fs.writeFileSync(translateCachePath, JSON.stringify(payload), 'utf-8');
    } catch (err) {
      console.error('Failed to persist translate cache:', err);
    }
  }

  function setTranslateCacheEntry(key: string, value: string): void {
    if (translateCache.has(key)) {
      translateCache.delete(key);
    }
    translateCache.set(key, value);
    if (translateCacheSaveTimer) clearTimeout(translateCacheSaveTimer);
    translateCacheSaveTimer = setTimeout(() => {
      flushTranslateCacheNow();
    }, 300);
  }

  app.on('will-quit', () => {
    if (translateCacheSaveTimer) {
      flushTranslateCacheNow();
    }
  });

  async function fetchWithTimeout(
    url: string,
    init?: RequestInit,
    timeoutMs = 9000
  ): Promise<Response> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...init, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  function looksUntranslatedToZh(src: string, out: string): boolean {
    const cleanSrc = src.replace(/AOE\s*\d{2}/gi, ' ');
    const cleanOut = out.replace(/AOE\s*\d{2}/gi, ' ');
    const srcLatin = (cleanSrc.match(/[a-zA-Z]{2,}/g) ?? []).length;
    if (srcLatin < 2) return false;
    const outCjk = (cleanOut.match(/[\u4e00-\u9fff]/g) ?? []).length;
    const outLatinWords = (cleanOut.match(/[a-zA-Z]{3,}/g) ?? []).length;
    if (outCjk === 0 && outLatinWords >= 2) return true;
    return outLatinWords >= 3 && outLatinWords * 2 > outCjk;
  }

  async function googleTranslateSingle(
    text: string,
    targetLang: string
  ): Promise<string | null> {
    const form = new URLSearchParams();
    form.set('q', text);
    const res = await fetchWithTimeout(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: form.toString(),
      },
      7500
    );
    if (!res.ok) return null;
    const data = (await res.json()) as unknown[];
    if (!Array.isArray(data) || !Array.isArray(data[0])) return null;
    return (data[0] as Array<[string]>).map((seg) => seg[0] ?? '').join('').trim();
  }

  async function myMemoryTranslateSingle(
    text: string,
    targetLang: string
  ): Promise<string | null> {
    const pair = `en|${targetLang}`;
    const url = `https://api.mymemory.translated.net/get?langpair=${encodeURIComponent(pair)}&q=${encodeURIComponent(text.slice(0, 480))}`;
    const res = await fetchWithTimeout(url, { headers: { Accept: 'application/json' } }, 8500);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      responseStatus?: number;
      responseData?: { translatedText?: string };
    };
    const out = data?.responseData?.translatedText?.trim();
    if (!out || out.toUpperCase().startsWith('MYMEMORY WARNING')) return null;
    return out;
  }

  async function translateTextsWithFallback(
    rawTexts: string[],
    targetLang: string
  ): Promise<{
    ok: boolean;
    translations?: string[];
    provider?: string;
    error?: string;
  }> {
    ensureTranslateCacheLoaded();
    const sanitized = rawTexts.map((t) =>
      String(t ?? '').replace(/[\r\n]+/g, ' ').trim()
    );
    const results = new Array<string>(sanitized.length);
    const missingIndices: number[] = [];

    for (let i = 0; i < sanitized.length; i++) {
      const line = sanitized[i];
      if (!line) {
        results[i] = '';
        continue;
      }
      const cacheKey = `${targetLang}::${line}`;
      const hit = translateCache.get(cacheKey);
      if (hit) {
        results[i] = hit;
      } else {
        missingIndices.push(i);
      }
    }

    if (missingIndices.length === 0) {
      return { ok: true, translations: results, provider: 'cache' };
    }

    // 1. Try Google GTX batched POST (chunks of up to 7 lines / 900 chars)
    let googleFailed = false;
    const chunks: number[][] = [];
    let currentChunk: number[] = [];
    let currentLen = 0;

    for (const idx of missingIndices) {
      const len = sanitized[idx].length;
      if (
        currentChunk.length >= 7 ||
        (currentChunk.length > 0 && currentLen + len > 900)
      ) {
        chunks.push(currentChunk);
        currentChunk = [];
        currentLen = 0;
      }
      currentChunk.push(idx);
      currentLen += len + 1;
    }
    if (currentChunk.length > 0) chunks.push(currentChunk);

    try {
      for (const chunk of chunks) {
        const joined = chunk.map((i) => sanitized[i]).join('\n');
        const translatedBlock = await googleTranslateSingle(joined, targetLang);
        if (!translatedBlock) {
          googleFailed = true;
          break;
        }
        const splitLines = translatedBlock.split(/\r?\n/);
        const exactCount = splitLines.length === chunk.length;

        for (let k = 0; k < chunk.length; k++) {
          const origIdx = chunk[k];
          const srcLine = sanitized[origIdx];
          let outLine = exactCount ? (splitLines[k] ?? '').trim() : '';

          if (
            !outLine ||
            (targetLang.startsWith('zh') && looksUntranslatedToZh(srcLine, outLine))
          ) {
            const retried = await googleTranslateSingle(srcLine, targetLang);
            if (retried) outLine = retried;
          }

          if (outLine) {
            results[origIdx] = outLine;
            setTranslateCacheEntry(`${targetLang}::${srcLine}`, outLine);
          }
        }
      }
    } catch {
      googleFailed = true;
    }

    // Fill any remaining untranslated lines with MyMemory fallback (works directly in China)
    const stillMissing = missingIndices.filter((i) => !results[i]);
    if (stillMissing.length === 0 && !googleFailed) {
      return { ok: true, translations: results, provider: 'google' };
    }

    let myMemoryHits = 0;
    const concurrency = 3;
    for (let cursor = 0; cursor < stillMissing.length; cursor += concurrency) {
      const slice = stillMissing.slice(cursor, cursor + concurrency);
      await Promise.all(
        slice.map(async (origIdx) => {
          const srcLine = sanitized[origIdx];
          try {
            const outLine = await myMemoryTranslateSingle(srcLine, targetLang);
            if (outLine) {
              results[origIdx] = outLine;
              setTranslateCacheEntry(`${targetLang}::${srcLine}`, outLine);
              myMemoryHits++;
            }
          } catch {
            // Keep empty to detect failure below
          }
        })
      );
    }

    const translatedCount = missingIndices.filter((i) => Boolean(results[i])).length;
    if (translatedCount === 0) {
      return {
        ok: false,
        error: '在线翻译服务暂不可达，请检查网络连接',
      };
    }

    // Fill any isolated failed line with source so array shape stays aligned
    for (let i = 0; i < sanitized.length; i++) {
      if (!results[i]) results[i] = sanitized[i];
    }

    return {
      ok: true,
      translations: results,
      provider: myMemoryHits > 0 && googleFailed ? 'mymemory' : 'google',
    };
  }

  ipcMain.handle(
    'overlay:translate-texts',
    async (_event, texts: string[], targetLang = 'zh-CN') => {
      if (!Array.isArray(texts) || texts.length === 0) {
        return { ok: true, translations: [] };
      }
      return translateTextsWithFallback(texts, targetLang);
    }
  );

  ipcMain.handle(
    'overlay:fetch-aoe4guides-list',
    async (_event, civCode: string, orderBy = 'score') => {
      const safeCiv = encodeURIComponent(civCode.toUpperCase());
      const safeOrder = encodeURIComponent(orderBy);
      const url = `${AOE4GUIDES_DIRECT_HOST}/builds?civ=${safeCiv}&orderBy=${safeOrder}`;
      const cached = apiCache.get(url);
      if (cached && Date.now() - cached.ts < 5 * 60 * 1000) {
        return { ok: true, data: cached.data };
      }
      try {
        const res = await fetch(url, {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) {
          return { ok: false, error: `AoE4Guides 返回状态码 ${res.status}` };
        }
        const data = await res.json();
        apiCache.set(url, { ts: Date.now(), data });
        return { ok: true, data };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : '网络请求失败',
        };
      }
    }
  );

  ipcMain.handle(
    'overlay:fetch-aoe4guides-build',
    async (_event, buildId: string) => {
      const cleanId = buildId.trim().replace(/[^a-zA-Z0-9_-]/g, '');
      if (!cleanId) return { ok: false, error: '无效的攻略 ID' };
      const url = `https://aoe4guides.com/api/builds/${cleanId}?overlay=true`;
      const cached = apiCache.get(url);
      if (cached && Date.now() - cached.ts < 10 * 60 * 1000) {
        return { ok: true, data: cached.data };
      }
      try {
        const res = await fetch(url, {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) {
          return { ok: false, error: `拉取攻略失败 (${res.status})` };
        }
        const data = await res.json();
        apiCache.set(url, { ts: Date.now(), data });
        return { ok: true, data };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : '网络请求失败',
        };
      }
    }
  );

  ipcMain.handle('overlay:quit', () => {
    app.quit();
  });
}

const gotSingleInstanceLock = app.requestSingleInstanceLock();

if (!gotSingleInstanceLock) {
  app.quit();
} else {
  if (process.platform === 'win32') {
    app.setAppUserModelId('com.aoe4.copilot');
  }

  app.on('second-instance', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (!mainWindow.isVisible()) mainWindow.show();
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.setAlwaysOnTop(true, 'screen-saver');
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    setupIpc();
    createOverlayWindow();

    tray = new Tray(loadAppIcon(process.platform === 'darwin' ? 16 : 32));
    tray.setToolTip('AoE4 Copilot — 帝国时代4 悬浮助手');
    if (process.platform === 'win32') {
      tray.on('click', () => toggleWindowVisibility());
    }
    tray.on('double-click', () => toggleWindowVisibility());

    const saved = readPersistedData() as {
      settings?: { overlayHotkeys?: OverlayHotkeyMap };
    } | null;
    const initialHotkeys = saved?.settings?.overlayHotkeys ?? DEFAULT_HOTKEYS;
    registerOverlayHotkeys(initialHotkeys);

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createOverlayWindow();
      }
    });
  });
}

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
