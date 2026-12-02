import { X } from 'lucide-react';
import { UNIT_COUNTERS } from '../data/counters';
import { DEFAULT_GAME_HOTKEYS, resolveHotkey } from '../data/hotkeys';
import type { AppSettings, Civilization } from '../types';

export type CheatDrawerMode = 'none' | 'hotkeys' | 'counters';

interface CheatDrawersProps {
  mode: CheatDrawerMode;
  civ: Civilization;
  settings: AppSettings;
  onClose: () => void;
}

const QUICK_HOTKEY_IDS = [
  'select_tc',
  'train_villager',
  'idle_villager',
  'select_all_military_bld',
  'select_all_eco_bld',
  'select_all_tech_bld',
  'attack_move',
  'seek_shelter',
  'return_to_work',
  'build_house',
  'build_mill',
  'build_lumber_camp',
  'build_mining_camp',
  'build_barracks',
  'build_archery_range',
  'build_stable',
  'build_blacksmith',
  'build_tc',
];

export function CheatDrawers({
  mode,
  civ,
  settings,
  onClose,
}: CheatDrawersProps) {
  if (mode === 'none') return null;

  const civSpecialKeys = DEFAULT_GAME_HOTKEYS.filter((k) =>
    k.civIds?.includes(civ.id)
  );

  const quickKeys = QUICK_HOTKEY_IDS.map((id) =>
    DEFAULT_GAME_HOTKEYS.find((k) => k.id === id)
  ).filter((k): k is NonNullable<typeof k> => Boolean(k));

  return (
    <div
      className="no-drag border-t px-3.5 py-2.5 max-h-[240px] overflow-y-auto shrink-0"
      style={{
        borderColor: 'var(--brass-strong)',
        backgroundColor: 'rgba(9, 15, 25, 0.98)',
      }}
    >
      <div
        className="flex items-center justify-between pb-2 mb-2 border-b"
        style={{ borderColor: 'rgba(201, 164, 92, 0.22)' }}
      >
        <span
          className="text-[12px] font-semibold"
          style={{ color: 'var(--brass-400)' }}
        >
          {mode === 'hotkeys'
            ? `常用快捷键（${civ.name}）`
            : `兵种克制（${civ.name}）`}
        </span>
        <button
          type="button"
          onClick={onClose}
          title="收起"
          className="p-0.5 cursor-pointer transition-colors"
          style={{ color: 'var(--ivory-300)' }}
        >
          <X size={14} />
        </button>
      </div>

      {mode === 'hotkeys' && (
        <div className="space-y-3">
          {civSpecialKeys.length > 0 && (
            <div>
              <div
                className="text-[11px] mb-1"
                style={{ color: 'var(--brass-500)' }}
              >
                {civ.name} 专属
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {civSpecialKeys.map((entry) => {
                  const keyStr =
                    settings.gameHotkeys[entry.id] ?? entry.defaultKey;
                  return (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-2 py-1 border-b text-[12px]"
                      style={{ borderColor: 'rgba(201, 164, 92, 0.14)' }}
                    >
                      <span
                        className="truncate"
                        style={{ color: 'var(--ivory-100)' }}
                      >
                        {entry.label}
                      </span>
                      <span className="aoe-key text-[11px]">{keyStr}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <div
              className="text-[11px] mb-1"
              style={{ color: 'var(--ivory-500)' }}
            >
              通用高频与建造
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {quickKeys.map((entry) => {
                const keyStr =
                  settings.gameHotkeys[entry.id] ?? entry.defaultKey;
                return (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-2 py-1 border-b text-[12px]"
                    style={{ borderColor: 'rgba(201, 164, 92, 0.12)' }}
                  >
                    <span
                      className="truncate"
                      style={{ color: 'var(--ivory-300)' }}
                    >
                      {entry.label}
                    </span>
                    <span className="aoe-key text-[11px]">{keyStr}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {mode === 'counters' && (
        <div className="space-y-2">
          <div
            className="text-[12px] pb-2 border-b"
            style={{
              color: 'var(--ivory-300)',
              borderColor: 'rgba(201, 164, 92, 0.16)',
            }}
          >
            <span style={{ color: 'var(--brass-400)' }}>主力兵种：</span>
            {civ.coreUnits.join(' / ')}
          </div>

          <div>
            {UNIT_COUNTERS.map((rule) => {
              const hk = rule.hotkeyRef
                ? resolveHotkey(rule.hotkeyRef, settings.gameHotkeys)
                : null;
              return (
                <div
                  key={rule.enemy}
                  className="py-1.5 border-b text-[12px]"
                  style={{ borderColor: 'rgba(201, 164, 92, 0.12)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span style={{ color: 'var(--crimson)' }}>
                      敌：{rule.enemy}
                    </span>
                    <span
                      className="font-semibold flex items-center gap-1.5 shrink-0"
                      style={{ color: 'var(--delta-up)' }}
                    >
                      <span>克：{rule.counter}</span>
                      {hk && <span className="aoe-key text-[11px]">{hk.key}</span>}
                    </span>
                  </div>
                  <div
                    className="text-[11px] mt-0.5"
                    style={{ color: 'var(--ivory-500)' }}
                  >
                    {rule.tip}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
