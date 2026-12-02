import { useState } from 'react';
import { ExternalLink, Power } from 'lucide-react';
import {
  DEFAULT_COMPACT_SIZE,
  DEFAULT_EXPANDED_SIZE,
} from '../hooks/useOverlayState';
import type {
  AppSettings,
  BuildOrder,
  CivId,
  OverlayHotkeyAction,
} from '../types';
import { getAoE4GuidesHomeUrl, openExternalUrl } from '../utils/aoe4guidesApi';
import { playGentleCadenceChime } from '../utils/audio';
import { BuildOrderEditor } from './BuildOrderEditor';
import { BuildOrderSelector } from './BuildOrderSelector';
import { HotkeySettings } from './HotkeySettings';
import { ResizeHandle } from './ResizeHandle';

type ExpandedTab = 'library' | 'hotkeys' | 'settings';

interface ExpandedPanelProps {
  activeCivId: CivId;
  activeBuildOrderId: string;
  customBuildOrders: BuildOrder[];
  settings: AppSettings;
  hotkeyError: string | null;
  onSelectCiv: (civId: CivId) => void;
  onSelectBuildOrder: (order: BuildOrder, enterHud?: boolean) => void;
  onToggleFavoriteCiv: (civId: CivId) => void;
  onSaveCustomBuildOrder: (order: BuildOrder) => void;
  onDeleteCustomBuildOrder: (orderId: string) => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onUpdateGameHotkey: (id: string, keyValue: string) => void;
  onResetGameHotkeys: () => void;
  onUpdateOverlayHotkey: (
    action: OverlayHotkeyAction,
    accelerator: string
  ) => Promise<void>;
  onResetOverlayHotkeys: () => Promise<void>;
  onApplyCompactPreset: (width: number, height: number) => void;
  onResetWindowSizes: () => void;
  onCollapseToHud: () => void;
  onQuitApp: () => void;
  onResizeDelta?: (width: number, height: number, done: boolean) => void;
}

export function ExpandedPanel({
  activeCivId,
  activeBuildOrderId,
  customBuildOrders,
  settings,
  hotkeyError,
  onSelectCiv,
  onSelectBuildOrder,
  onToggleFavoriteCiv,
  onSaveCustomBuildOrder,
  onDeleteCustomBuildOrder,
  onUpdateSettings,
  onUpdateGameHotkey,
  onResetGameHotkeys,
  onUpdateOverlayHotkey,
  onResetOverlayHotkeys,
  onApplyCompactPreset,
  onResetWindowSizes,
  onCollapseToHud,
  onQuitApp,
  onResizeDelta,
}: ExpandedPanelProps) {
  const [tab, setTab] = useState<ExpandedTab>('library');
  const [editorModal, setEditorModal] = useState<{
    open: boolean;
    mode: 'editor' | 'import';
    civId: CivId;
    order?: BuildOrder | null;
  }>({ open: false, mode: 'editor', civId: activeCivId, order: null });

  return (
    <div
      data-resizable-root
      className="aoe-frame w-full h-full flex flex-col overflow-hidden backdrop-blur-md"
      style={{
        backgroundColor: `rgba(14, 24, 40, ${Math.max(settings.opacity, 0.95)})`,
      }}
    >
      {/* Top draggable navigation bar */}
      <header
        className="drag-region px-5 py-3 border-b flex items-center justify-between gap-4 shrink-0"
        style={{
          borderColor: 'var(--brass-line)',
          background:
            'linear-gradient(180deg, rgba(26, 42, 66, 0.96) 0%, rgba(16, 27, 44, 0.96) 100%)',
        }}
      >
        <div className="flex items-baseline gap-6 min-w-0">
          <h1
            className="font-display text-[17px] font-bold tracking-wider shrink-0"
            style={{ color: 'var(--ivory-100)' }}
          >
            AOE4 COPILOT
          </h1>

          <nav className="no-drag flex items-center gap-5">
            {(
              [
                ['library', '攻略库 (25文明)'],
                ['hotkeys', '键位设置'],
                ['settings', '窗口与提醒'],
              ] as const
            ).map(([id, label]) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className="pb-1 text-[14px] border-b-2 cursor-pointer transition-colors whitespace-nowrap"
                  style={{
                    color: active ? 'var(--brass-400)' : 'var(--ivory-300)',
                    borderBottomColor: active
                      ? 'var(--brass-500)'
                      : 'transparent',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="no-drag flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => void openExternalUrl(getAoE4GuidesHomeUrl())}
            className="inline-flex items-center gap-1 text-[13px] cursor-pointer hover:underline whitespace-nowrap"
            style={{ color: 'var(--link-sky)' }}
          >
            <span>AoE4Guides 官网</span>
            <ExternalLink size={12} />
          </button>

          <button
            type="button"
            onClick={onCollapseToHud}
            className="aoe-btn-primary"
          >
            收起悬浮窗
          </button>

          <button
            type="button"
            onClick={onQuitApp}
            title="退出程序"
            className="w-8 h-8 inline-flex items-center justify-center border border-transparent hover:border-[rgba(226,141,130,0.45)] cursor-pointer transition-colors"
            style={{ color: 'var(--ivory-300)' }}
          >
            <Power size={14} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 min-h-0 no-drag">
        {tab === 'library' && (
          <BuildOrderSelector
            activeCivId={activeCivId}
            activeBuildOrderId={activeBuildOrderId}
            customBuildOrders={customBuildOrders}
            settings={settings}
            onSelectCiv={onSelectCiv}
            onSelectBuildOrder={(order, enterHud) => {
              onSelectBuildOrder(order, enterHud);
              if (enterHud) onCollapseToHud();
            }}
            onToggleFavoriteCiv={onToggleFavoriteCiv}
            onCreateNew={(civId) =>
              setEditorModal({ open: true, mode: 'editor', civId, order: null })
            }
            onEditOrder={(order) =>
              setEditorModal({
                open: true,
                mode: 'editor',
                civId: order.civId,
                order,
              })
            }
            onDuplicateOrder={(order) =>
              setEditorModal({
                open: true,
                mode: 'editor',
                civId: order.civId,
                order: {
                  ...order,
                  id: `custom-${Date.now()}`,
                  title: `${order.title} (微调)`,
                  isCustom: true,
                },
              })
            }
            onDeleteOrder={onDeleteCustomBuildOrder}
            onImportCommunityOrder={(order, enterHud) => {
              onSaveCustomBuildOrder(order);
              if (enterHud) onCollapseToHud();
            }}
            onUpdateCustomOrder={(order) => onSaveCustomBuildOrder(order)}
            onChangeImportLanguage={(lang) =>
              onUpdateSettings({ importLanguage: lang })
            }
            onOpenImporter={() =>
              setEditorModal({
                open: true,
                mode: 'import',
                civId: activeCivId,
                order: null,
              })
            }
          />
        )}

        {tab === 'hotkeys' && (
          <HotkeySettings
            settings={settings}
            hotkeyError={hotkeyError}
            onUpdateGameHotkey={onUpdateGameHotkey}
            onResetGameHotkeys={onResetGameHotkeys}
            onUpdateOverlayHotkey={onUpdateOverlayHotkey}
            onResetOverlayHotkeys={onResetOverlayHotkeys}
          />
        )}

        {tab === 'settings' && (
          <div className="h-full overflow-y-auto px-6 py-4 space-y-6">
            {/* Window sizing & scaling */}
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
                    悬浮窗尺寸与外观
                  </h2>
                  <p
                    className="text-[13px] mt-0.5"
                    style={{ color: 'var(--ivory-300)' }}
                  >
                    可直接拖拽窗口四边或右下角自由调整大小，紧凑态与展开态各自记住尺寸
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onResetWindowSizes}
                  className="aoe-btn"
                >
                  恢复默认尺寸
                </button>
              </div>

              <table className="w-full border-collapse">
                <tbody>
                  <tr
                    className="border-b"
                    style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
                  >
                    <td
                      className="py-3 pr-4 text-[14px] w-[200px]"
                      style={{ color: 'var(--ivory-100)' }}
                    >
                      紧凑悬浮窗快捷宽度
                    </td>
                    <td
                      className="py-3 pr-4 text-[13px] font-mono-num"
                      style={{ color: 'var(--ivory-300)' }}
                    >
                      当前 {settings.compactSize.width} × {settings.compactSize.height}
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-1.5">
                        {[
                          { label: '窄 310px', w: 310, h: 450 },
                          {
                            label: '标准 368px',
                            w: DEFAULT_COMPACT_SIZE.width,
                            h: DEFAULT_COMPACT_SIZE.height,
                          },
                          { label: '宽 436px', w: 436, h: 520 },
                        ].map((preset) => {
                          const active =
                            Math.abs(settings.compactSize.width - preset.w) < 8;
                          return (
                            <button
                              key={preset.w}
                              type="button"
                              onClick={() =>
                                onApplyCompactPreset(preset.w, preset.h)
                              }
                              className={
                                active
                                  ? 'aoe-btn-primary py-1 px-2.5 text-[12px]'
                                  : 'aoe-btn py-1 px-2.5 text-[12px]'
                              }
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>

                  <tr
                    className="border-b"
                    style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
                  >
                    <td
                      className="py-3 pr-4 text-[14px]"
                      style={{ color: 'var(--ivory-100)' }}
                    >
                      悬浮窗文字缩放
                    </td>
                    <td
                      className="py-3 pr-4 text-[13px]"
                      style={{ color: 'var(--ivory-300)' }}
                    >
                      适配 1080p / 2K / 4K 显示器或副屏视距
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-1.5">
                        {([0.9, 1, 1.15] as const).map((scale) => (
                          <button
                            key={scale}
                            type="button"
                            onClick={() => onUpdateSettings({ uiScale: scale })}
                            className={
                              settings.uiScale === scale
                                ? 'aoe-btn-primary py-1 px-2.5 text-[12px]'
                                : 'aoe-btn py-1 px-2.5 text-[12px]'
                            }
                          >
                            {Math.round(scale * 100)}%
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>

                  <tr
                    className="border-b"
                    style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
                  >
                    <td
                      className="py-3 pr-4 text-[14px]"
                      style={{ color: 'var(--ivory-100)' }}
                    >
                      背景不透明度
                    </td>
                    <td
                      className="py-3 pr-4 text-[13px] font-mono-num"
                      style={{ color: 'var(--ivory-300)' }}
                    >
                      {Math.round(settings.opacity * 100)}%（当前展开态{' '}
                      {settings.expandedSize.width} ×{' '}
                      {settings.expandedSize.height}，默认{' '}
                      {DEFAULT_EXPANDED_SIZE.width} ×{' '}
                      {DEFAULT_EXPANDED_SIZE.height}）
                    </td>
                    <td className="py-3 text-right w-[220px]">
                      <input
                        type="range"
                        min={0.55}
                        max={0.98}
                        step={0.02}
                        value={settings.opacity}
                        onChange={(e) =>
                          onUpdateSettings({ opacity: Number(e.target.value) })
                        }
                        className="w-44 accent-[#c9a45c]"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>

            {/* Cadence & Audio */}
            <section className="space-y-3">
              <div
                className="pb-3 border-b"
                style={{ borderColor: 'var(--brass-line)' }}
              >
                <h2
                  className="font-display text-[18px] font-bold"
                  style={{ color: 'var(--ivory-100)' }}
                >
                  防断农节奏与提示音
                </h2>
                <p
                  className="text-[13px] mt-0.5"
                  style={{ color: 'var(--ivory-300)' }}
                >
                  维京自动切为长屋上限检查，其余文明按造农周期提醒；提示音默认关闭
                </p>
              </div>

              <table className="w-full border-collapse">
                <tbody>
                  {(
                    [
                      [
                        '启用节拍提醒条',
                        '对局计时启动后按文明周期倒数',
                        'cadenceEnabled',
                      ],
                      [
                        '显示文明运营提示',
                        '例如朱子提醒命官监督收税、苏格兰提醒高地牛与鱼塘',
                        'civMacroTipEnabled',
                      ],
                      [
                        '视觉黄铜轻闪',
                        '周期归零时边框轻闪一次，余光即可感知',
                        'visualFlashEnabled',
                      ],
                      [
                        '开启音频提示音',
                        '默认静音，不影响语音开黑',
                        'audioEnabled',
                      ],
                    ] as const
                  ).map(([label, desc, key]) => (
                    <tr
                      key={key}
                      className="border-b"
                      style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
                    >
                      <td
                        className="py-2.5 pr-4 text-[14px] w-[200px]"
                        style={{ color: 'var(--ivory-100)' }}
                      >
                        {label}
                      </td>
                      <td
                        className="py-2.5 pr-4 text-[13px]"
                        style={{ color: 'var(--ivory-300)' }}
                      >
                        {desc}
                      </td>
                      <td className="py-2.5 text-right">
                        <input
                          type="checkbox"
                          checked={settings[key]}
                          onChange={(e) =>
                            onUpdateSettings({ [key]: e.target.checked })
                          }
                          className="w-4 h-4 accent-[#c9a45c] cursor-pointer"
                        />
                      </td>
                    </tr>
                  ))}

                  <tr
                    className="border-b"
                    style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
                  >
                    <td
                      className="py-2.5 pr-4 text-[14px]"
                      style={{ color: 'var(--ivory-100)' }}
                    >
                      提示音量
                    </td>
                    <td className="py-2.5 pr-4">
                      <input
                        type="range"
                        min={0.05}
                        max={1}
                        step={0.05}
                        value={settings.audioVolume}
                        onChange={(e) =>
                          onUpdateSettings({
                            audioVolume: Number(e.target.value),
                          })
                        }
                        className="w-56 accent-[#c9a45c]"
                      />
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          playGentleCadenceChime(settings.audioVolume)
                        }
                        className="aoe-btn py-1 px-2.5 text-[12px]"
                      >
                        试听 ({Math.round(settings.audioVolume * 100)}%)
                      </button>
                    </td>
                  </tr>

                  <tr
                    className="border-b"
                    style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
                  >
                    <td
                      className="py-2.5 pr-4 text-[14px]"
                      style={{ color: 'var(--ivory-100)' }}
                    >
                      周期秒数
                    </td>
                    <td
                      className="py-2.5 pr-4 text-[13px]"
                      style={{ color: 'var(--ivory-300)' }}
                    >
                      留空按文明自动匹配（常规 20s / 法兰西 18s / 龙骑士 24s / 维京长屋 60s）
                    </td>
                    <td className="py-2.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateSettings({ cadenceCustomSeconds: null })
                          }
                          className={
                            settings.cadenceCustomSeconds === null
                              ? 'aoe-btn-primary py-1 px-2.5 text-[12px]'
                              : 'aoe-btn py-1 px-2.5 text-[12px]'
                          }
                        >
                          自动
                        </button>
                        <input
                          type="number"
                          min={5}
                          max={180}
                          placeholder="秒"
                          value={settings.cadenceCustomSeconds ?? ''}
                          onChange={(e) => {
                            const raw = e.target.value;
                            onUpdateSettings({
                              cadenceCustomSeconds:
                                raw === ''
                                  ? null
                                  : Math.max(5, Number(raw) || 20),
                            });
                          }}
                          className="aoe-input w-16 py-1 px-2 text-center font-mono-num text-[12px]"
                        />
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>

              <div
                className="pt-2 text-[12px] flex items-center justify-between"
                style={{ color: 'var(--ivory-500)' }}
              >
                <span>
                  游戏视频设置请使用「无边框窗口模式 (Borderless Fullscreen)」以保持置顶显示。
                </span>
                <span>仅本地运行，不读取游戏内存或模拟按键。</span>
              </div>
            </section>
          </div>
        )}
      </div>

      {editorModal.open && (
        <BuildOrderEditor
          initialMode={editorModal.mode}
          initialCivId={editorModal.civId}
          editingOrder={editorModal.order}
          importLanguage={settings.importLanguage}
          onChangeImportLanguage={(lang) =>
            onUpdateSettings({ importLanguage: lang })
          }
          onSave={(order) => onSaveCustomBuildOrder(order)}
          onClose={() => setEditorModal((prev) => ({ ...prev, open: false }))}
        />
      )}

      <ResizeHandle onResizeDelta={onResizeDelta} />
    </div>
  );
}
