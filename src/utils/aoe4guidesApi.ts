import type { AoE4GuidesListItem } from '../types';

const DIRECT_API_HOST = 'https://aoe4-guides-api-7h2vti5ckq-ey.a.run.app';
const webCache = new Map<string, { ts: number; data: unknown }>();

export function getAoE4GuidesHomeUrl(): string {
  return 'https://aoe4guides.com/';
}

export function getAoE4GuidesCivUrl(aoe4GuidesCode: string): string {
  return `https://aoe4guides.com/builds?civ=${encodeURIComponent(aoe4GuidesCode.toUpperCase())}`;
}

export function getAoE4GuidesBuildUrl(buildId: string): string {
  return `https://aoe4guides.com/builds/${encodeURIComponent(buildId)}`;
}

/**
 * Extracts buildId from either a full URL (https://aoe4guides.com/builds/xxxx) or a raw ID.
 */
export function extractAoE4GuidesBuildId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const urlMatch = trimmed.match(/aoe4guides\.com\/(?:api\/)?builds\/([a-zA-Z0-9_-]+)/i);
  if (urlMatch) return urlMatch[1];

  if (/^[a-zA-Z0-9_-]{8,40}$/.test(trimmed)) {
    return trimmed;
  }
  return null;
}

export async function openExternalUrl(url: string): Promise<void> {
  const trimmed = url.trim();
  if (!trimmed) return;
  const safeUrl = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  if (window.aoe4Overlay?.isElectron) {
    await window.aoe4Overlay.openExternalUrl(safeUrl);
    return;
  }
  window.open(safeUrl, '_blank', 'noopener,noreferrer');
}

export async function fetchAoE4GuidesBuildsByCiv(
  civCode: string,
  orderBy: 'score' | 'views' | 'likes' | 'timeCreated' = 'score'
): Promise<{ ok: boolean; data?: AoE4GuidesListItem[]; error?: string }> {
  if (window.aoe4Overlay?.isElectron) {
    return window.aoe4Overlay.fetchAoE4GuidesList(civCode, orderBy);
  }

  const url = `${DIRECT_API_HOST}/builds?civ=${encodeURIComponent(civCode.toUpperCase())}&orderBy=${encodeURIComponent(orderBy)}`;
  const cached = webCache.get(url);
  if (cached && Date.now() - cached.ts < 5 * 60 * 1000) {
    return { ok: true, data: cached.data as AoE4GuidesListItem[] };
  }

  try {
    const res = await fetch(url);
    if (!res.ok) {
      return { ok: false, error: `请求失败 (${res.status})` };
    }
    const data = (await res.json()) as AoE4GuidesListItem[];
    webCache.set(url, { ts: Date.now(), data });
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : '网络请求失败',
    };
  }
}

export async function fetchAoE4GuidesSingleBuild(
  buildId: string
): Promise<{ ok: boolean; data?: Record<string, unknown>; error?: string }> {
  if (window.aoe4Overlay?.isElectron) {
    return window.aoe4Overlay.fetchAoE4GuidesBuild(buildId);
  }

  const url = `https://aoe4guides.com/api/builds/${encodeURIComponent(buildId)}?overlay=true`;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      return { ok: false, error: `拉取攻略失败 (${res.status})` };
    }
    const data = (await res.json()) as Record<string, unknown>;
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : '网络请求失败',
    };
  }
}

export async function translateTexts(
  texts: string[],
  targetLang = 'zh-CN'
): Promise<{
  ok: boolean;
  translations?: string[];
  provider?: string;
  error?: string;
}> {
  if (texts.length === 0) {
    return { ok: true, translations: [] };
  }

  if (window.aoe4Overlay?.isElectron && window.aoe4Overlay.translateTexts) {
    return window.aoe4Overlay.translateTexts(texts, targetLang);
  }

  // Browser preview / Node fallback: Google GTX -> MyMemory
  const sanitized = texts.map((t) =>
    String(t ?? '').replace(/[\r\n]+/g, ' ').trim()
  );
  const results = new Array<string>(sanitized.length);

  try {
    const chunkSize = 7;
    for (let start = 0; start < sanitized.length; start += chunkSize) {
      const slice = sanitized.slice(start, start + chunkSize);
      const form = new URLSearchParams();
      form.set('q', slice.join('\n'));
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          },
          body: form.toString(),
        }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as unknown[];
      const block = (data[0] as Array<[string]>).map((s) => s[0] ?? '').join('');
      const parts = block.split(/\r?\n/);
      if (parts.length === slice.length) {
        parts.forEach((p, idx) => {
          results[start + idx] = p.trim() || slice[idx];
        });
      } else {
        for (let i = 0; i < slice.length; i++) {
          const singleForm = new URLSearchParams();
          singleForm.set('q', slice[i]);
          const sRes = await fetch(
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
              },
              body: singleForm.toString(),
            }
          );
          if (sRes.ok) {
            const sData = (await sRes.json()) as unknown[];
            results[start + i] = (sData[0] as Array<[string]>)
              .map((s) => s[0] ?? '')
              .join('')
              .trim();
          }
        }
      }
    }
    if (results.some((r) => Boolean(r))) {
      return {
        ok: true,
        translations: results.map((r, i) => r || sanitized[i]),
        provider: 'google',
      };
    }
  } catch {
    // Fall through to MyMemory
  }

  try {
    let hits = 0;
    for (let i = 0; i < sanitized.length; i++) {
      if (!sanitized[i]) {
        results[i] = '';
        continue;
      }
      const res = await fetch(
        `https://api.mymemory.translated.net/get?langpair=en|${encodeURIComponent(targetLang)}&q=${encodeURIComponent(sanitized[i].slice(0, 480))}`
      );
      if (res.ok) {
        const data = (await res.json()) as {
          responseData?: { translatedText?: string };
        };
        const out = data?.responseData?.translatedText?.trim();
        if (out && !out.toUpperCase().startsWith('MYMEMORY WARNING')) {
          results[i] = out;
          hits++;
        }
      }
    }
    if (hits > 0) {
      return {
        ok: true,
        translations: results.map((r, i) => r || sanitized[i]),
        provider: 'mymemory',
      };
    }
  } catch {
    // Both failed
  }

  return { ok: false, error: '在线翻译服务暂不可达' };
}
