import { Volume2, VolumeX } from 'lucide-react';
import { resolveHotkey } from '../data/hotkeys';
import type { AppSettings, Civilization } from '../types';

interface CadenceBarProps {
  civ: Civilization;
  settings: AppSettings;
  isRunning: boolean;
  secondsLeft: number;
  effectiveSeconds: number;
  progressPercent: number;
  isFlashing: boolean;
  onToggleAudio: () => void;
}

export function CadenceBar({
  civ,
  settings,
  isRunning,
  secondsLeft,
  effectiveSeconds,
  progressPercent,
  isFlashing,
  onToggleAudio,
}: CadenceBarProps) {
  if (!settings.cadenceEnabled && !settings.civMacroTipEnabled) {
    return null;
  }

  const hotkey = civ.cadenceHotkeyRef
    ? resolveHotkey(civ.cadenceHotkeyRef, settings.gameHotkeys)
    : null;

  return (
    <div
      className="px-3.5 py-2 border-b transition-colors shrink-0"
      style={{
        borderColor: 'var(--brass-line)',
        backgroundColor: isFlashing
          ? 'rgba(201, 164, 92, 0.2)'
          : 'rgba(10, 18, 31, 0.92)',
      }}
    >
      {settings.cadenceEnabled && (
        <div>
          <div className="flex items-center justify-between gap-2 text-[12px] mb-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="font-medium truncate"
                style={{ color: 'var(--brass-400)' }}
              >
                {civ.cadenceLabel}
              </span>
              {hotkey && (
                <span className="aoe-key text-[11px]">{hotkey.key}</span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className="font-mono-num font-semibold"
                style={{ color: 'var(--ivory-100)' }}
              >
                {isRunning ? `${secondsLeft}s` : `${effectiveSeconds}s`}
              </span>
              <button
                type="button"
                onClick={onToggleAudio}
                title={settings.audioEnabled ? '点击静音' : '点击开启提示音'}
                className="no-drag inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] border border-transparent hover:border-[rgba(201,164,92,0.4)] transition-colors cursor-pointer"
                style={{
                  color: settings.audioEnabled
                    ? 'var(--brass-400)'
                    : 'var(--ivory-500)',
                }}
              >
                {settings.audioEnabled ? (
                  <>
                    <Volume2 size={12} />
                    <span>有声</span>
                  </>
                ) : (
                  <>
                    <VolumeX size={12} />
                    <span>静音</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            className="h-[3px] w-full overflow-hidden"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${isRunning ? Math.min(100, progressPercent) : 0}%`,
                background: isFlashing
                  ? 'var(--brass-400)'
                  : 'linear-gradient(90deg, #7f6636, #dfc183)',
              }}
            />
          </div>
        </div>
      )}

      {settings.civMacroTipEnabled && civ.macroTip && (
        <div
          className={`text-[12px] leading-snug ${
            settings.cadenceEnabled ? 'mt-2 pt-1.5 border-t' : ''
          }`}
          style={{
            color: 'var(--ivory-300)',
            borderColor: 'rgba(201, 164, 92, 0.14)',
          }}
        >
          {civ.macroTip}
        </div>
      )}
    </div>
  );
}
