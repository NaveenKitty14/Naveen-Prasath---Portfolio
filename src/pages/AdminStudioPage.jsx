import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/admin.css';
import { usePortfolio } from '../context/PortfolioContext';
import { deepClone, mergePortfolioData } from '../utils/cmsSync';
import { INITIAL_PORTFOLIO_DATA } from '../data/portfolioData';

const PIN_HASH_KEY = 'NP_ADMIN_PIN_HASH_V1';
const SESSION_UNLOCK_KEY = 'NP_ADMIN_SESSION_V1';
const SECRETS_KEY = 'NP_ADMIN_SECRETS_V1';

function hashPin(str) {
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

const DEFAULT_PIN_HASH = hashPin('1425');

function parsePath(path) {
  return path.replace(/\[(\d+)\]/g, '.$1').split('.').filter(Boolean);
}

function getByPath(root, path) {
  let cur = root;
  for (const seg of parsePath(path)) {
    if (cur == null) return undefined;
    cur = cur[seg];
  }
  return cur;
}

function setByPathClone(root, path, val) {
  const next = deepClone(root);
  const parts = parsePath(path);
  let cur = next;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    if (cur[k] == null) cur[k] = /^\d+$/.test(parts[i + 1]) ? [] : {};
    cur = cur[k];
  }
  cur[parts[parts.length - 1]] = val;
  return next;
}

function downloadTextFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function serializeDataJsModule(dataObj) {
  return (
    '/**\n * Portfolio Data Configuration (React 18 + Vite ES Module)\n * Exported from Naveen Portfolio Admin Studio\n */\n\nexport const INITIAL_PORTFOLIO_DATA = ' +
    JSON.stringify(dataObj, null, 2) +
    ';\n'
  );
}

function serializeCmsConfigModule(cfgObj) {
  const publicCfg = {
    provider: cfgObj.provider || 'none',
    firebaseDbUrl: cfgObj.firebaseDbUrl || '',
    supabaseUrl: cfgObj.supabaseUrl || '',
    supabaseAnonKey: cfgObj.supabaseAnonKey || '',
    supabaseTable: cfgObj.supabaseTable || 'portfolio_cms',
    supabaseRowId: cfgObj.supabaseRowId || 'main',
    jsonUrl: cfgObj.jsonUrl || `${import.meta.env.BASE_URL}data.json`
  };
  return (
    '/**\n * Public Portfolio CMS Sync Configuration\n */\nexport const DEFAULT_CMS_CONFIG = {\n' +
    `  provider: ${JSON.stringify(publicCfg.provider)},\n` +
    `  firebaseDbUrl: ${JSON.stringify(publicCfg.firebaseDbUrl)},\n` +
    `  supabaseUrl: ${JSON.stringify(publicCfg.supabaseUrl)},\n` +
    `  supabaseAnonKey: ${JSON.stringify(publicCfg.supabaseAnonKey)},\n` +
    `  supabaseTable: ${JSON.stringify(publicCfg.supabaseTable)},\n` +
    `  supabaseRowId: ${JSON.stringify(publicCfg.supabaseRowId)},\n` +
    `  jsonUrl: ${cfgObj.jsonUrl && !cfgObj.jsonUrl.endsWith('/data.json') ? JSON.stringify(cfgObj.jsonUrl) : '`${import.meta.env.BASE_URL}data.json`'}\n` +
    '};\n'
  );
}

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function githubUpsertFile(owner, repo, branch, path, contentStr, token, commitMessage) {
  const apiBase = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
  let sha;
  const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
  if (getRes.ok) {
    const existing = await getRes.json();
    sha = existing.sha;
  } else if (getRes.status !== 404) {
    const err = await getRes.json().catch(() => ({}));
    throw new Error(err.message || `GitHub GET ${path} failed (${getRes.status})`);
  }
  const body = { message: commitMessage, content: toBase64Utf8(contentStr), branch };
  if (sha) body.sha = sha;
  const putRes = await fetch(apiBase, { method: 'PUT', headers, body: JSON.stringify(body) });
  if (!putRes.ok) {
    const err = await putRes.json().catch(() => ({}));
    throw new Error(err.message || `GitHub PUT ${path} failed (${putRes.status})`);
  }
  return await putRes.json();
}

const TEMPLATES = {
  'personal.stats': { label: 'New Metric', value: '10+', sub: 'Subtitle' },
  'about.quickInfo': { label: 'Label', value: 'Value' },
  'about.pillars': { icon: 'spark', title: 'New Pillar', desc: 'Description' },
  workExperience: {
    id: () => `role-${Date.now().toString(36)}`,
    role: 'New Role',
    company: 'Company Name',
    period: '2026',
    location: 'Coimbatore',
    isCurrent: false,
    type: 'Design & Tech',
    summary: 'Concise role summary.',
    highlights: ['Key achievement or responsibility.'],
    tools: ['Figma'],
    relatedProjectIds: []
  },
  education: {
    id: () => `edu-${Date.now().toString(36)}`,
    degree: 'Program / Degree',
    institution: 'Institution Name',
    period: '2025',
    location: 'India',
    grade: '',
    details: 'Summary of studies.',
    highlights: ['Key milestone.'],
    tools: ['Coursework'],
    relatedProjectIds: []
  },
  leadership: {
    id: () => `club-${Date.now().toString(36)}`,
    role: 'Club Role',
    organization: 'Organization',
    period: '2025',
    location: 'Coimbatore',
    type: 'Leadership',
    summary: 'Short club initiative summary.',
    highlights: ['Coordinated activities and events.'],
    tools: ['Leadership']
  },
  projects: {
    id: () => `proj-${Date.now().toString(36)}`,
    title: 'New Project',
    category: 'Web / Design',
    tag: 'UI/UX · Web',
    period: '2026',
    type: 'web',
    description: 'Short one-sentence project summary.',
    highlights: ['Key feature or deliverable.'],
    techStack: ['Figma', 'JavaScript'],
    coverImage: '',
    driveUrl: '',
    githubUrl: '',
    featured: false
  },
  services: { title: 'New Service', desc: 'Service description.', icon: 'spark', colorTheme: 'blue' },
  technologies: { name: 'New Tool', iconKey: 'spark', category: 'Category' },
  'contact.channels': { id: 'channel', name: 'Channel', handle: '@handle', href: 'https://', action: 'Open' }
};

export default function AdminStudioPage() {
  const { data, cmsConfig, savePortfolioData, updateCmsConfig, resetPortfolioData } = usePortfolio();

  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [draft, setDraft] = useState(() => deepClone(data));
  const [localCfg, setLocalCfg] = useState(() => ({ ...cmsConfig }));
  const [secrets, setSecrets] = useState(() => {
    try {
      const raw = localStorage.getItem(SECRETS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  });

  const [activeTab, setActiveTab] = useState('personal');
  const [journeySubTab, setJourneySubTab] = useState('experience');
  const [isDirty, setIsDirty] = useState(false);
  const [statusText, setStatusText] = useState('Ready');
  const [publishStatus, setPublishStatus] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);
  const [rawJsonDraft, setRawJsonDraft] = useState(() => JSON.stringify(data, null, 2));
  const [curPin, setCurPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    document.title = 'NP Admin Studio — Mobile Portfolio CMS';
    document.body.classList.add('admin-body');

    const robots = document.querySelector('meta[name="robots"]');
    const prevRobots = robots?.getAttribute('content');
    if (robots) robots.setAttribute('content', 'noindex, nofollow');

    // Switch PWA manifest & touch icon so "Add to Home Screen" installs a separate NP Admin app
    const base = import.meta.env.BASE_URL;
    const manifestEl = document.querySelector('link[rel="manifest"]');
    const prevManifest = manifestEl?.getAttribute('href');
    if (manifestEl) manifestEl.setAttribute('href', `${base}admin-manifest.json`);

    const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    const prevAppleIcon = appleIcon?.getAttribute('href');
    if (appleIcon) appleIcon.setAttribute('href', `${base}assets/admin-icon-192.png`);

    const appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    const prevAppleTitle = appleTitle?.getAttribute('content');
    if (appleTitle) appleTitle.setAttribute('content', 'NP Admin');

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    return () => {
      document.body.classList.remove('admin-body');
      if (robots && prevRobots) robots.setAttribute('content', prevRobots);
      if (manifestEl && prevManifest) manifestEl.setAttribute('href', prevManifest);
      if (appleIcon && prevAppleIcon) appleIcon.setAttribute('href', prevAppleIcon);
      if (appleTitle && prevAppleTitle) appleTitle.setAttribute('content', prevAppleTitle);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const res = await installPrompt.userChoice.catch(() => ({ outcome: 'dismissed' }));
    if (res.outcome === 'accepted') setInstallPrompt(null);
  };

  useEffect(() => {
    if (activeTab === 'json') {
      setRawJsonDraft(JSON.stringify(draft, null, 2));
    }
  }, [activeTab, draft]);

  useEffect(() => () => {
    clearTimeout(toastTimerRef.current);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3200);
  }, []);

  const updateSecret = (key, val) => {
    setSecrets((prev) => {
      const next = { ...prev, [key]: val };
      localStorage.setItem(SECRETS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const updateCfgField = (key, val) => {
    setLocalCfg((prev) => {
      const next = { ...prev, [key]: val };
      updateCmsConfig(next);
      return next;
    });
  };

  const setField = (path, val) => {
    setDraft((prev) => setByPathClone(prev, path, val));
    setIsDirty(true);
    setStatusText('Unsaved edits');
  };

  const handleSaveLocal = () => {
    savePortfolioData(draft);
    updateCmsConfig(localCfg);
    setIsDirty(false);
    setStatusText('Saved to local preview');
    showToast('Saved locally! View Site reflects your changes immediately.');
  };

  const handleArrayAction = (action, path, idx) => {
    setDraft((prev) => {
      const next = deepClone(prev);
      const arr = getByPath(next, path);
      if (!Array.isArray(arr)) return prev;
      if (action === 'remove') arr.splice(idx, 1);
      else if (action === 'up' && idx > 0) [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      else if (action === 'down' && idx < arr.length - 1) [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
      return next;
    });
    setIsDirty(true);
    setStatusText('Unsaved edits');
  };

  const handleAddItem = (path) => {
    setDraft((prev) => {
      const next = deepClone(prev);
      const arr = getByPath(next, path);
      if (!Array.isArray(arr)) return prev;
      const tpl = TEMPLATES[path] || {};
      const item = deepClone(tpl);
      if (typeof tpl.id === 'function') item.id = tpl.id();
      arr.push(item);
      return next;
    });
    setIsDirty(true);
    setStatusText('Unsaved edits');
  };

  const handlePublishGitHub = async () => {
    const owner = (secrets.ghOwner || 'NaveenKitty14').trim();
    const repo = (secrets.ghRepo || 'Naveen-Prasath---Portfolio').trim();
    const branch = (secrets.ghBranch || 'main').trim() || 'main';
    const token = (secrets.ghToken || '').trim();
    if (!owner || !repo || !token) {
      showToast('Enter GitHub Owner, Repo, and Personal Access Token first.');
      return;
    }
    setPublishStatus('Publishing to GitHub...');
    try {
      handleSaveLocal();
      const msg = `Update portfolio content via Admin Studio (${new Date().toISOString().slice(0, 16)})`;
      await githubUpsertFile(owner, repo, branch, 'src/data/portfolioData.js', serializeDataJsModule(draft), token, msg);
      await githubUpsertFile(owner, repo, branch, 'public/data.json', JSON.stringify(draft, null, 2) + '\n', token, msg);
      if (secrets.ghIncludeConfig) {
        await githubUpsertFile(owner, repo, branch, 'src/data/cmsConfig.js', serializeCmsConfigModule(localCfg), token, msg);
      }
      setPublishStatus(`Published cleanly to ${owner}/${repo}@${branch}! Live site rebuild will run automatically.`);
      setIsDirty(false);
      setStatusText('Published to GitHub');
      showToast('Published to GitHub!');
    } catch (err) {
      setPublishStatus(`GitHub Publish Error: ${err.message}`);
      showToast('GitHub publish failed.');
    }
  };

  const handlePushFirebase = async () => {
    const dbUrl = (localCfg.firebaseDbUrl || '').trim();
    if (!dbUrl) return showToast('Enter Firebase Database JSON URL first.');
    setPublishStatus('Pushing live to Firebase...');
    try {
      const auth = (secrets.fbAuthToken || '').trim();
      const url = auth ? `${dbUrl}${dbUrl.includes('?') ? '&' : '?'}auth=${encodeURIComponent(auth)}` : dbUrl;
      const res = await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(draft) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      updateCfgField('provider', 'firebase');
      savePortfolioData(draft);
      setIsDirty(false);
      setStatusText('Synced to Firebase');
      setPublishStatus('Pushed live to Firebase Realtime Database! Hosted site syncs automatically.');
      showToast('Firebase updated!');
    } catch (err) {
      setPublishStatus(`Firebase Push Error: ${err.message}`);
      showToast('Firebase push failed.');
    }
  };

  const handlePullFirebase = async () => {
    const dbUrl = (localCfg.firebaseDbUrl || '').trim();
    if (!dbUrl) return showToast('Enter Firebase Database JSON URL first.');
    try {
      const res = await fetch(dbUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const remote = await res.json();
      if (remote && typeof remote === 'object') {
        const merged = mergePortfolioData(INITIAL_PORTFOLIO_DATA, remote);
        setDraft(merged);
        savePortfolioData(merged);
        setIsDirty(false);
        setStatusText('Pulled from Firebase');
        setPublishStatus('Pulled latest portfolio data from Firebase.');
        showToast('Pulled from Firebase!');
      }
    } catch (err) {
      setPublishStatus(`Firebase Pull Error: ${err.message}`);
      showToast('Firebase pull failed.');
    }
  };

  const handleSignInSupabase = async () => {
    const url = (localCfg.supabaseUrl || '').replace(/\/+$/, '').trim();
    const anonKey = (localCfg.supabaseAnonKey || '').trim();
    const email = (secrets.sbEmail || '').trim();
    const password = secrets.sbPassword || '';
    if (!url || !anonKey || !email || !password) return showToast('Fill Supabase URL, Anon Key, Email & Password.');
    setPublishStatus('Signing into Supabase...');
    try {
      const res = await fetch(`${url}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: { apikey: anonKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const json = await res.json();
      if (!res.ok || !json.access_token) throw new Error(json.error_description || json.msg || `HTTP ${res.status}`);
      updateSecret('sbAccessToken', json.access_token);
      setPublishStatus(`Signed in to Supabase as ${email}. Ready to push live updates!`);
      showToast('Supabase signed in!');
    } catch (err) {
      setPublishStatus(`Supabase Auth Error: ${err.message}`);
      showToast('Supabase login failed.');
    }
  };

  const handlePushSupabase = async () => {
    const url = (localCfg.supabaseUrl || '').replace(/\/+$/, '').trim();
    const anonKey = (localCfg.supabaseAnonKey || '').trim();
    const table = (localCfg.supabaseTable || 'portfolio_cms').trim();
    const rowId = (localCfg.supabaseRowId || 'main').trim();
    const jwt = (secrets.sbAccessToken || '').trim() || anonKey;
    if (!url || !anonKey) return showToast('Enter Supabase Project URL and Anon Key first.');
    setPublishStatus('Pushing live to Supabase...');
    try {
      const res = await fetch(`${url}/rest/v1/${encodeURIComponent(table)}`, {
        method: 'POST',
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${jwt}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify({ id: rowId, payload: draft, updated_at: new Date().toISOString() })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${await res.text()}`);
      updateCfgField('provider', 'supabase');
      savePortfolioData(draft);
      setIsDirty(false);
      setStatusText('Synced to Supabase');
      setPublishStatus(`Synced row "${rowId}" to Supabase table "${table}"!`);
      showToast('Supabase updated!');
    } catch (err) {
      setPublishStatus(`Supabase Push Error: ${err.message}`);
      showToast('Supabase push failed.');
    }
  };

  const handlePullSupabase = async () => {
    const url = (localCfg.supabaseUrl || '').replace(/\/+$/, '').trim();
    const anonKey = (localCfg.supabaseAnonKey || '').trim();
    const table = (localCfg.supabaseTable || 'portfolio_cms').trim();
    const rowId = (localCfg.supabaseRowId || 'main').trim();
    if (!url || !anonKey) return showToast('Enter Supabase Project URL and Anon Key first.');
    try {
      const res = await fetch(`${url}/rest/v1/${encodeURIComponent(table)}?id=eq.${encodeURIComponent(rowId)}&select=payload`, {
        cache: 'no-store',
        headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      const payload = Array.isArray(rows) && rows[0] ? rows[0].payload : null;
      if (!payload) throw new Error('Row not found');
      const merged = mergePortfolioData(INITIAL_PORTFOLIO_DATA, payload);
      setDraft(merged);
      savePortfolioData(merged);
      setIsDirty(false);
      setStatusText('Pulled from Supabase');
      setPublishStatus('Pulled latest portfolio data from Supabase.');
      showToast('Pulled from Supabase!');
    } catch (err) {
      setPublishStatus(`Supabase Pull Error: ${err.message}`);
      showToast('Supabase pull failed.');
    }
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    const storedHash = localStorage.getItem(PIN_HASH_KEY) || DEFAULT_PIN_HASH;
    if (hashPin(pinInput.trim()) === storedHash) {
      sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Default initial PIN is 1425.');
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem(SESSION_UNLOCK_KEY);
    setPinInput('');
    setUnlocked(false);
  };

  if (!unlocked) {
    return (
      <div className="admin-lock-screen">
        <form className="admin-lock-card" onSubmit={handleUnlock}>
          <div className="admin-lock-badge">Private Split Admin</div>
          <h1 className="admin-lock-title">Portfolio Studio</h1>
          <p className="admin-lock-sub">
            Enter your Admin PIN to edit content, publish to GitHub, or sync live to Firebase / Supabase.
          </p>
          <input
            type="password"
            className="admin-pin-input"
            placeholder="••••"
            autoFocus
            autoComplete="current-password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
          />
          <div className="admin-lock-error">{pinError}</div>
          <button type="submit" className="admin-btn admin-btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 12 }}>
            Unlock Admin Studio
          </button>
          <div className="admin-lock-hint">
            Default initial PIN: <strong>1425</strong> (change inside Raw JSON &amp; Security tab)
          </div>
        </form>
      </div>
    );
  }

  const TABS = [
    { id: 'personal', label: 'Personal & Hero', count: (draft.personal?.roles || []).length },
    { id: 'about', label: 'About & Pillars', count: (draft.about?.pillars || []).length },
    {
      id: 'journey',
      label: 'My Journey',
      count: (draft.workExperience || []).length + (draft.education || []).length + (draft.leadership || []).length
    },
    { id: 'projects', label: 'Projects', count: (draft.projects || []).length },
    { id: 'services', label: 'Services', count: (draft.services || []).length },
    { id: 'skills', label: 'Skills & Tools', count: (draft.technologies || []).length },
    { id: 'contact', label: 'Contact', count: (draft.contact?.channels || []).length },
    { id: 'publish', label: 'Publish & Cloud Sync', count: localCfg.provider === 'none' ? 'Local' : localCfg.provider.toUpperCase() },
    { id: 'json', label: 'Raw JSON & Security', count: 'PIN' }
  ];

  const activeInfo = TABS.find((t) => t.id === activeTab) || TABS[0];

  const renderInput = (label, path, opts = {}) => {
    const raw = getByPath(draft, path);
    const val = Array.isArray(raw) ? raw.join(', ') : (raw ?? '');
    return (
      <div className="admin-field">
        <label className="admin-label">{label}</label>
        <input
          type={opts.type || 'text'}
          className="admin-input"
          value={val}
          placeholder={opts.placeholder || ''}
          onChange={(e) => {
            const v = opts.csv ? e.target.value.split(',').map((s) => s.trim()).filter(Boolean) : e.target.value;
            setField(path, v);
          }}
        />
        {opts.help && <span className="admin-help">{opts.help}</span>}
      </div>
    );
  };

  const renderTextarea = (label, path, opts = {}) => {
    const raw = getByPath(draft, path);
    const val = Array.isArray(raw) ? raw.join('\n') : (raw ?? '');
    return (
      <div className="admin-field">
        <label className="admin-label">{label}</label>
        <textarea
          className="admin-textarea"
          style={opts.minHeight ? { minHeight: opts.minHeight } : undefined}
          placeholder={opts.placeholder || ''}
          value={val}
          onChange={(e) => {
            const v = opts.lines ? e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) : e.target.value;
            setField(path, v);
          }}
        />
        {opts.help && <span className="admin-help">{opts.help}</span>}
      </div>
    );
  };

  const renderControls = (path, idx, total) => (
    <div className="admin-item-actions">
      <button type="button" className="admin-btn admin-btn-sm" disabled={idx === 0} onClick={() => handleArrayAction('up', path, idx)}>Up</button>
      <button type="button" className="admin-btn admin-btn-sm" disabled={idx >= total - 1} onClick={() => handleArrayAction('down', path, idx)}>Down</button>
      <button type="button" className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => handleArrayAction('remove', path, idx)}>Delete</button>
    </div>
  );

  const supabaseSql =
`create table if not exists portfolio_cms (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz default now()
);
alter table portfolio_cms enable row level security;
create policy "Public read portfolio" on portfolio_cms for select using (true);
create policy "Auth write portfolio" on portfolio_cms for all using (auth.role() = 'authenticated');`;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand-box">
          <div className="admin-brand-kicker">Split CMS Studio</div>
          <div className="admin-brand-name">{draft.personal?.shortName || 'Naveen'} Admin</div>
        </div>

        <nav className="admin-nav-list" aria-label="Admin sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`admin-nav-btn${activeTab === t.id ? ' active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              <span>{t.label}</span>
              <span className="admin-nav-count">{t.count}</span>
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-btn">Open Portfolio Site</Link>
          <button type="button" className="admin-btn admin-btn-danger" id="btnLockAdmin" onClick={handleLock}>Lock Admin</button>
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-mobile-tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`admin-nav-btn${activeTab === t.id ? ' active' : ''}`}
              onClick={(e) => {
                setActiveTab(t.id);
                e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <header className="admin-topbar">
          <div className="admin-topbar-title-wrap">
            <h1>{activeInfo.label}</h1>
            <div className="admin-status-pill">
              <span className={`admin-status-dot${isDirty ? ' is-dirty' : ''}`} id="adminStatusDot" />
              <span id="adminStatusText">{statusText}</span>
            </div>
          </div>

          <div className="admin-topbar-actions">
            {installPrompt && (
              <button type="button" className="admin-btn admin-btn-primary" onClick={handleInstallApp}>
                Install Admin App
              </button>
            )}
            <button type="button" className="admin-btn admin-btn-primary" id="btnSaveLocal" onClick={handleSaveLocal}>Save Local</button>
            <button type="button" className="admin-btn admin-btn-blue" onClick={() => setActiveTab('publish')}>Publish / Cloud</button>
            <Link to="/" className="admin-btn">View Site</Link>
            <Link to="/projects" className="admin-btn">Projects</Link>
            <button type="button" className="admin-btn admin-btn-danger admin-mobile-lock-btn" id="btnLockAdminMobile" onClick={handleLock}>Lock</button>
          </div>
        </header>

        <main className="admin-content" id="adminContentArea">
          {activeTab === 'personal' && (
            <>
              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Hero &amp; Identity</h2>
                    <p className="admin-card-sub">Controls Hero text, studio label, portraits, and rotating roles.</p>
                  </div>
                </div>
                <div className="admin-grid-3">
                  {renderInput('Full Name', 'personal.name')}
                  {renderInput('Short Name', 'personal.shortName')}
                  {renderInput('Header Studio Label', 'personal.brandStudio')}
                </div>
                <div className="admin-grid-2">
                  {renderInput('Hero Eyebrow', 'personal.greeting')}
                  {renderInput('Primary Role Title', 'personal.title')}
                </div>
                {renderTextarea('Hero Bio (Short Intro)', 'personal.heroBio')}
                {renderTextarea('Summary Bio (CV & Footer)', 'personal.bio')}
                {renderTextarea('Hero Rotating Roles (One per line)', 'personal.roles', { lines: true })}
                <div className="admin-grid-2">
                  {renderInput('Hero Portrait Asset Path / URL', 'personal.heroPortraitImage')}
                  {renderInput('About Portrait Asset Path / URL', 'personal.portraitImage')}
                </div>
                <div className="admin-grid-2">
                  {renderInput('Years of Experience (About Stat)', 'personal.yearsExperience', { placeholder: '2+' })}
                  {renderInput('Happy Clients (About Stat)', 'personal.happyClients', { placeholder: '15+' })}
                </div>
              </div>

              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">About Quick Stats</h2>
                    <p className="admin-card-sub">Stats array stored in portfolioData.</p>
                  </div>
                  <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => handleAddItem('personal.stats')}>+ Add Stat</button>
                </div>
                <div className="admin-repeater-list">
                  {(draft.personal?.stats || []).map((s, idx, arr) => (
                    <div key={idx} className="admin-item-card">
                      <div className="admin-item-head">
                        <span className="admin-item-title">Stat #{idx + 1}: {s.value} {s.label}</span>
                        {renderControls('personal.stats', idx, arr.length)}
                      </div>
                      <div className="admin-grid-3">
                        {renderInput('Value', `personal.stats[${idx}].value`)}
                        {renderInput('Label', `personal.stats[${idx}].label`)}
                        {renderInput('Subtext', `personal.stats[${idx}].sub`)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'about' && (
            <>
              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">About Story</h2>
                    <p className="admin-card-sub">Main heading and editorial story paragraphs.</p>
                  </div>
                </div>
                {renderInput('Section Heading', 'about.heading')}
                {renderTextarea('About Paragraphs (One paragraph per line)', 'about.paragraphs', { lines: true, minHeight: '140px' })}
              </div>

              <div className="admin-section-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">Core Pillars</h2>
                  <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => handleAddItem('about.pillars')}>+ Add Pillar</button>
                </div>
                <div className="admin-repeater-list">
                  {(draft.about?.pillars || []).map((pl, idx, arr) => (
                    <div key={idx} className="admin-item-card">
                      <div className="admin-item-head">
                        <span className="admin-item-title">{pl.title || `Pillar ${idx + 1}`}</span>
                        {renderControls('about.pillars', idx, arr.length)}
                      </div>
                      <div className="admin-grid-2">
                        {renderInput('Title', `about.pillars[${idx}].title`)}
                        {renderInput('Icon Key (layout, code, video, cpu)', `about.pillars[${idx}].icon`)}
                      </div>
                      {renderTextarea('Description', `about.pillars[${idx}].desc`)}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'journey' && (
            <div className="admin-section-card">
              <div className="admin-subtabs">
                <button type="button" className={`admin-subtab-btn${journeySubTab === 'experience' ? ' active' : ''}`} onClick={() => setJourneySubTab('experience')}>
                  Experience ({(draft.workExperience || []).length})
                </button>
                <button type="button" className={`admin-subtab-btn${journeySubTab === 'education' ? ' active' : ''}`} onClick={() => setJourneySubTab('education')}>
                  Education ({(draft.education || []).length})
                </button>
                <button type="button" className={`admin-subtab-btn${journeySubTab === 'club' ? ' active' : ''}`} onClick={() => setJourneySubTab('club')}>
                  Club Service ({(draft.leadership || []).length})
                </button>
              </div>

              {journeySubTab === 'experience' && (
                <>
                  <div className="admin-card-head">
                    <div>
                      <h2 className="admin-card-title">Work Experience ({(draft.workExperience || []).length})</h2>
                      <p className="admin-card-sub">Displayed under My Journey → Experience.</p>
                    </div>
                    <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => handleAddItem('workExperience')}>+ Add Role</button>
                  </div>
                  <div className="admin-repeater-list">
                    {(draft.workExperience || []).map((item, idx, arr) => (
                      <div key={item.id || idx} className="admin-item-card">
                        <div className="admin-item-head">
                          <span className="admin-item-title">{item.role} · {item.company}</span>
                          {renderControls('workExperience', idx, arr.length)}
                        </div>
                        <div className="admin-grid-3">
                          {renderInput('Record ID', `workExperience[${idx}].id`)}
                          {renderInput('Role Title', `workExperience[${idx}].role`)}
                          {renderInput('Company', `workExperience[${idx}].company`)}
                        </div>
                        <div className="admin-grid-3">
                          {renderInput('Period', `workExperience[${idx}].period`)}
                          {renderInput('Location', `workExperience[${idx}].location`)}
                          {renderInput('Category Type', `workExperience[${idx}].type`)}
                        </div>
                        <label className="admin-checkbox-row">
                          <input
                            type="checkbox"
                            checked={Boolean(item.isCurrent)}
                            onChange={(e) => setField(`workExperience[${idx}].isCurrent`, e.target.checked)}
                          />
                          <span>Mark as Current Role</span>
                        </label>
                        {renderTextarea('Concise Summary', `workExperience[${idx}].summary`, { minHeight: '64px' })}
                        {renderTextarea('Highlights (One bullet per line)', `workExperience[${idx}].highlights`, { lines: true })}
                        <div className="admin-grid-2">
                          {renderInput('Skills (Comma-separated)', `workExperience[${idx}].tools`, { csv: true })}
                          {renderInput('Related Project IDs (Comma-separated)', `workExperience[${idx}].relatedProjectIds`, { csv: true })}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {journeySubTab === 'education' && (
                <>
                  <div className="admin-card-head">
                    <div>
                      <h2 className="admin-card-title">Education ({(draft.education || []).length})</h2>
                      <p className="admin-card-sub">Displayed under My Journey → Education.</p>
                    </div>
                    <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => handleAddItem('education')}>+ Add Education</button>
                  </div>
                  <div className="admin-repeater-list">
                    {(draft.education || []).map((item, idx, arr) => (
                      <div key={item.id || idx} className="admin-item-card">
                        <div className="admin-item-head">
                          <span className="admin-item-title">{item.degree} · {item.institution}</span>
                          {renderControls('education', idx, arr.length)}
                        </div>
                        <div className="admin-grid-3">
                          {renderInput('Record ID', `education[${idx}].id`)}
                          {renderInput('Degree / Level', `education[${idx}].degree`)}
                          {renderInput('Institution', `education[${idx}].institution`)}
                        </div>
                        <div className="admin-grid-3">
                          {renderInput('Period', `education[${idx}].period`)}
                          {renderInput('Location', `education[${idx}].location`)}
                          {renderInput('Grade / Score', `education[${idx}].grade`)}
                        </div>
                        {renderTextarea('Summary Details', `education[${idx}].details`, { minHeight: '64px' })}
                        {renderTextarea('Highlights (One bullet per line)', `education[${idx}].highlights`, { lines: true })}
                        <div className="admin-grid-2">
                          {renderInput('Subjects / Skills (Comma-separated)', `education[${idx}].tools`, { csv: true })}
                          {renderInput('Related Project IDs (Comma-separated)', `education[${idx}].relatedProjectIds`, { csv: true })}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {journeySubTab === 'club' && (
                <>
                  <div className="admin-card-head">
                    <div>
                      <h2 className="admin-card-title">Club Service ({(draft.leadership || []).length})</h2>
                      <p className="admin-card-sub">Displayed under My Journey → Club Service.</p>
                    </div>
                    <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => handleAddItem('leadership')}>+ Add Club Role</button>
                  </div>
                  <div className="admin-repeater-list">
                    {(draft.leadership || []).map((item, idx, arr) => (
                      <div key={item.id || idx} className="admin-item-card">
                        <div className="admin-item-head">
                          <span className="admin-item-title">{item.role} · {item.organization}</span>
                          {renderControls('leadership', idx, arr.length)}
                        </div>
                        <div className="admin-grid-3">
                          {renderInput('Record ID', `leadership[${idx}].id`)}
                          {renderInput('Role Title', `leadership[${idx}].role`)}
                          {renderInput('Organization', `leadership[${idx}].organization`)}
                        </div>
                        <div className="admin-grid-3">
                          {renderInput('Period', `leadership[${idx}].period`)}
                          {renderInput('Location', `leadership[${idx}].location`)}
                          {renderInput('Type', `leadership[${idx}].type`)}
                        </div>
                        {renderTextarea('Concise Summary', `leadership[${idx}].summary`, { minHeight: '64px' })}
                        {renderTextarea('Highlights (One bullet per line)', `leadership[${idx}].highlights`, { lines: true })}
                        {renderInput('Skills (Comma-separated)', `leadership[${idx}].tools`, { csv: true })}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="admin-section-card">
              <div className="admin-card-head">
                <div>
                  <h2 className="admin-card-title">Projects &amp; Case Studies ({(draft.projects || []).length})</h2>
                  <p className="admin-card-sub">First 3 appear on Featured Projects; all appear on /projects.</p>
                </div>
                <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => handleAddItem('projects')}>+ Add Project</button>
              </div>
              <div className="admin-repeater-list">
                {(draft.projects || []).map((proj, idx, arr) => (
                  <div key={proj.id || idx} className="admin-item-card">
                    <div className="admin-item-head">
                      <span className="admin-item-title">#{idx + 1} · {proj.title}</span>
                      {renderControls('projects', idx, arr.length)}
                    </div>
                    <div className="admin-grid-3">
                      {renderInput('Project ID', `projects[${idx}].id`)}
                      {renderInput('Title', `projects[${idx}].title`)}
                      <div className="admin-field">
                        <label className="admin-label">Category Filter Type</label>
                        <select className="admin-select" value={proj.type || 'web'} onChange={(e) => setField(`projects[${idx}].type`, e.target.value)}>
                          {['web', 'design', 'ai', 'mobile'].map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="admin-grid-3">
                      {renderInput('Display Category', `projects[${idx}].category`)}
                      {renderInput('Floating Tag Badge', `projects[${idx}].tag`)}
                      {renderInput('Timeline / Period', `projects[${idx}].period`, { placeholder: 'May – Oct 2026' })}
                    </div>
                    <div className="admin-grid-3">
                      {renderInput('GitHub / Live URL (optional)', `projects[${idx}].githubUrl`, { placeholder: 'Leave empty to hide button' })}
                      {renderInput('Cover Image Path / URL', `projects[${idx}].coverImage`, { placeholder: '/assets/designs/my-project.jpg' })}
                      {renderInput('Design Files / Google Drive URL', `projects[${idx}].driveUrl`, { placeholder: 'https://drive.google.com/drive/folders/...' })}
                    </div>
                    <label className="admin-checkbox-row">
                      <input type="checkbox" checked={Boolean(proj.featured)} onChange={(e) => setField(`projects[${idx}].featured`, e.target.checked)} />
                      <span>Featured Project</span>
                    </label>
                    {renderTextarea('Short Description', `projects[${idx}].description`, { minHeight: '64px' })}
                    {renderTextarea('Case Study Highlights (One per line)', `projects[${idx}].highlights`, { lines: true })}
                    {renderInput('Tech Stack (Comma-separated)', `projects[${idx}].techStack`, { csv: true })}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="admin-section-card">
              <div className="admin-card-head">
                <div>
                  <h2 className="admin-card-title">Services I Offer ({(draft.services || []).length})</h2>
                </div>
                <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => handleAddItem('services')}>+ Add Service</button>
              </div>
              <div className="admin-repeater-list">
                {(draft.services || []).map((srv, idx, arr) => (
                  <div key={idx} className="admin-item-card">
                    <div className="admin-item-head">
                      <span className="admin-item-title">{srv.title}</span>
                      {renderControls('services', idx, arr.length)}
                    </div>
                    <div className="admin-grid-3">
                      {renderInput('Title', `services[${idx}].title`)}
                      {renderInput('Icon Key (layout, code, video, cpu)', `services[${idx}].icon`)}
                      <div className="admin-field">
                        <label className="admin-label">Color Theme</label>
                        <select className="admin-select" value={srv.colorTheme || 'blue'} onChange={(e) => setField(`services[${idx}].colorTheme`, e.target.value)}>
                          {['amber', 'purple', 'blue', 'teal'].map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                    {renderTextarea('Description', `services[${idx}].desc`, { minHeight: '64px' })}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <>
              <div className="admin-section-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">Tools &amp; Software Ecosystem ({(draft.technologies || []).length})</h2>
                  <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={() => handleAddItem('technologies')}>+ Add Tool</button>
                </div>
                <div className="admin-repeater-list">
                  {(draft.technologies || []).map((t, idx, arr) => (
                    <div key={idx} className="admin-item-card">
                      <div className="admin-item-head">
                        <span className="admin-item-title">{t.name}</span>
                        {renderControls('technologies', idx, arr.length)}
                      </div>
                      <div className="admin-grid-3">
                        {renderInput('Tool Name', `technologies[${idx}].name`)}
                        {renderInput('Icon Key', `technologies[${idx}].iconKey`)}
                        {renderInput('Category', `technologies[${idx}].category`)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="admin-section-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">Core Skill Categories ({(draft.skills || []).length})</h2>
                </div>
                <div className="admin-repeater-list">
                  {(draft.skills || []).map((c, idx) => (
                    <div key={idx} className="admin-item-card">
                      <div className="admin-item-head">
                        <span className="admin-item-title">{c.category} ({(c.items || []).length} skills)</span>
                      </div>
                      {renderInput('Category Title', `skills[${idx}].category`)}
                      {renderTextarea('Category Description', `skills[${idx}].description`, { minHeight: '60px' })}
                      <div className="admin-field">
                        <label className="admin-label">Skills in Group (One per line; optional &quot;Name | iconKey&quot;)</label>
                        <textarea
                          className="admin-textarea"
                          style={{ minHeight: 110 }}
                          value={(c.items || []).map((it) => `${it.name || ''}${it.icon ? ` | ${it.icon}` : ''}`).join('\n')}
                          onChange={(e) => {
                            const nextItems = e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean)
                              .map((line) => {
                                const parts = line.split('|').map((x) => x.trim());
                                return { name: parts[0], icon: parts[1] || 'spark' };
                              });
                            setField(`skills[${idx}].items`, nextItems);
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'contact' && (
            <>
              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Contact Details &amp; Copy</h2>
                    <p className="admin-card-sub">Updates hero links, contact section, CV sheet, and footer.</p>
                  </div>
                </div>
                <div className="admin-grid-2">
                  {renderInput('Section Heading', 'contact.heading')}
                  {renderInput('Section Subheading', 'contact.subheading')}
                </div>
                <div className="admin-grid-2">
                  {renderInput('Email', 'personal.email')}
                  {renderInput('Location', 'personal.location')}
                </div>
                <div className="admin-grid-2">
                  {renderInput('Phones (Comma-separated)', 'personal.phones', { csv: true })}
                  {renderInput('LinkedIn URL', 'personal.linkedin')}
                </div>
                {renderInput('GitHub URL', 'personal.github')}
                {renderInput('Design Files Google Drive URL', 'personal.designDriveUrl', { placeholder: 'https://drive.google.com/drive/folders/...' })}
              </div>

              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Direct Form Email Delivery</h2>
                    <p className="admin-card-sub">Receive contact messages directly in Gmail without opening a visitor mail app.</p>
                  </div>
                </div>
                <div className="admin-field">
                  <label className="admin-label">Form Delivery Mode</label>
                  <select className="admin-select" value={draft.contact?.formProvider || 'mailto'} onChange={(e) => setField('contact.formProvider', e.target.value)}>
                    <option value="mailto">Email App Fallback (mailto:)</option>
                    <option value="web3forms">Web3Forms API (Free Direct Inbox)</option>
                    <option value="formspree">Formspree Endpoint (Direct Inbox)</option>
                  </select>
                </div>
                <div className="admin-grid-2">
                  {renderInput('Web3Forms Access Key (web3forms.com)', 'contact.web3formsKey', { placeholder: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx' })}
                  {renderInput('Formspree Form Endpoint URL', 'contact.formspreeUrl', { placeholder: 'https://formspree.io/f/your_id' })}
                </div>
              </div>
            </>
          )}

          {activeTab === 'publish' && (
            <>
              <div className="admin-section-card" style={{ borderColor: 'rgba(199, 245, 46, 0.35)' }}>
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Update from Your Phone · 100% Free Setup</h2>
                    <p className="admin-card-sub">Edit anytime, anywhere — no laptop or paid hosting required.</p>
                  </div>
                  {installPrompt && (
                    <button type="button" className="admin-btn admin-btn-sm admin-btn-primary" onClick={handleInstallApp}>
                      Install NP Admin App
                    </button>
                  )}
                </div>
                <ol className="admin-steps-list">
                  <li><strong>Install on phone:</strong> Open <code>/admin</code> in Chrome (Android) → menu <strong>⋮ → Add to Home screen / Install app</strong> (or Safari on iPhone → <strong>Share → Add to Home Screen</strong>). It saves as its own <strong>NP Admin</strong> icon separate from your public portfolio.</li>
                  <li><strong>One-time free GitHub key:</strong> Create a free Fine-Grained Token on GitHub (<strong>Settings → Developer settings → Tokens → Fine-grained tokens</strong>) with <strong>Contents: Read &amp; Write</strong> permission on <strong>Naveen-Prasath---Portfolio</strong>, then paste it into <strong>Mode 2</strong> below.</li>
                  <li><strong>Publish live in 1 tap:</strong> Edit any project, Drive link, text, or date on your phone and tap <strong>Publish Live</strong> — GitHub Pages automatically rebuilds your live site in ~40 seconds!</li>
                </ol>
              </div>

              {publishStatus && (
                <div className="admin-section-card" style={{ borderColor: 'var(--accent-gold)', background: 'rgba(9, 62, 120, 0.22)' }}>
                  <strong style={{ color: 'var(--accent-gold)', display: 'block', marginBottom: 4 }}>Publish Status</strong>
                  <div style={{ fontSize: 13.5 }}>{publishStatus}</div>
                </div>
              )}

              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Mode 1 · Local Preview &amp; File Export</h2>
                    <p className="admin-card-sub">Works offline. Export src/data/portfolioData.js or data.json anytime.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="admin-btn admin-btn-primary" onClick={handleSaveLocal}>Save Local Preview</button>
                  <button type="button" className="admin-btn" onClick={() => { handleSaveLocal(); downloadTextFile('portfolioData.js', serializeDataJsModule(draft), 'application/javascript;charset=utf-8'); showToast('Downloaded portfolioData.js!'); }}>Download portfolioData.js</button>
                  <button type="button" className="admin-btn" onClick={() => { downloadTextFile('data.json', JSON.stringify(draft, null, 2) + '\n', 'application/json;charset=utf-8'); showToast('Downloaded data.json!'); }}>Download data.json</button>
                  <label className="admin-btn" style={{ cursor: 'pointer' }}>
                    <span>Import JSON</span>
                    <input
                      type="file"
                      accept="application/json,.json"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          try {
                            const merged = mergePortfolioData(INITIAL_PORTFOLIO_DATA, JSON.parse(reader.result));
                            setDraft(merged);
                            savePortfolioData(merged);
                            setIsDirty(false);
                            showToast('JSON imported!');
                          } catch (err) {
                            showToast(`Invalid JSON: ${err.message}`);
                          }
                        };
                        reader.readAsText(file);
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-btn admin-btn-danger"
                    onClick={() => {
                      if (!window.confirm('Reset all local edits back to default portfolio data?')) return;
                      const fresh = resetPortfolioData();
                      setDraft(fresh);
                      setIsDirty(false);
                      setStatusText('Reset to repo default');
                      showToast('Restored default data.');
                    }}
                  >
                    Reset to Default
                  </button>
                </div>
              </div>

              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Mode 2 · GitHub Auto-Publish (GitHub Pages / Netlify / Vercel)</h2>
                    <p className="admin-card-sub">Pushes updated portfolioData.js + public/data.json directly to your GitHub repo.</p>
                  </div>
                </div>
                <div className="admin-grid-3">
                  <div className="admin-field">
                    <label className="admin-label">GitHub Owner / Username</label>
                    <input type="text" className="admin-input" value={secrets.ghOwner ?? 'NaveenKitty14'} onChange={(e) => updateSecret('ghOwner', e.target.value)} />
                  </div>
                  <div className="admin-field">
                    <label className="admin-label">Repository Name</label>
                    <input type="text" className="admin-input" placeholder="Naveen-Prasath---Portfolio" value={secrets.ghRepo ?? 'Naveen-Prasath---Portfolio'} onChange={(e) => updateSecret('ghRepo', e.target.value)} />
                  </div>
                  <div className="admin-field">
                    <label className="admin-label">Branch</label>
                    <input type="text" className="admin-input" value={secrets.ghBranch || 'main'} onChange={(e) => updateSecret('ghBranch', e.target.value)} />
                  </div>
                </div>
                <div className="admin-field">
                  <label className="admin-label">GitHub Personal Access Token (Fine-grained Contents: Read &amp; Write)</label>
                  <input type="password" className="admin-input" placeholder="github_pat_..." value={secrets.ghToken || ''} onChange={(e) => updateSecret('ghToken', e.target.value)} />
                </div>
                <label className="admin-checkbox-row" style={{ marginBottom: 14 }}>
                  <input type="checkbox" checked={Boolean(secrets.ghIncludeConfig)} onChange={(e) => updateSecret('ghIncludeConfig', e.target.checked)} />
                  <span>Also commit public src/data/cmsConfig.js (when using Firebase or Supabase live sync)</span>
                </label>
                <div>
                  <button type="button" className="admin-btn admin-btn-blue" onClick={handlePublishGitHub}>Publish Live to GitHub Repo</button>
                </div>
              </div>

              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Mode 3 · Live Cloud Sync (Firebase / Supabase Split Control)</h2>
                    <p className="admin-card-sub">Edit live from any device without re-deploying.</p>
                  </div>
                </div>

                <div className="admin-grid-2" style={{ marginBottom: 12 }}>
                  <div className="admin-field">
                    <label className="admin-label">Active Public Data Provider</label>
                    <select className="admin-select" value={localCfg.provider || 'none'} onChange={(e) => updateCfgField('provider', e.target.value)}>
                      <option value="none">None (Static portfolioData.js only)</option>
                      <option value="firebase">Firebase Realtime Database</option>
                      <option value="supabase">Supabase (PostgreSQL REST)</option>
                      <option value="json">Static /data.json URL</option>
                    </select>
                  </div>
                  <div className="admin-field" style={{ justifyContent: 'flex-end' }}>
                    <button type="button" className="admin-btn" onClick={() => { downloadTextFile('cmsConfig.js', serializeCmsConfigModule(localCfg), 'application/javascript;charset=utf-8'); showToast('Downloaded cmsConfig.js!'); }}>
                      Download src/data/cmsConfig.js
                    </button>
                  </div>
                </div>

                <div className="admin-item-card" style={{ marginBottom: 14 }}>
                  <div className="admin-item-head"><span className="admin-item-title">Option A · Firebase Realtime Database</span></div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label className="admin-label">Firebase Database JSON URL</label>
                      <input type="text" className="admin-input" placeholder="https://your-app-default-rtdb.firebaseio.com/portfolio.json" value={localCfg.firebaseDbUrl || ''} onChange={(e) => updateCfgField('firebaseDbUrl', e.target.value.trim())} />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Optional Auth Token / DB Secret</label>
                      <input type="password" className="admin-input" placeholder="Optional token" value={secrets.fbAuthToken || ''} onChange={(e) => updateSecret('fbAuthToken', e.target.value)} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    <button type="button" className="admin-btn admin-btn-blue admin-btn-sm" onClick={handlePushFirebase}>Push Live to Firebase</button>
                    <button type="button" className="admin-btn admin-btn-sm" onClick={handlePullFirebase}>Pull from Firebase</button>
                  </div>
                </div>

                <div className="admin-item-card">
                  <div className="admin-item-head"><span className="admin-item-title">Option B · Supabase</span></div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label className="admin-label">Supabase Project URL</label>
                      <input type="text" className="admin-input" placeholder="https://xyz.supabase.co" value={localCfg.supabaseUrl || ''} onChange={(e) => updateCfgField('supabaseUrl', e.target.value.trim())} />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Public Anon Key</label>
                      <input type="text" className="admin-input" placeholder="eyJhbGciOi..." value={localCfg.supabaseAnonKey || ''} onChange={(e) => updateCfgField('supabaseAnonKey', e.target.value.trim())} />
                    </div>
                  </div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label className="admin-label">Table Name</label>
                      <input type="text" className="admin-input" value={localCfg.supabaseTable || 'portfolio_cms'} onChange={(e) => updateCfgField('supabaseTable', e.target.value.trim())} />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Row ID</label>
                      <input type="text" className="admin-input" value={localCfg.supabaseRowId || 'main'} onChange={(e) => updateCfgField('supabaseRowId', e.target.value.trim())} />
                    </div>
                  </div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label className="admin-label">Admin Login Email (Supabase Auth)</label>
                      <input type="email" className="admin-input" placeholder="you@email.com" value={secrets.sbEmail || ''} onChange={(e) => updateSecret('sbEmail', e.target.value)} />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Admin Login Password</label>
                      <input type="password" className="admin-input" value={secrets.sbPassword || ''} onChange={(e) => updateSecret('sbPassword', e.target.value)} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                    <button type="button" className="admin-btn admin-btn-sm" onClick={handleSignInSupabase}>Sign In to Supabase</button>
                    <button type="button" className="admin-btn admin-btn-blue admin-btn-sm" onClick={handlePushSupabase}>Push Live to Supabase</button>
                    <button type="button" className="admin-btn admin-btn-sm" onClick={handlePullSupabase}>Pull from Supabase</button>
                  </div>
                  <details>
                    <summary className="admin-label" style={{ cursor: 'pointer' }}>Show one-time Supabase SQL setup</summary>
                    <pre className="admin-code-pre" style={{ marginTop: 8 }}>{supabaseSql}</pre>
                  </details>
                </div>
              </div>
            </>
          )}

          {activeTab === 'json' && (
            <>
              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Admin PIN Security</h2>
                    <p className="admin-card-sub">Change the PIN used to unlock /admin (default initial PIN is 1425).</p>
                  </div>
                </div>
                <div className="admin-grid-3">
                  <div className="admin-field">
                    <label className="admin-label">Current PIN</label>
                    <input type="password" className="admin-input" placeholder="1425" value={curPin} onChange={(e) => setCurPin(e.target.value)} />
                  </div>
                  <div className="admin-field">
                    <label className="admin-label">New PIN</label>
                    <input type="password" className="admin-input" placeholder="New PIN" value={newPin} onChange={(e) => setNewPin(e.target.value)} />
                  </div>
                  <div className="admin-field" style={{ justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="admin-btn admin-btn-primary"
                      onClick={() => {
                        const stored = localStorage.getItem(PIN_HASH_KEY) || DEFAULT_PIN_HASH;
                        if (hashPin(curPin) !== stored) return showToast('Current PIN is incorrect.');
                        if (newPin.trim().length < 4) return showToast('New PIN must be at least 4 characters.');
                        localStorage.setItem(PIN_HASH_KEY, hashPin(newPin.trim()));
                        setCurPin('');
                        setNewPin('');
                        showToast('Admin PIN updated!');
                      }}
                    >
                      Update Admin PIN
                    </button>
                  </div>
                </div>
              </div>

              <div className="admin-section-card">
                <div className="admin-card-head">
                  <div>
                    <h2 className="admin-card-title">Raw PORTFOLIO_DATA JSON</h2>
                    <p className="admin-card-sub">Edit any field directly and apply.</p>
                  </div>
                  <button
                    type="button"
                    className="admin-btn admin-btn-sm admin-btn-primary"
                    onClick={() => {
                      try {
                        const parsed = JSON.parse(rawJsonDraft);
                        const merged = mergePortfolioData(INITIAL_PORTFOLIO_DATA, parsed);
                        setDraft(merged);
                        savePortfolioData(merged);
                        setIsDirty(false);
                        setStatusText('Raw JSON applied');
                        showToast('Raw JSON applied and saved locally!');
                      } catch (err) {
                        showToast(`JSON Syntax Error: ${err.message}`);
                      }
                    }}
                  >
                    Apply JSON Changes
                  </button>
                </div>
                <textarea
                  className="admin-textarea"
                  style={{ minHeight: 420, fontFamily: 'ui-monospace,Consolas,monospace', fontSize: 12 }}
                  value={rawJsonDraft}
                  onChange={(e) => setRawJsonDraft(e.target.value)}
                />
              </div>
            </>
          )}
        </main>
      </div>

      {isDirty && (
        <div className="admin-mobile-savebar" role="region" aria-label="Quick save actions">
          <button type="button" className="admin-btn admin-btn-primary" onClick={handleSaveLocal}>
            Save Draft
          </button>
          <button
            type="button"
            className="admin-btn admin-btn-blue"
            onClick={() => {
              if ((secrets.ghToken || '').trim()) handlePublishGitHub();
              else setActiveTab('publish');
            }}
          >
            {(secrets.ghToken || '').trim() ? 'Publish Live' : 'Setup Publish'}
          </button>
        </div>
      )}

      {toastMsg && <div className="admin-toast show">{toastMsg}</div>}
    </div>
  );
}
