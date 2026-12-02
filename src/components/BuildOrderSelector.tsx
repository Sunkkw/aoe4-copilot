import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  Loader2,
  RefreshCw,
  Star,
  Trash2,
} from 'lucide-react';
import {
  hasEnglishOrMixedText,
  importAoE4GuidesBuild,
  translateBuildOrderToChinese,
} from '../data/aoe4guidesImporter';
import { CIVILIZATIONS, CIV_MAP } from '../data/civilizations';
import { getBuildOrdersForCiv } from '../data/buildOrders';
import { resolveHotkey } from '../data/hotkeys';
import type {
  AoE4GuidesListItem,
  AppSettings,
  BuildLanguage,
  BuildOrder,
  CivId,
  ExpansionName,
} from '../types';
import {
  extractAoE4GuidesBuildId,
  fetchAoE4GuidesBuildsByCiv,
  fetchAoE4GuidesSingleBuild,
  getAoE4GuidesBuildUrl,
  getAoE4GuidesCivUrl,
  openExternalUrl,
} from '../utils/aoe4guidesApi';

interface BuildOrderSelectorProps {
  activeCivId: CivId;
  activeBuildOrderId: string;
  customBuildOrders: BuildOrder[];
  settings: AppSettings;
  onSelectCiv: (civId: CivId) => void;
  onSelectBuildOrder: (order: BuildOrder, enterHud?: boolean) => void;
  onToggleFavoriteCiv: (civId: CivId) => void;
  onCreateNew: (civId: CivId) => void;
  onEditOrder: (order: BuildOrder) => void;
  onDuplicateOrder: (order: BuildOrder) => void;
  onDeleteOrder: (orderId: string) => void;
  onImportCommunityOrder: (order: BuildOrder, enterHud?: boolean) => void;
  onUpdateCustomOrder: (order: BuildOrder) => void;
  onChangeImportLanguage: (lang: BuildLanguage) => void;
  onOpenImporter: () => void;
}

const EXPANSION_FILTERS: Array<'全部' | '常用' | ExpansionName> = [
  '全部',
  '常用',
  '北方劫掠者',
  '岳飞遗志',
  '东方王朝',
  '十字与玫瑰',
  '苏丹崛起',
  '周年纪念',
  '经典本体',
];

type RightViewTab = 'local' | 'online';
type OnlineOrderBy = 'score' | 'views' | 'likes' | 'timeCreated';

export function BuildOrderSelector({
  activeCivId,
  activeBuildOrderId,
  customBuildOrders,
  settings,
  onSelectCiv,
  onSelectBuildOrder,
  onToggleFavoriteCiv,
  onCreateNew,
  onEditOrder,
  onDuplicateOrder,
  onDeleteOrder,
  onImportCommunityOrder,
  onUpdateCustomOrder,
  onChangeImportLanguage,
  onOpenImporter,
}: BuildOrderSelectorProps) {
  const [search, setSearch] = useState('');
  const [expansionFilter, setExpansionFilter] = useState<
    '全部' | '常用' | ExpansionName
  >('全部');
  const [rightTab, setRightTab] = useState<RightViewTab>('local');
  const [onlineOrderBy, setOnlineOrderBy] = useState<OnlineOrderBy>('score');
  const [onlineItems, setOnlineItems] = useState<AoE4GuidesListItem[]>([]);
  const [onlineLoading, setOnlineLoading] = useState(false);
  const [onlineError, setOnlineError] = useState<string | null>(null);
  const [importingId, setImportingId] = useState<string | null>(null);
  const [convertingId, setConvertingId] = useState<string | null>(null);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [expandedOrderIds, setExpandedOrderIds] = useState<Record<string, boolean>>({});

  const toggleExpandSteps = (orderId: string) => {
    setExpandedOrderIds((prev) => ({ ...prev, [orderId]: !prev[orderId] }));
  };

  const filteredCivs = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = CIVILIZATIONS.filter((civ) => {
      if (
        expansionFilter === '常用' &&
        !settings.favoriteCivIds.includes(civ.id)
      ) {
        return false;
      }
      if (
        expansionFilter !== '全部' &&
        expansionFilter !== '常用' &&
        civ.expansion !== expansionFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        civ.name.toLowerCase().includes(q) ||
        civ.nameEn.toLowerCase().includes(q) ||
        civ.aoe4GuidesCode.toLowerCase().includes(q) ||
        civ.shortTag.toLowerCase().includes(q) ||
        civ.expansion.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      const aFav = settings.favoriteCivIds.includes(a.id) ? 0 : 1;
      const bFav = settings.favoriteCivIds.includes(b.id) ? 0 : 1;
      return aFav - bFav;
    });
  }, [search, expansionFilter, settings.favoriteCivIds]);

  const selectedCiv = CIV_MAP[activeCivId] ?? CIVILIZATIONS[0];
  const civOrders = useMemo(
    () => getBuildOrdersForCiv(selectedCiv.id, customBuildOrders),
    [selectedCiv.id, customBuildOrders]
  );

  const loadOnlineBuilds = useCallback(async () => {
    setOnlineLoading(true);
    setOnlineError(null);
    const res = await fetchAoE4GuidesBuildsByCiv(
      selectedCiv.aoe4GuidesCode,
      onlineOrderBy
    );
    setOnlineLoading(false);
    if (!res.ok || !res.data) {
      setOnlineError(res.error ?? '暂时无法连接到 aoe4guides.com');
      setOnlineItems([]);
      return;
    }
    setOnlineItems(Array.isArray(res.data) ? res.data : []);
  }, [selectedCiv.aoe4GuidesCode, onlineOrderBy]);

  useEffect(() => {
    if (rightTab === 'online') {
      void loadOnlineBuilds();
    }
  }, [rightTab, loadOnlineBuilds]);

  const findLocalMatchForBuildId = useCallback(
    (buildId: string) => {
      const customMatch = customBuildOrders.find(
        (o) =>
          o.sourceUrl && extractAoE4GuidesBuildId(o.sourceUrl) === buildId
      );
      if (customMatch) return customMatch;
      return civOrders.find(
        (o) =>
          o.sourceUrl && extractAoE4GuidesBuildId(o.sourceUrl) === buildId
      );
    },
    [customBuildOrders, civOrders]
  );

  const isOrderReadyInLang = (
    order: BuildOrder,
    lang: BuildLanguage
  ): boolean => {
    const orderLang: BuildLanguage = order.language ?? 'zh';
    if (orderLang !== lang) return false;
    if (lang === 'zh' && order.isCustom && hasEnglishOrMixedText(order)) {
      return false;
    }
    return true;
  };

  const handleImportOnlineItem = async (
    item: AoE4GuidesListItem,
    enterHud: boolean,
    forceRefresh = false
  ) => {
    const existing = findLocalMatchForBuildId(item.id);
    if (
      !forceRefresh &&
      existing &&
      isOrderReadyInLang(existing, settings.importLanguage)
    ) {
      onSelectBuildOrder(existing, enterHud);
      if (!enterHud) {
        setImportFeedback(`已直接复用本地缓存：「${existing.title}」（无需重复翻译）`);
        setRightTab('local');
      }
      return;
    }

    setImportingId(item.id);
    setImportFeedback(null);
    const res = await fetchAoE4GuidesSingleBuild(item.id);

    if (!res.ok || !res.data) {
      setImportingId(null);
      setImportFeedback(`导入失败：${res.error ?? '接口无响应'}`);
      return;
    }
    const parsed = await importAoE4GuidesBuild(res.data, selectedCiv.id, {
      sourceUrl: getAoE4GuidesBuildUrl(item.id),
      season: item.season,
      language: settings.importLanguage,
      preserveId: existing?.isCustom ? existing.id : undefined,
    });
    setImportingId(null);
    if (parsed.error || !parsed.order) {
      setImportFeedback(`解析失败：${parsed.error ?? '步骤为空'}`);
      return;
    }
    onImportCommunityOrder(parsed.order, enterHud);
    if (!enterHud) {
      const langLabel = parsed.order.language === 'en' ? '纯英文原版' : '纯中文';
      setImportFeedback(
        parsed.warning
          ? `${parsed.warning}（已保存「${parsed.order.title}」）`
          : `已按${langLabel}缓存「${parsed.order.title}」到本地（后续使用不再重复翻译）`
      );
      setRightTab('local');
    }
  };

  const handleConvertOrderLanguage = async (
    order: BuildOrder,
    targetLang: BuildLanguage
  ) => {
    setConvertingId(order.id);
    setImportFeedback(null);

    const buildId = order.sourceUrl
      ? extractAoE4GuidesBuildId(order.sourceUrl)
      : null;

    if (buildId) {
      const fetched = await fetchAoE4GuidesSingleBuild(buildId);
      if (fetched.ok && fetched.data) {
        const rebuilt = await importAoE4GuidesBuild(fetched.data, order.civId, {
          sourceUrl: order.sourceUrl,
          season: order.season,
          language: targetLang,
          preserveId: order.id,
        });
        setConvertingId(null);
        if (rebuilt.order) {
          onUpdateCustomOrder(rebuilt.order);
          setImportFeedback(
            rebuilt.warning ??
              `已切换为${targetLang === 'zh' ? '纯中文' : '纯英文原版'}：「${rebuilt.order.title}」`
          );
          return;
        }
      }
    }

    if (targetLang === 'zh') {
      const translated = await translateBuildOrderToChinese(order);
      setConvertingId(null);
      if (translated.ok && translated.order) {
        onUpdateCustomOrder(translated.order);
        setImportFeedback(`已整套翻译为纯中文：「${translated.order.title}」`);
      } else {
        setImportFeedback(translated.warning ?? '在线翻译失败，请稍后重试');
      }
      return;
    }

    setConvertingId(null);
    setImportFeedback('无法获取该攻略的 AoE4Guides 原文，无法切换为纯英文');
  };

  return (
    <div className="flex h-full min-h-0">
      {/* Left: 25 Civilizations vertical index */}
      <aside
        className="w-[232px] shrink-0 flex flex-col min-h-0 border-r p-3.5"
        style={{
          borderColor: 'var(--brass-line)',
          backgroundColor: 'rgba(10, 17, 29, 0.65)',
        }}
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索 25 个文明（如 维京 / VIK）"
          className="aoe-input w-full mb-2.5 text-[13px]"
        />

        <div className="flex flex-wrap gap-x-2.5 gap-y-1 mb-2.5 pb-2 border-b text-[12px]" style={{ borderColor: 'rgba(201, 164, 92, 0.16)' }}>
          {EXPANSION_FILTERS.map((exp) => {
            const active = expansionFilter === exp;
            return (
              <button
                key={exp}
                type="button"
                onClick={() => setExpansionFilter(exp)}
                className="cursor-pointer transition-colors"
                style={{
                  color: active ? 'var(--brass-400)' : 'var(--ivory-500)',
                  fontWeight: active ? 600 : 400,
                }}
              >
                {exp}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto space-y-0.5 pr-1">
          {filteredCivs.map((civ) => {
            const isSelected = civ.id === selectedCiv.id;
            const isFav = settings.favoriteCivIds.includes(civ.id);
            const count = getBuildOrdersForCiv(civ.id, customBuildOrders).length;

            return (
              <div
                key={civ.id}
                onClick={() => onSelectCiv(civ.id)}
                className="group flex items-center justify-between gap-2 px-2.5 py-2 cursor-pointer border-l-[3px] transition-colors"
                style={{
                  borderLeftColor: isSelected ? 'var(--brass-500)' : 'transparent',
                  backgroundColor: isSelected
                    ? 'rgba(201, 164, 92, 0.15)'
                    : 'transparent',
                }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-[3px] h-3.5 shrink-0"
                    style={{ backgroundColor: civ.accent }}
                  />
                  <span
                    className="text-[14px] truncate"
                    style={{
                      color: isSelected ? 'var(--ivory-100)' : 'var(--ivory-300)',
                      fontWeight: isSelected ? 600 : 400,
                    }}
                  >
                    {civ.name}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className="font-mono-num text-[12px]"
                    style={{ color: 'var(--ivory-500)' }}
                  >
                    {count} 套
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavoriteCiv(civ.id);
                    }}
                    title={isFav ? '取消常用置顶' : '设为常用置顶'}
                    className={`p-0.5 cursor-pointer transition-opacity ${
                      isFav ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    style={{
                      color: isFav ? 'var(--brass-400)' : 'var(--ivory-500)',
                    }}
                  >
                    <Star size={12} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            );
          })}
          {filteredCivs.length === 0 && (
            <div
              className="text-center text-[13px] py-8"
              style={{ color: 'var(--ivory-500)' }}
            >
              没有匹配的文明
            </div>
          )}
        </div>
      </aside>

      {/* Right: Selected Civilization + Build Orders */}
      <main className="flex-1 flex flex-col min-h-0 min-w-0 px-5 py-4 overflow-y-auto">
        {/* Civ Header */}
        <div
          className="flex items-start justify-between gap-4 pb-3.5 border-b shrink-0"
          style={{ borderColor: 'var(--brass-line)' }}
        >
          <div className="min-w-0">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <h2
                className="font-display text-[22px] font-bold leading-tight"
                style={{ color: 'var(--ivory-100)' }}
              >
                {selectedCiv.name}
              </h2>
              <span
                className="text-[13px]"
                style={{ color: 'var(--ivory-500)' }}
              >
                {selectedCiv.nameEn}
              </span>
            </div>
            <div
              className="text-[13px] mt-1 leading-relaxed"
              style={{ color: 'var(--ivory-300)' }}
            >
              {selectedCiv.expansion}资料片　{selectedCiv.cadenceLabel}（{selectedCiv.cadenceSeconds}s）　{selectedCiv.strengths}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenImporter}
              className="aoe-btn"
            >
              链接导入
            </button>
            <button
              type="button"
              onClick={() => onCreateNew(selectedCiv.id)}
              className="aoe-btn"
            >
              新建流程
            </button>
          </div>
        </div>

        {/* Sub-navigation bar */}
        <div
          className="flex items-center justify-between gap-3 pt-3 pb-2 border-b shrink-0"
          style={{ borderColor: 'rgba(201, 164, 92, 0.2)' }}
        >
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setRightTab('local')}
              className="pb-1.5 text-[14px] border-b-2 cursor-pointer transition-colors"
              style={{
                color:
                  rightTab === 'local' ? 'var(--brass-400)' : 'var(--ivory-300)',
                borderBottomColor:
                  rightTab === 'local' ? 'var(--brass-500)' : 'transparent',
                fontWeight: rightTab === 'local' ? 600 : 400,
              }}
            >
              本地与内置 ({civOrders.length})
            </button>
            <button
              type="button"
              onClick={() => setRightTab('online')}
              className="pb-1.5 text-[14px] border-b-2 cursor-pointer transition-colors"
              style={{
                color:
                  rightTab === 'online'
                    ? 'var(--brass-400)'
                    : 'var(--ivory-300)',
                borderBottomColor:
                  rightTab === 'online' ? 'var(--brass-500)' : 'transparent',
                fontWeight: rightTab === 'online' ? 600 : 400,
              }}
            >
              AoE4Guides 社区热门
            </button>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap justify-end">
            {rightTab === 'online' && (
              <>
                <div
                  className="inline-flex items-center border text-[12px]"
                  style={{ borderColor: 'var(--brass-line)' }}
                  title="选择从网站导入时的语言模式（纯中文翻译或纯英文原版，杜绝中英混排）"
                >
                  {(
                    [
                      ['zh', '纯中文'],
                      ['en', '纯英文'],
                    ] as const
                  ).map(([lang, label]) => {
                    const active = settings.importLanguage === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => onChangeImportLanguage(lang)}
                        className="px-2 py-1 cursor-pointer transition-colors"
                        style={{
                          backgroundColor: active
                            ? 'var(--brass-500)'
                            : 'rgba(8, 13, 22, 0.85)',
                          color: active ? '#0b1320' : 'var(--ivory-300)',
                          fontWeight: active ? 700 : 400,
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <select
                  value={onlineOrderBy}
                  onChange={(e) =>
                    setOnlineOrderBy(e.target.value as OnlineOrderBy)
                  }
                  className="aoe-input py-1 px-2 text-[12px]"
                >
                  <option value="score">综合热度</option>
                  <option value="views">最多浏览</option>
                  <option value="likes">最多点赞</option>
                  <option value="timeCreated">最新发布</option>
                </select>
                <button
                  type="button"
                  onClick={() => void loadOnlineBuilds()}
                  disabled={onlineLoading}
                  title="刷新社区列表"
                  className="aoe-btn py-1 px-2"
                >
                  <RefreshCw
                    size={13}
                    className={onlineLoading ? 'animate-spin' : ''}
                  />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() =>
                void openExternalUrl(
                  getAoE4GuidesCivUrl(selectedCiv.aoe4GuidesCode)
                )
              }
              className="inline-flex items-center gap-1 text-[13px] cursor-pointer hover:underline"
              style={{ color: 'var(--link-sky)' }}
            >
              <span>浏览器查{selectedCiv.name}</span>
              <ExternalLink size={12} />
            </button>
          </div>
        </div>

        {importFeedback && (
          <div
            className="mt-3 px-3 py-2 border text-[13px] flex items-center justify-between"
            style={{
              borderColor: 'var(--brass-line)',
              backgroundColor: 'rgba(201, 164, 92, 0.12)',
              color: 'var(--brass-400)',
            }}
          >
            <span>{importFeedback}</span>
            <button
              type="button"
              onClick={() => setImportFeedback(null)}
              className="cursor-pointer ml-3"
            >
              关闭
            </button>
          </div>
        )}

        {/* Tab 1: Local & Built-in build orders */}
        {rightTab === 'local' ? (
          <div className="divide-y" style={{ borderColor: 'rgba(201, 164, 92, 0.2)' }}>
            {civOrders.map((order) => {
              const isActive = order.id === activeBuildOrderId;
              const targetUrl =
                order.sourceUrl ||
                getAoE4GuidesCivUrl(selectedCiv.aoe4GuidesCode);
              const hasSpecificSource = Boolean(order.sourceUrl);
              const metaParts = [
                order.styleTag,
                `难度 ${order.difficulty}`,
                order.author,
                order.isCustom
                  ? order.language === 'en'
                    ? '本地 · 纯英文'
                    : '本地 · 纯中文'
                  : null,
              ].filter(Boolean);
              const isConverting = convertingId === order.id;
              const hasAoE4GuidesSource = Boolean(
                order.sourceUrl && extractAoE4GuidesBuildId(order.sourceUrl)
              );
              const canConvertToZh =
                order.isCustom &&
                (order.language === 'en' || hasEnglishOrMixedText(order));
              const canSwitchToEn =
                order.isCustom &&
                hasAoE4GuidesSource &&
                order.language !== 'en';

              return (
                <article
                  key={order.id}
                  className="py-4 space-y-2"
                  style={{ borderColor: 'rgba(201, 164, 92, 0.2)' }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3
                        className="text-[16px] font-bold"
                        style={{ color: 'var(--ivory-100)' }}
                      >
                        {order.title}
                      </h3>
                      <div
                        className="text-[12px] mt-0.5"
                        style={{ color: 'var(--brass-400)' }}
                      >
                        {metaParts.join('　')}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectBuildOrder(order, true)}
                      className={isActive ? 'aoe-btn-primary' : 'aoe-btn'}
                    >
                      {isActive ? '当前使用 · 收起' : '选用并收起'}
                    </button>
                  </div>

                  <p
                    className="text-[14px] leading-relaxed"
                    style={{ color: 'var(--ivory-300)' }}
                  >
                    {order.summary}
                  </p>

                  {/* Clean tabular step preview with full-step toggle */}
                  <table className="w-full border-collapse text-[13px] mt-1">
                    <tbody>
                      {(expandedOrderIds[order.id]
                        ? order.steps
                        : order.steps.slice(0, 4)
                      ).map((step, sIdx) => {
                        const hasRes =
                          step.villagers.food +
                            step.villagers.wood +
                            step.villagers.gold +
                            step.villagers.stone >
                          0;
                        return (
                          <tr key={step.id}>
                            <td
                              className="py-1.5 pr-2 border-t font-mono-num w-[86px] align-top"
                              style={{
                                borderColor: 'rgba(201, 164, 92, 0.1)',
                                color: 'var(--brass-400)',
                              }}
                            >
                              {sIdx + 1}. {step.time}
                            </td>
                            <td
                              className="py-1.5 pr-2 border-t font-mono-num w-[130px] align-top"
                              style={{
                                borderColor: 'rgba(201, 164, 92, 0.1)',
                                color: hasRes
                                  ? 'var(--ivory-100)'
                                  : 'var(--ivory-500)',
                              }}
                            >
                              {hasRes
                                ? `食${step.villagers.food} 木${step.villagers.wood} 金${step.villagers.gold}${step.villagers.stone > 0 ? ` 石${step.villagers.stone}` : ''}`
                                : '动态配农'}
                            </td>
                            <td
                              className="py-1.5 border-t align-top"
                              style={{
                                borderColor: 'rgba(201, 164, 92, 0.1)',
                                color: 'var(--ivory-300)',
                              }}
                            >
                              <span>{step.actions[0]?.text}</span>
                              {step.actions[0]?.refs?.[0] && (
                                <span className="ml-2 aoe-key text-[11px]">
                                  {
                                    resolveHotkey(
                                      step.actions[0].refs[0],
                                      settings.gameHotkeys
                                    )?.key
                                  }
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  {order.steps.length > 4 && (
                    <button
                      type="button"
                      onClick={() => toggleExpandSteps(order.id)}
                      className="text-[12px] cursor-pointer hover:underline"
                      style={{ color: 'var(--brass-400)' }}
                    >
                      {expandedOrderIds[order.id]
                        ? '收起完整步骤'
                        : `展开查看全部 ${order.steps.length} 步`}
                    </button>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-1 text-[13px]">
                    <button
                      type="button"
                      onClick={() => void openExternalUrl(targetUrl)}
                      title={targetUrl}
                      className="inline-flex items-center gap-1 cursor-pointer hover:underline"
                      style={{ color: 'var(--link-sky)' }}
                    >
                      <span>
                        {hasSpecificSource
                          ? '打开原网页攻略'
                          : `去 AoE4Guides 查更多${selectedCiv.name}攻略`}
                      </span>
                      <ExternalLink size={12} />
                    </button>

                    <div className="flex items-center gap-4">
                      {!isActive && (
                        <button
                          type="button"
                          onClick={() => onSelectBuildOrder(order, false)}
                          className="cursor-pointer hover:underline"
                          style={{ color: 'var(--ivory-300)' }}
                        >
                          仅选中
                        </button>
                      )}
                      {canConvertToZh && (
                        <button
                          type="button"
                          disabled={isConverting}
                          onClick={() =>
                            void handleConvertOrderLanguage(order, 'zh')
                          }
                          className="cursor-pointer hover:underline disabled:opacity-50"
                          style={{ color: 'var(--brass-400)' }}
                        >
                          {isConverting ? '翻译中...' : '转纯中文'}
                        </button>
                      )}
                      {canSwitchToEn && (
                        <button
                          type="button"
                          disabled={isConverting}
                          onClick={() =>
                            void handleConvertOrderLanguage(order, 'en')
                          }
                          className="cursor-pointer hover:underline disabled:opacity-50"
                          style={{ color: 'var(--ivory-300)' }}
                        >
                          {isConverting ? '切换中...' : '切纯英文'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          order.isCustom
                            ? onEditOrder(order)
                            : onDuplicateOrder(order)
                        }
                        className="cursor-pointer hover:underline"
                        style={{ color: 'var(--ivory-300)' }}
                      >
                        {order.isCustom ? '编辑步骤' : '复制一份微调'}
                      </button>
                      {order.isCustom && (
                        <button
                          type="button"
                          onClick={() => onDeleteOrder(order.id)}
                          className="inline-flex items-center gap-1 cursor-pointer hover:underline"
                          style={{ color: 'var(--crimson)' }}
                        >
                          <Trash2 size={12} />
                          <span>删除</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Tab 2: Live AoE4Guides.com Community Builds */
          <div className="divide-y" style={{ borderColor: 'rgba(201, 164, 92, 0.2)' }}>
            {onlineLoading && (
              <div
                className="flex items-center justify-center gap-2 py-12 text-[13px]"
                style={{ color: 'var(--ivory-300)' }}
              >
                <Loader2 size={15} className="animate-spin" />
                <span>正在从 aoe4guides.com 拉取{selectedCiv.name}热门攻略...</span>
              </div>
            )}

            {!onlineLoading && onlineError && (
              <div className="py-6 space-y-3 text-[13px]" style={{ color: 'var(--crimson)' }}>
                <div>拉取失败：{onlineError}</div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadOnlineBuilds()}
                    className="aoe-btn"
                  >
                    重试
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void openExternalUrl(
                        getAoE4GuidesCivUrl(selectedCiv.aoe4GuidesCode)
                      )
                    }
                    className="aoe-btn"
                  >
                    在浏览器打开 AoE4Guides
                  </button>
                </div>
              </div>
            )}

            {!onlineLoading && !onlineError && onlineItems.length === 0 && (
              <div
                className="py-10 text-center text-[13px] space-y-3"
                style={{ color: 'var(--ivory-500)' }}
              >
                <div>AoE4Guides 暂未返回该文明公开列表</div>
                <button
                  type="button"
                  onClick={() =>
                    void openExternalUrl(
                      getAoE4GuidesCivUrl(selectedCiv.aoe4GuidesCode)
                    )
                  }
                  className="aoe-btn"
                >
                  打开网页查看
                </button>
              </div>
            )}

            {!onlineLoading &&
              onlineItems.map((item) => {
                const buildUrl = getAoE4GuidesBuildUrl(item.id);
                const isImporting = importingId === item.id;
                const localMatch = findLocalMatchForBuildId(item.id);
                const cachedReady =
                  Boolean(localMatch) &&
                  isOrderReadyInLang(localMatch!, settings.importLanguage);
                const infoLine = [
                  `作者 ${item.author || '未知'}`,
                  item.season,
                  item.strategy,
                  typeof item.views === 'number'
                    ? `${item.views.toLocaleString()} 浏览`
                    : null,
                  typeof item.likes === 'number' ? `${item.likes} 赞` : null,
                  item.video ? '含配套视频' : null,
                  cachedReady
                    ? localMatch?.isCustom
                      ? '本地已缓存'
                      : '已内置纯中文'
                    : null,
                ]
                  .filter(Boolean)
                  .join('　');

                return (
                  <article
                    key={item.id}
                    className="py-3.5 space-y-2"
                    style={{ borderColor: 'rgba(201, 164, 92, 0.2)' }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3
                          className="text-[15px] font-bold"
                          style={{ color: 'var(--ivory-100)' }}
                        >
                          {item.title.trim()}
                        </h3>
                        <div
                          className="text-[12px] mt-0.5"
                          style={{ color: 'var(--brass-400)' }}
                        >
                          {infoLine}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {cachedReady ? (
                          <>
                            <button
                              type="button"
                              disabled={isImporting}
                              onClick={() =>
                                void handleImportOnlineItem(item, false, true)
                              }
                              title="从原网站重新拉取最新版本并更新缓存"
                              className="aoe-btn"
                            >
                              {isImporting ? '更新中...' : '同步更新'}
                            </button>
                            <button
                              type="button"
                              disabled={isImporting}
                              onClick={() =>
                                onSelectBuildOrder(localMatch!, true)
                              }
                              className="aoe-btn-primary"
                            >
                              直接使用
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled={isImporting}
                              onClick={() =>
                                void handleImportOnlineItem(item, false)
                              }
                              className="aoe-btn"
                            >
                              {isImporting
                                ? settings.importLanguage === 'zh'
                                  ? '翻译中...'
                                  : '导入中...'
                                : '导入本地'}
                            </button>
                            <button
                              type="button"
                              disabled={isImporting}
                              onClick={() =>
                                void handleImportOnlineItem(item, true)
                              }
                              className="aoe-btn-primary"
                            >
                              {settings.importLanguage === 'zh'
                                ? '译中文并用'
                                : '纯英文并用'}
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {item.description && (
                      <p
                        className="text-[13px] line-clamp-2 leading-relaxed"
                        style={{ color: 'var(--ivory-300)' }}
                      >
                        {item.description}
                      </p>
                    )}

                    <div>
                      <button
                        type="button"
                        onClick={() => void openExternalUrl(buildUrl)}
                        className="inline-flex items-center gap-1 text-[13px] cursor-pointer hover:underline"
                        style={{ color: 'var(--link-sky)' }}
                      >
                        <span>打开原网页查看完整图文与视频</span>
                        <ExternalLink size={12} />
                      </button>
                    </div>
                  </article>
                );
              })}
          </div>
        )}
      </main>
    </div>
  );
}
