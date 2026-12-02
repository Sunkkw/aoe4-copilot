import type { ReactNode } from 'react';
import {
  EyeOff,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Unlock,
} from 'lucide-react';
import { formatAgeLabel } from '../data/aoe4guidesImporter';
import { resolveHotkey } from '../data/hotkeys';
import type { AppSettings, BuildOrder, Civilization } from '../types';
import { formatAcceleratorForDisplay } from '../utils/keyCapture';
import { CadenceBar } from './CadenceBar';
import { CheatDrawers, type CheatDrawerMode } from './CheatDrawers';
import { ResizeHandle } from './ResizeHandle';
import { FoodIcon, GoldIcon, StoneIcon, WoodIcon } from './ResourceIcons';

interface CompactHudProps {
  civ: Civilization;
  buildOrder: BuildOrder;
  stepIndex: number;
  elapsedSeconds: number;
  isRunning: boolean;
  effectiveCadenceSeconds: number;
  cadenceSecondsLeft: number;
  cadenceProgress: number;
  isFlashing: boolean;
  clickThroughLocked: boolean;
  settings: AppSettings;
  drawerMode: CheatDrawerMode;
  onToggleTimer: () => void;
  onResetMatch: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onJumpStep: (index: number) => void;
  onToggleClickThrough: () => void;
  onOpenExpanded: () => void;
  onToggleDrawer: (mode: CheatDrawerMode) => void;
  onToggleAudio: () => void;
  onHideWindow: () => void;
  onResizeDelta?: (width: number, height: number, done: boolean) => void;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function ResourceCell({
  icon,
  label,
  value,
  delta,
}: {
  icon: ReactNode;
  label: string;
  value: number;
  delta: number;
}) {
  return (
    <div
      className="py-2 px-1 flex items-center justify-center gap-1.5 border-r last:border-r-0 font-mono-num"
      style={{ borderColor: 'rgba(201, 164, 92, 0.16)' }}
      title={`${label}分配农民`}
    >
      {icon}
      <span
        className="text-[15px] font-semibold leading-none"
        style={{
          color: value === 0 ? 'var(--ivory-500)' : 'var(--ivory-100)',
        }}
      >
        {value}
      </span>
      {delta !== 0 && (
        <span
          className="text-[11px] font-semibold leading-none"
          style={{
            color: delta > 0 ? 'var(--delta-up)' : 'var(--delta-down)',
          }}
        >
          {delta > 0 ? `+${delta}` : delta}
        </span>
      )}
    </div>
  );
}

export function CompactHud({
  civ,
  buildOrder,
  stepIndex,
  elapsedSeconds,
  isRunning,
  effectiveCadenceSeconds,
  cadenceSecondsLeft,
  cadenceProgress,
  isFlashing,
  clickThroughLocked,
  settings,
  drawerMode,
  onToggleTimer,
  onResetMatch,
  onPrevStep,
  onNextStep,
  onJumpStep,
  onToggleClickThrough,
  onOpenExpanded,
  onToggleDrawer,
  onToggleAudio,
  onHideWindow,
  onResizeDelta,
}: CompactHudProps) {
  const step = buildOrder.steps[stepIndex] ?? buildOrder.steps[0];
  const prevStep = stepIndex > 0 ? buildOrder.steps[stepIndex - 1] : null;
  const nextStep =
    stepIndex < buildOrder.steps.length - 1
      ? buildOrder.steps[stepIndex + 1]
      : null;

  const deltas = {
    food: prevStep ? step.villagers.food - prevStep.villagers.food : 0,
    wood: prevStep ? step.villagers.wood - prevStep.villagers.wood : 0,
    gold: prevStep ? step.villagers.gold - prevStep.villagers.gold : 0,
    stone: prevStep ? step.villagers.stone - prevStep.villagers.stone : 0,
  };

  return (
    <div
      data-resizable-root
      className={`aoe-frame w-full h-full flex flex-col overflow-hidden backdrop-blur-md ${
        isFlashing ? 'cadence-flash' : ''
      }`}
      style={{
        backgroundColor: `rgba(14, 24, 40, ${settings.opacity})`,
        zoom: settings.uiScale,
      }}
    >
      {/* Top draggable header */}
      <div
        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 border-b shrink-0 ${
          clickThroughLocked ? '' : 'drag-region'
        }`}
        style={{
          borderColor: 'var(--brass-line)',
          background:
            'linear-gradient(180deg, rgba(26, 42, 66, 0.94) 0%, rgba(16, 27, 44, 0.95) 100%)',
        }}
      >
        <button
          type="button"
          onClick={onOpenExpanded}
          title="展开攻略库切换文明"
          className="no-drag flex items-center gap-2.5 min-w-0 text-left cursor-pointer hover:opacity-90"
        >
          <span
            className="w-[4px] h-[18px] shrink-0"
            style={{
              backgroundColor: civ.accent,
              boxShadow: '0 0 0 1px rgba(201, 164, 92, 0.45)',
            }}
          />
          <span
            className="font-display text-[15px] font-bold truncate"
            style={{ color: 'var(--ivory-100)' }}
          >
            {civ.name}
          </span>
        </button>

        <div className="no-drag flex items-center gap-1.5 shrink-0">
          <span
            className="font-mono-num text-[14px] font-semibold px-2 py-0.5 border"
            style={{
              color: 'var(--brass-400)',
              backgroundColor: 'rgba(8, 14, 24, 0.88)',
              borderColor: 'var(--brass-line)',
            }}
          >
            {formatClock(elapsedSeconds)}
          </span>
          <button
            type="button"
            onClick={onToggleTimer}
            title={`开始/暂停 (${formatAcceleratorForDisplay(settings.overlayHotkeys.toggleTimer)})`}
            className="w-7 h-7 inline-flex items-center justify-center border border-transparent hover:border-[rgba(201,164,92,0.45)] hover:bg-[rgba(201,164,92,0.12)] transition-colors cursor-pointer"
            style={{
              color: isRunning ? 'var(--brass-400)' : 'var(--delta-up)',
            }}
          >
            {isRunning ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button
            type="button"
            onClick={onResetMatch}
            title="重置计时与步骤"
            className="w-7 h-7 inline-flex items-center justify-center border border-transparent hover:border-[rgba(201,164,92,0.45)] hover:bg-[rgba(201,164,92,0.12)] transition-colors cursor-pointer"
            style={{ color: 'var(--ivory-300)' }}
          >
            <RotateCcw size={13} />
          </button>
          <button
            type="button"
            onClick={onToggleClickThrough}
            title={`锁定/解锁穿透 (${formatAcceleratorForDisplay(settings.overlayHotkeys.toggleClickThrough)})`}
            className="w-7 h-7 inline-flex items-center justify-center border border-transparent hover:border-[rgba(201,164,92,0.45)] hover:bg-[rgba(201,164,92,0.12)] transition-colors cursor-pointer"
            style={{
              color: clickThroughLocked ? 'var(--crimson)' : 'var(--ivory-300)',
            }}
          >
            {clickThroughLocked ? <Lock size={13} /> : <Unlock size={13} />}
          </button>
          <button
            type="button"
            onClick={onOpenExpanded}
            title="展开管理面板"
            className="w-7 h-7 inline-flex items-center justify-center border border-transparent hover:border-[rgba(201,164,92,0.45)] hover:bg-[rgba(201,164,92,0.12)] transition-colors cursor-pointer"
            style={{ color: 'var(--ivory-300)' }}
          >
            <Settings size={13} />
          </button>
          <button
            type="button"
            onClick={onHideWindow}
            title={`隐藏悬浮窗 (${formatAcceleratorForDisplay(settings.overlayHotkeys.toggleVisibility)})`}
            className="w-7 h-7 inline-flex items-center justify-center border border-transparent hover:border-[rgba(201,164,92,0.45)] hover:bg-[rgba(201,164,92,0.12)] transition-colors cursor-pointer"
            style={{ color: 'var(--ivory-300)' }}
          >
            <EyeOff size={13} />
          </button>
        </div>
      </div>

      {/* Click-through locked notice */}
      {clickThroughLocked && (
        <div
          className="px-3.5 py-1 border-b text-[12px] flex items-center justify-between shrink-0"
          style={{
            backgroundColor: 'rgba(66, 20, 22, 0.72)',
            borderColor: 'rgba(226, 141, 130, 0.4)',
            color: '#f2c2bc',
          }}
        >
          <span>穿透已锁定（游戏操作不误触）</span>
          <span className="font-mono-num">
            {formatAcceleratorForDisplay(settings.overlayHotkeys.toggleClickThrough)} 解锁
          </span>
        </div>
      )}

      {/* Civ-aware cadence strip */}
      <CadenceBar
        civ={civ}
        settings={settings}
        isRunning={isRunning}
        secondsLeft={cadenceSecondsLeft}
        effectiveSeconds={effectiveCadenceSeconds}
        progressPercent={cadenceProgress}
        isFlashing={isFlashing}
        onToggleAudio={onToggleAudio}
      />

      {/* Native-order 4-resource bar (custom monochrome SVG silhouettes) */}
      {step && (
        <div
          className="grid grid-cols-4 border-b shrink-0"
          style={{
            backgroundColor: 'rgba(9, 15, 26, 0.88)',
            borderColor: 'var(--brass-line)',
          }}
        >
          {step.villagers.food +
            step.villagers.wood +
            step.villagers.gold +
            step.villagers.stone ===
          0 ? (
            <div
              className="col-span-4 py-1.5 px-3 text-center text-[12px]"
              style={{ color: 'var(--ivory-500)' }}
            >
              本步未指定固定配农（沿用上步并按局势动态补农）
            </div>
          ) : (
            <>
              <ResourceCell
                icon={<FoodIcon size={15} color="#dfc183" />}
                label="食物"
                value={step.villagers.food}
                delta={deltas.food}
              />
              <ResourceCell
                icon={<WoodIcon size={15} color="#dfc183" />}
                label="木材"
                value={step.villagers.wood}
                delta={deltas.wood}
              />
              <ResourceCell
                icon={<GoldIcon size={15} color="#dfc183" />}
                label="黄金"
                value={step.villagers.gold}
                delta={deltas.gold}
              />
              <ResourceCell
                icon={
                  <StoneIcon
                    size={15}
                    color={step.villagers.stone > 0 ? '#dfc183' : '#8993a3'}
                  />
                }
                label="石料"
                value={step.villagers.stone}
                delta={deltas.stone}
              />
            </>
          )}
        </div>
      )}

      {/* Scrollable active step region — adapts cleanly to any resized height/width */}
      {step && (
        <div className="flex-1 min-h-0 overflow-y-auto px-3.5 py-2.5 no-drag">
          {/* Brass diamond phase divider */}
          <div
            className="flex items-center gap-2 text-[12px] mb-1.5"
            style={{ color: 'var(--brass-400)' }}
          >
            <span className="font-semibold shrink-0">
              {formatAgeLabel(step.age, buildOrder.language)}
            </span>
            <span
              className="w-[5px] h-[5px] rotate-45 shrink-0"
              style={{ backgroundColor: 'var(--brass-500)' }}
            />
            <span className="font-mono-num shrink-0">{step.time}</span>
            <span
              className="flex-1 h-[1px]"
              style={{ backgroundColor: 'var(--brass-line)' }}
            />
            {step.villagerHint && (
              <span
                className="shrink-0"
                style={{ color: 'var(--ivory-300)' }}
              >
                {step.villagerHint}
              </span>
            )}
          </div>

          <div
            className="text-[12px] mb-2 truncate"
            style={{ color: 'var(--ivory-500)' }}
          >
            {buildOrder.title}
          </div>

          {/* Hairline-separated action rows (Zero nested cards!) */}
          <ul className="divide-y" style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}>
            {step.actions.map((action, i) => (
              <li
                key={i}
                className="py-2.5 first:pt-1 flex items-start justify-between gap-3"
                style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
              >
                <div
                  className="text-[14px] leading-[1.6]"
                  style={{ color: 'var(--ivory-100)' }}
                >
                  {action.text}
                </div>
                {action.refs && action.refs.length > 0 && (
                  <div className="flex flex-col items-end gap-1 shrink-0 pt-0.5">
                    {action.refs.map((refId) => {
                      const resolved = resolveHotkey(
                        refId,
                        settings.gameHotkeys
                      );
                      if (!resolved) return null;
                      const shortLabel = resolved.label.replace(/\s*\([^)]*\)/g, '');
                      return (
                        <span key={refId} className="aoe-key">
                          {shortLabel} {resolved.key}
                        </span>
                      );
                    })}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {step.note && (
            <div
              className="mt-2 pt-2 border-t border-dashed text-[12px] leading-relaxed"
              style={{
                borderColor: 'rgba(201, 164, 92, 0.24)',
                color: 'var(--ivory-300)',
              }}
            >
              {step.note}
            </div>
          )}
        </div>
      )}

      {/* Next step single-line preview */}
      <div
        className="px-3.5 py-2 border-t text-[12px] truncate shrink-0"
        style={{
          backgroundColor: 'rgba(8, 14, 24, 0.92)',
          borderColor: 'var(--brass-line)',
          color: 'var(--ivory-300)',
        }}
      >
        {nextStep ? (
          <>
            <strong
              className="font-semibold mr-2"
              style={{ color: 'var(--brass-400)' }}
            >
              {buildOrder.language === 'en' ? 'Next' : '下步'}
            </strong>
            <span>
              {formatAgeLabel(nextStep.age, buildOrder.language)} {nextStep.time}
              {buildOrder.language === 'en' ? ': ' : '：'}
              {nextStep.actions[0]?.text}
            </span>
          </>
        ) : (
          <span style={{ color: 'var(--delta-up)' }}>
            已到最后一步，保持不断农并按兵种克制持续推进
          </span>
        )}
      </div>

      {/* Collapsible quick drawers */}
      <CheatDrawers
        mode={drawerMode}
        civ={civ}
        settings={settings}
        onClose={() => onToggleDrawer('none')}
      />

      {/* Interactive step progress jump bar for long 10-20 step build orders */}
      {buildOrder.steps.length > 1 && (
        <div
          className="no-drag px-3.5 py-1.5 border-t flex items-center gap-[3px] shrink-0"
          style={{
            backgroundColor: 'rgba(10, 17, 29, 0.94)',
            borderColor: 'rgba(201, 164, 92, 0.2)',
          }}
          title="点击任意刻度直接跳至对应步骤"
        >
          {buildOrder.steps.map((s, idx) => {
            const isCurrent = idx === stepIndex;
            const isPassed = idx < stepIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onJumpStep(idx)}
                title={
                  buildOrder.language === 'en'
                    ? `Step ${idx + 1} · ${formatAgeLabel(s.age, 'en')} · ${s.time}`
                    : `第 ${idx + 1} 步 · ${s.age} · ${s.time}`
                }
                className="flex-1 h-[6px] cursor-pointer transition-all"
                style={{
                  backgroundColor: isCurrent
                    ? '#dfc183'
                    : isPassed
                      ? 'rgba(201, 164, 92, 0.55)'
                      : 'rgba(255, 255, 255, 0.12)',
                }}
              />
            );
          })}
        </div>
      )}

      {/* Footer nav + resize grip */}
      <div
        className="no-drag px-3.5 py-2 border-t flex items-center justify-between gap-2 shrink-0 relative"
        style={{
          backgroundColor: 'rgba(16, 26, 42, 0.96)',
          borderColor: 'var(--brass-line)',
        }}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevStep}
            disabled={stepIndex <= 0}
            title={`上一步 (${formatAcceleratorForDisplay(settings.overlayHotkeys.prevStep)})`}
            className="aoe-btn text-[13px] py-1 px-2.5"
          >
            上步
          </button>
          <span
            className="font-mono-num text-[13px] px-1"
            style={{ color: 'var(--brass-400)' }}
          >
            {stepIndex + 1} / {buildOrder.steps.length}
          </span>
          <button
            type="button"
            onClick={onNextStep}
            disabled={stepIndex >= buildOrder.steps.length - 1}
            title={`下一步 (${formatAcceleratorForDisplay(settings.overlayHotkeys.nextStep)})`}
            className="aoe-btn text-[13px] py-1 px-2.5"
          >
            下步
          </button>
        </div>

        <div className="flex items-center gap-3 pr-3.5">
          <button
            type="button"
            onClick={() =>
              onToggleDrawer(drawerMode === 'hotkeys' ? 'none' : 'hotkeys')
            }
            className="text-[13px] cursor-pointer transition-colors"
            style={{
              color:
                drawerMode === 'hotkeys'
                  ? 'var(--brass-400)'
                  : 'var(--ivory-300)',
              textDecoration: drawerMode === 'hotkeys' ? 'underline' : 'none',
              textUnderlineOffset: '4px',
            }}
          >
            键位
          </button>
          <button
            type="button"
            onClick={() =>
              onToggleDrawer(drawerMode === 'counters' ? 'none' : 'counters')
            }
            className="text-[13px] cursor-pointer transition-colors"
            style={{
              color:
                drawerMode === 'counters'
                  ? 'var(--brass-400)'
                  : 'var(--ivory-300)',
              textDecoration: drawerMode === 'counters' ? 'underline' : 'none',
              textUnderlineOffset: '4px',
            }}
          >
            克制
          </button>
        </div>
      </div>

      {/* Interactive edges & brass corner resize grip */}
      <ResizeHandle disabled={clickThroughLocked} onResizeDelta={onResizeDelta} />
    </div>
  );
}
