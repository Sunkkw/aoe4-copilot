import { useState } from 'react';
import { ExternalLink, Loader2, Plus, Trash2, X } from 'lucide-react';
import {
  importAoE4GuidesBuild,
  importBuildOrderFromJson,
  translateBuildOrderToChinese,
} from '../data/aoe4guidesImporter';
import { CIVILIZATIONS } from '../data/civilizations';
import { DEFAULT_GAME_HOTKEYS } from '../data/hotkeys';
import type {
  AgePhase,
  BuildLanguage,
  BuildOrder,
  BuildStep,
  CivId,
} from '../types';
import {
  extractAoE4GuidesBuildId,
  fetchAoE4GuidesSingleBuild,
  getAoE4GuidesBuildUrl,
  openExternalUrl,
} from '../utils/aoe4guidesApi';
import { FoodIcon, GoldIcon, StoneIcon, WoodIcon } from './ResourceIcons';

interface BuildOrderEditorProps {
  initialMode: 'editor' | 'import';
  initialCivId: CivId;
  editingOrder?: BuildOrder | null;
  importLanguage: BuildLanguage;
  onChangeImportLanguage: (lang: BuildLanguage) => void;
  onSave: (order: BuildOrder) => void;
  onClose: () => void;
}

const AGE_OPTIONS: AgePhase[] = [
  '黑暗时代',
  '升封建',
  '封建时代',
  '升城堡',
  '城堡时代',
  '帝王时代',
];

const COMMON_REF_CHIPS = [
  'train_villager',
  'build_house',
  'build_mill',
  'build_lumber_camp',
  'build_mining_camp',
  'build_landmark',
  'build_barracks',
  'build_archery_range',
  'build_stable',
  'build_blacksmith',
  'build_tc',
  'build_longhouse',
  'build_tower_house',
  'scots_fishpond',
  'zhuxi_supervise',
  'train_zhugenu',
];

function createBlankStep(index: number): BuildStep {
  return {
    id: `step-${Date.now()}-${index}`,
    age: index === 0 ? '黑暗时代' : '封建时代',
    time: index === 0 ? '0:00' : `约 ${index * 2}:00`,
    villagerHint: '',
    villagers: { food: 6, wood: 0, gold: 0, stone: 0 },
    actions: [{ text: '', refs: [] }],
  };
}

export function BuildOrderEditor({
  initialMode,
  initialCivId,
  editingOrder,
  importLanguage,
  onChangeImportLanguage,
  onSave,
  onClose,
}: BuildOrderEditorProps) {
  const [mode, setMode] = useState<'editor' | 'import'>(initialMode);

  const [civId, setCivId] = useState<CivId>(editingOrder?.civId ?? initialCivId);
  const [title, setTitle] = useState(editingOrder?.title ?? '');
  const [styleTag, setStyleTag] = useState(editingOrder?.styleTag ?? '自定义流程');
  const [difficulty, setDifficulty] = useState<'简单' | '中等' | '进阶'>(
    editingOrder?.difficulty ?? '简单'
  );
  const [summary, setSummary] = useState(editingOrder?.summary ?? '');
  const [sourceUrl, setSourceUrl] = useState(editingOrder?.sourceUrl ?? '');
  const [orderLanguage, setOrderLanguage] = useState<BuildLanguage>(
    editingOrder?.language ?? 'zh'
  );
  const [steps, setSteps] = useState<BuildStep[]>(
    editingOrder?.steps?.length
      ? editingOrder.steps.map((s) => ({
          ...s,
          villagers: { ...s.villagers },
          actions: s.actions.map((a) => ({ ...a, refs: [...(a.refs ?? [])] })),
        }))
      : [createBlankStep(0), createBlankStep(1)]
  );

  const [urlInput, setUrlInput] = useState('');
  const [urlLoading, setUrlLoading] = useState(false);
  const [jsonLoading, setJsonLoading] = useState(false);
  const [editorTranslating, setEditorTranslating] = useState(false);
  const [rawJson, setRawJson] = useState('');
  const [importError, setImportError] = useState<string | null>(null);

  const updateStep = (idx: number, patch: Partial<BuildStep>) => {
    setSteps((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, ...patch } : s))
    );
  };

  const toggleStepRef = (stepIdx: number, refId: string) => {
    setSteps((prev) =>
      prev.map((s, i) => {
        if (i !== stepIdx) return s;
        const first = s.actions[0] ?? { text: '', refs: [] };
        const currentRefs = first.refs ?? [];
        const exists = currentRefs.includes(refId);
        const nextRefs = exists
          ? currentRefs.filter((r) => r !== refId)
          : [...currentRefs, refId];
        const nextActions = [
          { ...first, refs: nextRefs },
          ...s.actions.slice(1),
        ];
        return { ...s, actions: nextActions };
      })
    );
  };

  const handleVisualSave = () => {
    const cleanSteps = steps
      .map((s, idx) => ({
        ...s,
        id: s.id || `step-${idx + 1}`,
        actions: s.actions
          .map((a) => ({ ...a, text: a.text.trim() }))
          .filter((a) => a.text.length > 0),
      }))
      .filter((s) => s.actions.length > 0);

    if (!title.trim() || cleanSteps.length === 0) return;

    onSave({
      id: editingOrder?.isCustom ? editingOrder.id : `custom-${Date.now()}`,
      civId,
      title: title.trim(),
      styleTag: styleTag.trim() || '自定义',
      difficulty,
      summary: summary.trim() || '自定义开局流程',
      sourceUrl: sourceUrl.trim() || undefined,
      author: editingOrder?.author,
      season: editingOrder?.season,
      language: orderLanguage,
      steps: cleanSteps,
      isCustom: true,
    });
    onClose();
  };

  const handleTranslateEditorToZh = async () => {
    setEditorTranslating(true);
    const res = await translateBuildOrderToChinese({
      id: editingOrder?.id ?? 'temp',
      civId,
      title: title.trim() || '自定义攻略',
      styleTag,
      difficulty,
      summary,
      steps,
      language: orderLanguage,
    });
    setEditorTranslating(false);
    if (res.ok && res.order) {
      setTitle(res.order.title);
      setSummary(res.order.summary);
      setSteps(res.order.steps);
      setOrderLanguage('zh');
    }
  };

  const handleImportFromUrl = async () => {
    const buildId = extractAoE4GuidesBuildId(urlInput);
    if (!buildId) {
      setImportError(
        '请输入有效的 AoE4Guides 攻略链接，例如 https://aoe4guides.com/builds/9UNixlhUDJXE1Dzm6ZJt'
      );
      return;
    }
    setUrlLoading(true);
    setImportError(null);
    const res = await fetchAoE4GuidesSingleBuild(buildId);
    if (!res.ok || !res.data) {
      setUrlLoading(false);
      setImportError(res.error ?? '拉取攻略失败，请检查链接或网络');
      return;
    }
    const parsed = await importAoE4GuidesBuild(res.data, civId, {
      sourceUrl: getAoE4GuidesBuildUrl(buildId),
      language: importLanguage,
    });
    setUrlLoading(false);
    if (parsed.error || !parsed.order) {
      setImportError(parsed.error ?? '解析失败');
      return;
    }
    onSave(parsed.order);
    onClose();
  };

  const handleImportJsonSubmit = async () => {
    setJsonLoading(true);
    setImportError(null);
    const res = await importBuildOrderFromJson(rawJson, civId, importLanguage);
    setJsonLoading(false);
    if (res.error || !res.order) {
      setImportError(res.error ?? '解析失败');
      return;
    }
    setImportError(null);
    onSave(res.order);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 no-drag">
      <div
        className="aoe-frame w-full max-w-[700px] max-h-[90%] flex flex-col overflow-hidden"
        style={{ backgroundColor: '#0d1726' }}
      >
        {/* Header */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between"
          style={{
            borderColor: 'var(--brass-line)',
            backgroundColor: '#132034',
          }}
        >
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setMode('editor')}
              className="pb-1 text-[14px] border-b-2 cursor-pointer"
              style={{
                color: mode === 'editor' ? 'var(--brass-400)' : 'var(--ivory-300)',
                borderBottomColor:
                  mode === 'editor' ? 'var(--brass-500)' : 'transparent',
                fontWeight: mode === 'editor' ? 600 : 400,
              }}
            >
              编辑攻略步骤
            </button>
            <button
              type="button"
              onClick={() => setMode('import')}
              className="pb-1 text-[14px] border-b-2 cursor-pointer"
              style={{
                color: mode === 'import' ? 'var(--brass-400)' : 'var(--ivory-300)',
                borderBottomColor:
                  mode === 'import' ? 'var(--brass-500)' : 'transparent',
                fontWeight: mode === 'import' ? 600 : 400,
              }}
            >
              从链接或 JSON 导入
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 cursor-pointer"
            style={{ color: 'var(--ivory-300)' }}
          >
            <X size={16} />
          </button>
        </div>

        {mode === 'import' ? (
          <div className="p-5 flex-1 flex flex-col gap-4 overflow-y-auto">
            {/* Import language switcher */}
            <div
              className="flex items-center justify-between gap-3 pb-3 border-b"
              style={{ borderColor: 'rgba(201, 164, 92, 0.2)' }}
            >
              <div>
                <div
                  className="text-[13px] font-semibold"
                  style={{ color: 'var(--ivory-100)' }}
                >
                  导入后的攻略语言
                </div>
                <div
                  className="text-[12px]"
                  style={{ color: 'var(--ivory-500)' }}
                >
                  纯中文整句翻译并校准 AoE4 术语，或保留纯英文原版，不再中英混排
                </div>
              </div>
              <div
                className="inline-flex items-center border text-[12px] shrink-0"
                style={{ borderColor: 'var(--brass-line)' }}
              >
                {(
                  [
                    ['zh', '纯中文翻译'],
                    ['en', '纯英文原版'],
                  ] as const
                ).map(([lang, label]) => {
                  const active = importLanguage === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => onChangeImportLanguage(lang)}
                      className="px-3 py-1.5 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: active
                          ? 'var(--brass-500)'
                          : 'rgba(8, 13, 22, 0.88)',
                        color: active ? '#0b1320' : 'var(--ivory-300)',
                        fontWeight: active ? 700 : 400,
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="pb-4 border-b space-y-2.5"
              style={{ borderColor: 'var(--brass-line)' }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[14px] font-semibold"
                  style={{ color: 'var(--brass-400)' }}
                >
                  粘贴 AoE4Guides 攻略链接直接导入
                </span>
                <button
                  type="button"
                  onClick={() => void openExternalUrl('https://aoe4guides.com/')}
                  className="inline-flex items-center gap-1 text-[12px] cursor-pointer hover:underline"
                  style={{ color: 'var(--link-sky)' }}
                >
                  <span>打开 aoe4guides.com</span>
                  <ExternalLink size={11} />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://aoe4guides.com/builds/9UNixlhUDJXE1Dzm6ZJt"
                  className="aoe-input flex-1"
                />
                <button
                  type="button"
                  disabled={!urlInput.trim() || urlLoading}
                  onClick={() => void handleImportFromUrl()}
                  className="aoe-btn-primary inline-flex items-center gap-1.5"
                >
                  {urlLoading && <Loader2 size={13} className="animate-spin" />}
                  <span>
                    {urlLoading
                      ? importLanguage === 'zh'
                        ? '翻译中...'
                        : '拉取中...'
                      : '拉取导入'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span
                className="text-[13px] font-medium"
                style={{ color: 'var(--ivory-300)' }}
              >
                或粘贴 Overlay JSON 文本
              </span>
              <div className="flex items-center gap-2 text-[12px]">
                <label style={{ color: 'var(--ivory-500)' }}>默认文明</label>
                <select
                  value={civId}
                  onChange={(e) => setCivId(e.target.value as CivId)}
                  className="aoe-input py-1 px-2 text-[12px]"
                >
                  {CIVILIZATIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.aoe4GuidesCode})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <textarea
              value={rawJson}
              onChange={(e) => setRawJson(e.target.value)}
              placeholder='粘贴 JSON 内容，例如 {"name": "Fast Castle", "civilization": "Vikings", "build_order": [...]}'
              className="aoe-input flex-1 min-h-[150px] font-mono-num text-[12px]"
            />

            {importError && (
              <div
                className="px-3 py-2 border text-[13px]"
                style={{
                  borderColor: 'rgba(226, 141, 130, 0.5)',
                  backgroundColor: 'rgba(66, 20, 22, 0.55)',
                  color: '#f2c2bc',
                }}
              >
                {importError}
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button type="button" onClick={onClose} className="aoe-btn">
                取消
              </button>
              <button
                type="button"
                onClick={() => void handleImportJsonSubmit()}
                disabled={!rawJson.trim() || jsonLoading}
                className="aoe-btn-primary inline-flex items-center gap-1.5"
              >
                {jsonLoading && <Loader2 size={13} className="animate-spin" />}
                <span>
                  {jsonLoading
                    ? importLanguage === 'zh'
                      ? '翻译并导入...'
                      : '解析中...'
                    : '解析 JSON 并导入'}
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-5 flex-1 flex flex-col gap-3.5 overflow-y-auto">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label
                  className="block text-[12px] mb-1"
                  style={{ color: 'var(--ivory-300)' }}
                >
                  所属文明
                </label>
                <select
                  value={civId}
                  onChange={(e) => setCivId(e.target.value as CivId)}
                  className="aoe-input w-full"
                >
                  {CIVILIZATIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-2">
                <label
                  className="block text-[12px] mb-1"
                  style={{ color: 'var(--ivory-300)' }}
                >
                  攻略名称
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例如：维京长屋双兵营快攻"
                  className="aoe-input w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label
                  className="block text-[12px] mb-1"
                  style={{ color: 'var(--ivory-300)' }}
                >
                  打法标签
                </label>
                <input
                  type="text"
                  value={styleTag}
                  onChange={(e) => setStyleTag(e.target.value)}
                  className="aoe-input w-full"
                />
              </div>
              <div>
                <label
                  className="block text-[12px] mb-1"
                  style={{ color: 'var(--ivory-300)' }}
                >
                  上手难度
                </label>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as '简单' | '中等' | '进阶')
                  }
                  className="aoe-input w-full"
                >
                  <option value="简单">简单</option>
                  <option value="中等">中等</option>
                  <option value="进阶">进阶</option>
                </select>
              </div>
              <div>
                <label
                  className="block text-[12px] mb-1"
                  style={{ color: 'var(--ivory-300)' }}
                >
                  一句话思路
                </label>
                <input
                  type="text"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="aoe-input w-full"
                />
              </div>
            </div>

            <div>
              <label
                className="block text-[12px] mb-1"
                style={{ color: 'var(--ivory-300)' }}
              >
                原攻略网页链接（选填，支持 AoE4Guides、B站、小黑盒等）
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="https://aoe4guides.com/builds/..."
                  className="aoe-input flex-1"
                />
                {sourceUrl.trim() && (
                  <button
                    type="button"
                    onClick={() => void openExternalUrl(sourceUrl)}
                    className="aoe-btn inline-flex items-center gap-1"
                  >
                    <ExternalLink size={12} />
                    <span>打开</span>
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[14px] font-semibold"
                  style={{ color: 'var(--brass-400)' }}
                >
                  流程步骤 ({steps.length})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={editorTranslating}
                    onClick={() => void handleTranslateEditorToZh()}
                    className="aoe-btn inline-flex items-center gap-1 text-[12px]"
                  >
                    {editorTranslating && (
                      <Loader2 size={12} className="animate-spin" />
                    )}
                    <span>{editorTranslating ? '翻译中...' : '整套译纯中文'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSteps((prev) => [...prev, createBlankStep(prev.length)])
                    }
                    className="aoe-btn inline-flex items-center gap-1"
                  >
                    <Plus size={12} />
                    <span>添加步骤</span>
                  </button>
                </div>
              </div>

              {steps.map((step, idx) => (
                <div
                  key={step.id}
                  className="p-3 border space-y-2.5"
                  style={{
                    borderColor: 'var(--brass-line)',
                    backgroundColor: 'rgba(9, 16, 26, 0.72)',
                  }}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="font-mono-num text-[12px]"
                      style={{ color: 'var(--brass-400)' }}
                    >
                      #{idx + 1}
                    </span>
                    <select
                      value={step.age}
                      onChange={(e) =>
                        updateStep(idx, { age: e.target.value as AgePhase })
                      }
                      className="aoe-input py-1 px-2 text-[12px]"
                    >
                      {AGE_OPTIONS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={step.time}
                      onChange={(e) => updateStep(idx, { time: e.target.value })}
                      placeholder="约 2:30"
                      className="aoe-input py-1 px-2 w-24 text-[12px]"
                    />

                    <div className="flex items-center gap-1.5 ml-auto">
                      {(
                        [
                          ['food', <FoodIcon key="f" size={13} />],
                          ['wood', <WoodIcon key="w" size={13} />],
                          ['gold', <GoldIcon key="g" size={13} />],
                          ['stone', <StoneIcon key="s" size={13} color="#dfc183" />],
                        ] as const
                      ).map(([field, icon]) => (
                        <label
                          key={field}
                          className="flex items-center gap-1 border px-1.5 py-0.5"
                          style={{ borderColor: 'rgba(201, 164, 92, 0.28)' }}
                        >
                          {icon}
                          <input
                            type="number"
                            min={0}
                            max={150}
                            value={step.villagers[field]}
                            onChange={(e) =>
                              updateStep(idx, {
                                villagers: {
                                  ...step.villagers,
                                  [field]: Math.max(
                                    0,
                                    Number(e.target.value) || 0
                                  ),
                                },
                              })
                            }
                            className="w-8 bg-transparent text-center font-mono-num text-[12px] outline-none"
                            style={{ color: 'var(--ivory-100)' }}
                          />
                        </label>
                      ))}
                    </div>

                    {steps.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setSteps((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="p-1 cursor-pointer"
                        style={{ color: 'var(--crimson)' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>

                  <textarea
                    rows={2}
                    value={step.actions.map((a) => a.text).join('\n')}
                    onChange={(e) => {
                      const lines = e.target.value.split('\n');
                      const existingRefs = step.actions[0]?.refs ?? [];
                      updateStep(idx, {
                        actions: lines.map((line, li) => ({
                          text: line,
                          refs: li === 0 ? existingRefs : undefined,
                        })),
                      });
                    }}
                    placeholder="每行一条操作指令"
                    className="aoe-input w-full text-[13px]"
                  />

                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span
                      className="text-[11px] mr-1"
                      style={{ color: 'var(--ivory-500)' }}
                    >
                      关联热键
                    </span>
                    {COMMON_REF_CHIPS.map((refId) => {
                      const entry = DEFAULT_GAME_HOTKEYS.find(
                        (h) => h.id === refId
                      );
                      if (!entry) return null;
                      const active = (step.actions[0]?.refs ?? []).includes(
                        refId
                      );
                      return (
                        <button
                          key={refId}
                          type="button"
                          onClick={() => toggleStepRef(idx, refId)}
                          className="px-2 py-0.5 border text-[11px] cursor-pointer transition-colors"
                          style={{
                            borderColor: active
                              ? 'var(--brass-500)'
                              : 'rgba(201, 164, 92, 0.2)',
                            backgroundColor: active
                              ? 'rgba(201, 164, 92, 0.2)'
                              : 'transparent',
                            color: active
                              ? 'var(--brass-400)'
                              : 'var(--ivory-500)',
                          }}
                        >
                          {entry.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="flex justify-end gap-2 pt-3 border-t"
              style={{ borderColor: 'var(--brass-line)' }}
            >
              <button type="button" onClick={onClose} className="aoe-btn">
                取消
              </button>
              <button
                type="button"
                onClick={handleVisualSave}
                disabled={!title.trim()}
                className="aoe-btn-primary"
              >
                保存并选用
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
