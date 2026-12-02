import { useEffect, useState } from 'react';
import {
  DEFAULT_GAME_HOTKEYS,
  HOTKEY_CATEGORY_LABELS,
  OVERLAY_HOTKEY_LABELS,
} from '../data/hotkeys';
import type {
  AppSettings,
  HotkeyCategory,
  OverlayHotkeyAction,
} from '../types';
import {
  formatAcceleratorForDisplay,
  keyboardEventToAccelerator,
  keyboardEventToGameKey,
} from '../utils/keyCapture';

interface HotkeySettingsProps {
  settings: AppSettings;
  hotkeyError: string | null;
  onUpdateGameHotkey: (id: string, keyValue: string) => void;
  onResetGameHotkeys: () => void;
  onUpdateOverlayHotkey: (
    action: OverlayHotkeyAction,
    accelerator: string
  ) => Promise<void>;
  onResetOverlayHotkeys: () => Promise<void>;
}

const CATEGORIES: Array<'all' | HotkeyCategory> = [
  'all',
  'general',
  'dark',
  'feudal',
  'castle_imperial',
  'civ_special',
];

export function HotkeySettings({
  settings,
  hotkeyError,
  onUpdateGameHotkey,
  onResetGameHotkeys,
  onUpdateOverlayHotkey,
  onResetOverlayHotkeys,
}: HotkeySettingsProps) {
  const [category, setCategory] = useState<'all' | HotkeyCategory>('all');
  const [search, setSearch] = useState('');
  const [capturingOverlay, setCapturingOverlay] =
    useState<OverlayHotkeyAction | null>(null);
  const [capturingGameId, setCapturingGameId] = useState<string | null>(null);
  const [comboBuffer, setComboBuffer] = useState<string[]>([]);

  useEffect(() => {
    if (!capturingOverlay) return;
    const onKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape') {
        setCapturingOverlay(null);
        return;
      }
      const acc = keyboardEventToAccelerator(e);
      if (!acc) return;
      void onUpdateOverlayHotkey(capturingOverlay, acc);
      setCapturingOverlay(null);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [capturingOverlay, onUpdateOverlayHotkey]);

  useEffect(() => {
    if (!capturingGameId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape') {
        setCapturingGameId(null);
        setComboBuffer([]);
        return;
      }
      if (e.key === 'Enter' && comboBuffer.length > 0) {
        onUpdateGameHotkey(capturingGameId, comboBuffer.join(' → '));
        setCapturingGameId(null);
        setComboBuffer([]);
        return;
      }
      const keyToken = keyboardEventToGameKey(e);
      if (!keyToken) return;
      const next = [...comboBuffer, keyToken];
      if (next.length >= 2) {
        onUpdateGameHotkey(capturingGameId, next.join(' → '));
        setCapturingGameId(null);
        setComboBuffer([]);
      } else {
        setComboBuffer(next);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [capturingGameId, comboBuffer, onUpdateGameHotkey]);

  const filteredGameKeys = DEFAULT_GAME_HOTKEYS.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const activeVal = (
      settings.gameHotkeys[item.id] ?? item.defaultKey
    ).toLowerCase();
    return (
      item.label.toLowerCase().includes(q) ||
      activeVal.includes(q) ||
      (item.note?.toLowerCase().includes(q) ?? false)
    );
  });

  return (
    <div className="h-full overflow-y-auto px-6 py-4 space-y-6">
      {/* Section 1: Overlay Global Hotkeys */}
      <section className="space-y-3">
        <div
          className="flex items-end justify-between pb-3 border-b"
          style={{ borderColor: 'var(--brass-line)' }}
        >
          <div>
            <h2
              className="font-display text-[18px] font-bold"
              style={{ color: 'var(--ivory-100)' }}
            >
              悬浮窗全局热键
            </h2>
            <p className="text-[13px] mt-0.5" style={{ color: 'var(--ivory-300)' }}>
              游戏内直接生效；点击右侧键位框后按下新组合键即可修改
            </p>
          </div>
          <button
            type="button"
            onClick={() => void onResetOverlayHotkeys()}
            className="aoe-btn"
          >
            恢复默认
          </button>
        </div>

        {hotkeyError && (
          <div
            className="px-3 py-2 border text-[13px]"
            style={{
              borderColor: 'rgba(226, 141, 130, 0.5)',
              backgroundColor: 'rgba(66, 20, 22, 0.5)',
              color: '#f2c2bc',
            }}
          >
            {hotkeyError}
          </div>
        )}

        <table className="w-full border-collapse">
          <tbody>
            {(Object.keys(OVERLAY_HOTKEY_LABELS) as OverlayHotkeyAction[]).map(
              (action) => {
                const meta = OVERLAY_HOTKEY_LABELS[action];
                const isCapturing = capturingOverlay === action;
                return (
                  <tr
                    key={action}
                    className="border-b"
                    style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
                  >
                    <td
                      className="py-2.5 pr-4 text-[14px] font-medium w-[200px]"
                      style={{ color: 'var(--ivory-100)' }}
                    >
                      {meta.label}
                    </td>
                    <td
                      className="py-2.5 pr-4 text-[13px]"
                      style={{ color: 'var(--ivory-300)' }}
                    >
                      {meta.desc}
                    </td>
                    <td className="py-2.5 text-right w-[170px]">
                      <button
                        type="button"
                        onClick={() => {
                          setCapturingGameId(null);
                          setCapturingOverlay(isCapturing ? null : action);
                        }}
                        className="aoe-key cursor-pointer"
                        style={{
                          borderColor: isCapturing
                            ? 'var(--brass-400)'
                            : 'rgba(201, 164, 92, 0.55)',
                          backgroundColor: isCapturing
                            ? 'rgba(201, 164, 92, 0.22)'
                            : 'rgba(9, 16, 26, 0.92)',
                        }}
                      >
                        {isCapturing
                          ? '按下新热键 (Esc取消)'
                          : formatAcceleratorForDisplay(
                              settings.overlayHotkeys[action]
                            )}
                      </button>
                    </td>
                  </tr>
                );
              }
            )}
          </tbody>
        </table>
      </section>

      {/* Section 2: In-Game Grid Hotkeys */}
      <section className="space-y-3">
        <div
          className="flex items-end justify-between pb-3 border-b"
          style={{ borderColor: 'var(--brass-line)' }}
        >
          <div>
            <h2
              className="font-display text-[18px] font-bold"
              style={{ color: 'var(--ivory-100)' }}
            >
              游戏内网格键位映射（官方默认 Grid）
            </h2>
            <p className="text-[13px] mt-0.5" style={{ color: 'var(--ivory-300)' }}>
              修改任意键位后，全 25 文明攻略卡片与键位抽屉立即同步更新
            </p>
          </div>
          <button
            type="button"
            onClick={onResetGameHotkeys}
            className="aoe-btn"
          >
            恢复官方默认
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-4 flex-wrap text-[13px]">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="pb-1 border-b-2 cursor-pointer transition-colors"
                  style={{
                    color: active ? 'var(--brass-400)' : 'var(--ivory-300)',
                    borderBottomColor: active
                      ? 'var(--brass-500)'
                      : 'transparent',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {cat === 'all' ? '全部' : HOTKEY_CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索建筑或动作..."
            className="aoe-input w-52 py-1 text-[13px]"
          />
        </div>

        {capturingGameId && (
          <div
            className="px-3 py-2 border text-[13px] flex items-center justify-between"
            style={{
              borderColor: 'var(--brass-500)',
              backgroundColor: 'rgba(201, 164, 92, 0.14)',
              color: 'var(--ivory-100)',
            }}
          >
            <span>
              {comboBuffer.length === 0
                ? '正在录键：按下单键（按 Enter 确认），或连续按两键录入网格组合（如 Q 再按 E）'
                : `已按「${comboBuffer[0]}」—— 再按第二键组成两步键位，或按 Enter 仅保存单键`}
            </span>
            <button
              type="button"
              onClick={() => {
                if (comboBuffer.length > 0) {
                  onUpdateGameHotkey(capturingGameId, comboBuffer.join(' → '));
                }
                setCapturingGameId(null);
                setComboBuffer([]);
              }}
              className="aoe-btn-primary ml-3 py-1 px-2.5 text-[12px]"
            >
              {comboBuffer.length > 0 ? '确认单键' : '取消'}
            </button>
          </div>
        )}

        <table className="w-full border-collapse">
          <thead>
            <tr
              className="border-b text-left text-[12px]"
              style={{
                borderColor: 'var(--brass-line)',
                color: 'var(--brass-400)',
              }}
            >
              <th className="py-2 pr-3 font-medium">动作或建筑</th>
              <th className="py-2 pr-3 font-medium">说明</th>
              <th className="py-2 text-right font-medium w-[196px]">当前键位</th>
            </tr>
          </thead>
          <tbody>
            {filteredGameKeys.map((entry) => {
              const currentVal =
                settings.gameHotkeys[entry.id] ?? entry.defaultKey;
              const isCustomized =
                settings.gameHotkeys[entry.id] !== undefined &&
                settings.gameHotkeys[entry.id] !== entry.defaultKey;
              const isCapturing = capturingGameId === entry.id;

              return (
                <tr
                  key={entry.id}
                  className="border-b"
                  style={{
                    borderColor: 'rgba(201, 164, 92, 0.12)',
                    backgroundColor: isCustomized
                      ? 'rgba(201, 164, 92, 0.06)'
                      : 'transparent',
                  }}
                >
                  <td
                    className="py-2 pr-3 text-[14px]"
                    style={{ color: 'var(--ivory-100)' }}
                  >
                    {entry.label}
                  </td>
                  <td
                    className="py-2 pr-3 text-[13px]"
                    style={{ color: 'var(--ivory-500)' }}
                  >
                    {entry.note ?? ''}
                  </td>
                  <td className="py-2 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <input
                        type="text"
                        value={currentVal}
                        onChange={(e) =>
                          onUpdateGameHotkey(entry.id, e.target.value)
                        }
                        className="aoe-input w-28 py-1 px-2 text-center font-mono-num text-[13px]"
                        style={{ color: 'var(--brass-400)' }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCapturingOverlay(null);
                          if (isCapturing) {
                            setCapturingGameId(null);
                            setComboBuffer([]);
                          } else {
                            setComboBuffer([]);
                            setCapturingGameId(entry.id);
                          }
                        }}
                        className={
                          isCapturing
                            ? 'aoe-btn-primary py-1 px-2 text-[12px]'
                            : 'aoe-btn py-1 px-2 text-[12px]'
                        }
                      >
                        {isCapturing ? '录入中' : '录键'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
