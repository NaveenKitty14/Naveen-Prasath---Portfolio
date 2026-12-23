/**
 * Shared CMS storage, merge & cloud sync utilities
 */
import { INITIAL_PORTFOLIO_DATA } from '../data/portfolioData';
import { DEFAULT_CMS_CONFIG } from '../data/cmsConfig';

export const STORAGE_DATA_KEY = 'NP_CMS_DATA_V1';
export const STORAGE_CONFIG_KEY = 'NP_CMS_CONFIG_V1';

const ALLOWED_TOP_KEYS = [
  'personal', 'about', 'workExperience', 'leadership', 'education',
  'projects', 'skills', 'technologies', 'constellation',
  'services', 'contact'
];

export function withBaseUrl(path) {
  if (!path || /^(https?:|data:|blob:)/.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function normalizeAssetPaths(data) {
  if (!data || !data.personal) return data;
  const resolvePortrait = (val) => {
    if (val === 'assets/me.png' || val === '/assets/me.png' || val === 'assets/me.jpg' || val === '/assets/me.jpg') {
      return withBaseUrl('assets/me.jpg');
    }
    return val;
  };
  if (data.personal.portraitImage) {
    data.personal.portraitImage = resolvePortrait(data.personal.portraitImage);
  }
  if (data.personal.heroPortraitImage) {
    data.personal.heroPortraitImage = resolvePortrait(data.personal.heroPortraitImage);
  }
  return data;
}

export function mergePortfolioData(baseObj, overrideObj) {
  const next = deepClone(baseObj);
  if (!overrideObj || typeof overrideObj !== 'object') return normalizeAssetPaths(next);
  for (const key of ALLOWED_TOP_KEYS) {
    if (Object.prototype.hasOwnProperty.call(overrideObj, key) && overrideObj[key] !== undefined) {
      if (Array.isArray(overrideObj[key])) {
        next[key] = overrideObj[key];
      } else if (overrideObj[key] && typeof overrideObj[key] === 'object') {
        next[key] = { ...(next[key] || {}), ...overrideObj[key] };
      }
    }
  }
  return normalizeAssetPaths(next);
}

export function getInitialPortfolioState() {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    if (raw) {
      return mergePortfolioData(INITIAL_PORTFOLIO_DATA, JSON.parse(raw));
    }
  } catch (err) {
    console.warn('CMS local cache read skipped:', err);
  }
  return normalizeAssetPaths(deepClone(INITIAL_PORTFOLIO_DATA));
}

export function getEffectiveCmsConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    if (raw) {
      return { ...DEFAULT_CMS_CONFIG, ...JSON.parse(raw) };
    }
  } catch (_) {
    // Ignore invalid JSON
  }
  return { ...DEFAULT_CMS_CONFIG };
}

export async function fetchRemotePortfolioPayload(cfg) {
  if (!cfg || !cfg.provider || cfg.provider === 'none') return null;

  if (cfg.provider === 'firebase' && cfg.firebaseDbUrl) {
    const res = await fetch(cfg.firebaseDbUrl.trim(), { cache: 'no-store' });
    if (!res.ok) throw new Error(`Firebase read failed (${res.status})`);
    return await res.json();
  }

  if (cfg.provider === 'supabase' && cfg.supabaseUrl && cfg.supabaseAnonKey) {
    const base = cfg.supabaseUrl.replace(/\/+$/, '');
    const table = encodeURIComponent(cfg.supabaseTable || 'portfolio_cms');
    const rowId = encodeURIComponent(cfg.supabaseRowId || 'main');
    const endpoint = `${base}/rest/v1/${table}?id=eq.${rowId}&select=payload`;
    const res = await fetch(endpoint, {
      cache: 'no-store',
      headers: {
        apikey: cfg.supabaseAnonKey,
        Authorization: `Bearer ${cfg.supabaseAnonKey}`
      }
    });
    if (!res.ok) throw new Error(`Supabase read failed (${res.status})`);
    const rows = await res.json();
    return Array.isArray(rows) && rows[0] ? (rows[0].payload || rows[0]) : null;
  }

  if (cfg.provider === 'json' && cfg.jsonUrl) {
    const res = await fetch(cfg.jsonUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error(`JSON read failed (${res.status})`);
    return await res.json();
  }

  return null;
}
