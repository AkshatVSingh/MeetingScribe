import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts';
import { translations, LANGUAGE_LIST, detectLanguage } from './i18n/translations';
import { transcribeWithGroq, isValidGroqKey } from './groq';
import { useAudioRecorder } from './useAudioRecorder';
import './App.css';

// ─── AI Detection Patterns ─────────────────────────────────────────────────────
const PATTERNS = {
  actions: {
    keywords:  ['ACTION','TASK','TODO','DELIVERABLE','ASSIGN','FOLLOW UP','NEED TO','MUST','COMPLETE','FINISH','IMPLEMENT','RESPONSIBLE'],
    owners:    /(?:^|\s)([A-Z][a-z]+)\s+(?:WILL|NEEDS TO|MUST|SHOULD|TO)\s/g,
    deadlines: /(?:BY|BEFORE|UNTIL|DEADLINE)\s+([A-Z][a-z]+\s+\d{1,2}|NEXT\s+\w+|THIS\s+\w+)/gi,
    priority:  { CRITICAL: ['URGENT','ASAP','CRITICAL','IMMEDIATELY'], HIGH: ['IMPORTANT','PRIORITY','SOON'] },
  },
  decisions: {
    keywords: ['DECIDED','APPROVED','CONFIRMED','AGREED','RESOLVED','CONCLUDED'],
    impact:   { HIGH: ['STRATEGIC','MAJOR','SIGNIFICANT','CRITICAL'], MEDIUM: ['IMPORTANT','NOTABLE'] },
  },
  risks: {
    keywords: ['RISK','CONCERN','ISSUE','PROBLEM','BLOCKER','CHALLENGE'],
    severity: { CRITICAL: ['CRITICAL','SEVERE','MAJOR'], HIGH: ['SIGNIFICANT','IMPORTANT'] },
  },
  questions: { starters: ['WHAT','HOW','WHY','WHEN','WHERE','WHO','WHICH','CAN','SHOULD'] },
};

const ACCENT_COLORS = { CRITICAL:'#ff4d6a', HIGH:'#f59e0b', MEDIUM:'#38bdf8', NORMAL:'#6c63ff', LOW:'#9898aa' };
const TAG_PRESETS   = ['Product','Engineering','Marketing','Sales','Design','Finance','HR','Strategy','All-hands','1:1'];

// Speech recognition language codes (BCP-47 for Web Speech API)
const SPEECH_LANGS = [
  { code: 'en-US',  label: 'English (US)' },
  { code: 'en-GB',  label: 'English (UK)' },
  { code: 'es-ES',  label: 'Español' },
  { code: 'fr-FR',  label: 'Français' },
  { code: 'de-DE',  label: 'Deutsch' },
  { code: 'pt-BR',  label: 'Português' },
  { code: 'hi-IN',  label: 'हिन्दी' },
  { code: 'ja-JP',  label: '日本語' },
  { code: 'ko-KR',  label: '한국어' },
  { code: 'zh-CN',  label: '中文（简体）' },
  { code: 'zh-TW',  label: '中文（繁體）' },
  { code: 'ar-SA',  label: 'العربية' },
  { code: 'ru-RU',  label: 'Русский' },
  { code: 'id-ID',  label: 'Bahasa Indonesia' },
  { code: 'tr-TR',  label: 'Türkçe' },
  { code: 'it-IT',  label: 'Italiano' },
  { code: 'nl-NL',  label: 'Nederlands' },
  { code: 'pl-PL',  label: 'Polski' },
  { code: 'th-TH',  label: 'ภาษาไทย' },
  { code: 'vi-VN',  label: 'Tiếng Việt' },
];

// ─── Storage ───────────────────────────────────────────────────────────────────
const store = {
  get: (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback; }
    catch { return fallback; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
};

// ─── Helpers ───────────────────────────────────────────────────────────────────
const fmtTime = (secs) => {
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
};
const fmtDate      = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
const fmtDateShort = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month:'short', day:'numeric' });
const uid          = () => `${Date.now()}-${Math.random().toString(36).slice(2,7)}`;

// Confidence → CSS class
const confClass = (c) => c >= 85 ? 'high' : c >= 65 ? 'med' : 'low';

// ─── Error Boundary ────────────────────────────────────────────────────────────
class ErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(e) { return { error: e }; }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="error-screen">
        <div className="error-icon">⚠</div>
        <h2>Something went wrong</h2>
        <p>{this.state.error.message}</p>
        <button onClick={() => this.setState({ error: null })}>Try Again</button>
      </div>
    );
  }
}

// ─── Icons ─────────────────────────────────────────────────────────────────────
const I = {
  Plus:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>,
  Grid:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  Chart:   () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Globe:   () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Sun:     () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  Moon:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  Search:  () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  Back:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>,
  X:       () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  Copy:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
  Trash:   () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
  Mic:     () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>,
  Tag:     () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  Kb:      () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>,
  Check:   () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  Chevron: () => <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>,
  Key:     () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="7.5" cy="15.5" r="5.5"/><path d="M21 2l-9.6 9.6"/><path d="M15.5 7.5l3 3L22 7l-3-3"/></svg>,
  Spark:   () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  Eye:     () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  EyeOff:  () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
};

// ─── PWA ───────────────────────────────────────────────────────────────────────
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/MeetingScribe/sw.js').catch(() => {}));
}

// ══════════════════════════════════════════════════════════════════════════════
// UI Sub-components
// ══════════════════════════════════════════════════════════════════════════════

function LangSelector({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const current  = LANGUAGE_LIST.find((l) => l.code === lang);
  const filtered = LANGUAGE_LIST.filter((l) =>
    l.nativeName.toLowerCase().includes(query.toLowerCase()) ||
    l.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="lang-selector" ref={ref}>
      <button className="lang-btn" onClick={() => setOpen((o) => !o)}>
        <I.Globe /><span>{current?.nativeName}</span><I.Chevron />
      </button>
      {open && (
        <div className="lang-dropdown">
          <div className="lang-search">
            <I.Search />
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search language…" />
          </div>
          <div className="lang-list">
            {filtered.map((l) => (
              <button key={l.code} className={`lang-option ${l.code === lang ? 'active' : ''}`}
                onClick={() => { setLang(l.code); store.set('ms_lang', l.code); setOpen(false); setQuery(''); }}>
                {l.code === lang && <I.Check />}
                <span className="lang-native">{l.nativeName}</span>
                <span className="lang-english">{l.name}</span>
                {l.dir === 'rtl' && <span className="rtl-tag">RTL</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="search-bar">
      <I.Search />
      <input className="search-input" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {value && <button className="search-clear" onClick={() => onChange('')}><I.X /></button>}
    </div>
  );
}

function TagPicker({ tags, onChange }) {
  const [custom, setCustom] = useState('');
  const add = (t) => { if (!tags.includes(t)) onChange([...tags, t]); };
  const rem = (t) => onChange(tags.filter((x) => x !== t));
  const addCustom = () => { if (custom.trim()) { add(custom.trim()); setCustom(''); } };
  return (
    <div className="tag-picker">
      {tags.length > 0 && (
        <div className="tags-active">
          {tags.map((t) => (
            <span key={t} className="tag active"><I.Tag />{t}<button onClick={() => rem(t)}><I.X /></button></span>
          ))}
        </div>
      )}
      <div className="tag-presets">
        {TAG_PRESETS.filter((t) => !tags.includes(t)).map((t) => (
          <button key={t} className="tag preset" onClick={() => add(t)}><I.Tag />{t}</button>
        ))}
      </div>
      <div className="tag-custom-row">
        <input value={custom} onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addCustom()} placeholder="Custom tag…" className="tag-input" />
        <button className="tag-add-btn" onClick={addCustom}>Add</button>
      </div>
    </div>
  );
}

function ShortcutsModal({ onClose }) {
  const shortcuts = [
    ['Ctrl+N','New session'], ['Ctrl+L','Open library'], ['Ctrl+S','Stop & save'],
    ['Ctrl+T','Toggle theme'], ['Ctrl+K','Keyboard shortcuts'], ['Space','Pause/resume recording'],
    ['Enter','Start recording (setup)'], ['Escape','Go back / close'],
  ];
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><h3>Keyboard Shortcuts</h3><button className="modal-close" onClick={onClose}><I.X /></button></div>
        <div className="shortcut-list">
          {shortcuts.map(([k, d]) => <div key={k} className="shortcut-row"><kbd>{k}</kbd><span>{d}</span></div>)}
        </div>
      </div>
    </div>
  );
}

// Groq API key setup modal
function GroqSetupModal({ onSave, onSkip }) {
  const [key, setKey]     = useState('');
  const [show, setShow]   = useState(false);
  const [error, setError] = useState('');

  const save = () => {
    if (!isValidGroqKey(key)) { setError('Key must start with gsk_ and be at least 20 characters.'); return; }
    onSave(key.trim());
  };

  return (
    <div className="modal-backdrop">
      <div className="modal groq-modal">
        <div className="modal-header">
          <div className="modal-header-icon"><I.Spark /></div>
          <h3>Add Groq Whisper (Optional)</h3>
        </div>
        <div className="groq-modal-body">
          <p className="groq-desc">
            MeetingScribe uses your browser's built-in speech recognition instantly.<br />
            Add a <strong>free Groq API key</strong> to also get Whisper-quality transcription
            that <em>replaces</em> each segment with a more accurate version.
          </p>
          <div className="groq-benefits">
            <div className="groq-benefit"><I.Check /><span>Higher accuracy, especially for technical terms</span></div>
            <div className="groq-benefit"><I.Check /><span>Real confidence scores per segment</span></div>
            <div className="groq-benefit"><I.Check /><span>Works for all 20 languages</span></div>
            <div className="groq-benefit"><I.Check /><span>Free — 7,200 minutes/day on Groq</span></div>
          </div>
          <a className="groq-link" href="https://console.groq.com/keys" target="_blank" rel="noreferrer">
            Get your free key at console.groq.com →
          </a>
          <div className="groq-key-row">
            <div className="groq-key-input-wrap">
              <I.Key />
              <input
                type={show ? 'text' : 'password'}
                value={key}
                onChange={(e) => { setKey(e.target.value); setError(''); }}
                placeholder="gsk_..."
                className="groq-key-input"
                onKeyDown={(e) => e.key === 'Enter' && save()}
              />
              <button className="groq-eye" onClick={() => setShow((s) => !s)}>
                {show ? <I.EyeOff /> : <I.Eye />}
              </button>
            </div>
          </div>
          {error && <div className="groq-error">{error}</div>}
          <div className="groq-actions">
            <button className="btn-secondary" onClick={onSkip}>Skip for now</button>
            <button className="btn-primary" onClick={save} disabled={!key.trim()}>
              <I.Spark /> Enable Whisper
            </button>
          </div>
          <p className="groq-note">Your key is stored only in your browser and never sent anywhere except Groq's API.</p>
        </div>
      </div>
    </div>
  );
}

// Animated waveform using real audio level
function AudioVisualizer({ level, active, bars = 28 }) {
  return (
    <div className={`waveform ${active ? 'active' : ''}`} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => {
        const center  = Math.abs(i - bars / 2) / (bars / 2);
        const natural = (1 - center * 0.6) * 100;
        const height  = active ? Math.max(4, (level * (natural / 100)) + Math.random() * 8) : 4;
        return (
          <div key={i} className="wave-bar"
            style={{
              height:           `${Math.min(32, height)}px`,
              animationDelay:   `${(i * 0.06) % 1.2}s`,
              opacity:          active ? 0.7 + (height / 100) * 0.3 : 0.3,
            }}
          />
        );
      })}
    </div>
  );
}

function ConfidenceMeter({ value }) {
  const color = value >= 85 ? '#22c55e' : value >= 65 ? '#f59e0b' : '#ff4d6a';
  return (
    <div className="confidence-meter" title={`Confidence: ${value}%`}>
      <div className="confidence-bar" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}

// Transcript segment — shows Web Speech text immediately, replaces with Whisper when ready
function TranscriptSegment({ seg }) {
  const [displayed, setDisplayed] = useState(seg.interim ? seg.text : '');

  // Typing effect for new interim text
  useEffect(() => {
    if (!seg.interim) { setDisplayed(seg.text); return; }
    let i = displayed.length;
    if (i >= seg.text.length) { setDisplayed(seg.text); return; }
    const id = setInterval(() => {
      i++;
      setDisplayed(seg.text.slice(0, i));
      if (i >= seg.text.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [seg.text]); // eslint-disable-line

  const cls = [
    'seg',
    seg.interim    ? 'seg-interim' : 'seg-final',
    seg.whisper    ? 'seg-whisper' : '',
    seg.whisper    ? `seg-conf-${confClass(seg.confidence)}` : '',
    seg.processing ? 'seg-processing' : '',
  ].filter(Boolean).join(' ');

  return (
    <span className={cls} title={seg.whisper ? `Whisper · ${seg.confidence}% confidence` : 'Web Speech'}>
      {displayed || seg.text}
      {seg.processing && <span className="seg-spinner" />}
      {seg.whisper && <span className="seg-conf-dot" style={{ background: seg.confidence >= 85 ? '#22c55e' : seg.confidence >= 65 ? '#f59e0b' : '#ff4d6a' }} />}
    </span>
  );
}

// ─── Analytics View ────────────────────────────────────────────────────────────
function AnalyticsView({ meetings }) {
  const stats = useMemo(() => {
    if (!meetings.length) return null;
    const totalDur       = meetings.reduce((s, m) => s + (m.duration || 0), 0);
    const totalWords     = meetings.reduce((s, m) => s + (m.wordCount || 0), 0);
    const totalActions   = meetings.reduce((s, m) => s + (m.actions?.length || 0), 0);
    const totalDecisions = meetings.reduce((s, m) => s + (m.decisions?.length || 0), 0);
    const totalRisks     = meetings.reduce((s, m) => s + (m.risks?.length || 0), 0);
    const avgConf        = Math.round(meetings.reduce((s, m) => s + (m.confidence || 0), 0) / meetings.length);
    const byDay = {};
    for (let i = 13; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const key = d.toISOString().split('T')[0];
      byDay[key] = { date: fmtDateShort(key), words: 0, sessions: 0 };
    }
    meetings.forEach((m) => { if (byDay[m.date]) { byDay[m.date].words += m.wordCount || 0; byDay[m.date].sessions += 1; } });
    const priorities = { CRITICAL: 0, HIGH: 0, NORMAL: 0 };
    meetings.forEach((m) => m.actions?.forEach((a) => { priorities[a.priority] = (priorities[a.priority] || 0) + 1; }));
    const priorityData = Object.entries(priorities).filter(([, v]) => v > 0).map(([k, v]) => ({ name: k, value: v, color: ACCENT_COLORS[k] }));
    const tagMap = {};
    meetings.forEach((m) => m.tags?.forEach((t) => { tagMap[t] = (tagMap[t] || 0) + 1; }));
    const topTags = Object.entries(tagMap).sort((a, b) => b[1] - a[1]).slice(0, 6);
    return { totalDur, totalWords, totalActions, totalDecisions, totalRisks, avgConf,
      avgDur: Math.round(totalDur / meetings.length), topTags, priorityData,
      timeline: Object.values(byDay), count: meetings.length };
  }, [meetings]);

  if (!stats) return (
    <div className="analytics-view">
      <div className="empty-state">
        <div className="empty-icon"><I.Chart /></div>
        <div className="empty-title">No data yet</div>
        <div className="empty-sub">Record some meetings to see analytics.</div>
      </div>
    </div>
  );

  const tooltipStyle = { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, fontSize:12 };
  const kpis = [
    { label:'Total Time',     value:fmtTime(stats.totalDur),            sub:`avg ${fmtTime(stats.avgDur)} / session` },
    { label:'Total Words',    value:stats.totalWords.toLocaleString(),   sub:`across ${stats.count} sessions` },
    { label:'Action Items',   value:stats.totalActions,                  sub:`${(stats.totalActions/stats.count).toFixed(1)} avg / session` },
    { label:'Decisions',      value:stats.totalDecisions,                sub:`${(stats.totalDecisions/stats.count).toFixed(1)} avg / session` },
    { label:'Risks Flagged',  value:stats.totalRisks,                    sub:'detected by AI patterns' },
    { label:'Avg Confidence', value:`${stats.avgConf}%`,                 sub:'speech recognition' },
  ];

  return (
    <div className="analytics-view">
      <div className="analytics-header">
        <h2 className="analytics-title">Analytics</h2>
        <p className="analytics-sub">Insights across {stats.count} session{stats.count !== 1 ? 's' : ''}</p>
      </div>
      <div className="kpi-grid">
        {kpis.map(({ label, value, sub }) => (
          <div key={label} className="kpi-card">
            <div className="kpi-value">{value}</div>
            <div className="kpi-label">{label}</div>
            <div className="kpi-sub">{sub}</div>
          </div>
        ))}
      </div>
      <div className="charts-row">
        <div className="chart-card wide">
          <div className="chart-title">Words per Day — last 14 days</div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={stats.timeline} margin={{ top:8, right:8, left:-20, bottom:0 }}>
              <defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6c63ff" stopOpacity={0.3}/><stop offset="95%" stopColor="#6c63ff" stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="date" tick={{ fontSize:10, fill:'var(--text-3)' }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize:10, fill:'var(--text-3)' }} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={tooltipStyle}/>
              <Area type="monotone" dataKey="words" stroke="#6c63ff" strokeWidth={2} fill="url(#wg)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {stats.priorityData.length > 0 && (
          <div className="chart-card">
            <div className="chart-title">Action Priorities</div>
            <div className="pie-wrapper">
              <ResponsiveContainer width="100%" height={140}>
                <PieChart><Pie data={stats.priorityData} cx="50%" cy="50%" innerRadius={38} outerRadius={58} dataKey="value" paddingAngle={3}>
                  {stats.priorityData.map((e, i) => <Cell key={i} fill={e.color}/>)}
                </Pie><Tooltip contentStyle={tooltipStyle}/></PieChart>
              </ResponsiveContainer>
              <div className="pie-legend">{stats.priorityData.map((d) => (
                <div key={d.name} className="pie-legend-item"><span className="pie-dot" style={{ background:d.color }}/><span>{d.name}</span><span className="pie-count">{d.value}</span></div>
              ))}</div>
            </div>
          </div>
        )}
        <div className="chart-card">
          <div className="chart-title">Sessions per Day — last 7 days</div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={stats.timeline.slice(-7)} margin={{ top:8, right:8, left:-20, bottom:0 }}>
              <XAxis dataKey="date" tick={{ fontSize:10, fill:'var(--text-3)' }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize:10, fill:'var(--text-3)' }} axisLine={false} tickLine={false} allowDecimals={false}/>
              <Tooltip contentStyle={tooltipStyle}/>
              <Bar dataKey="sessions" fill="#6c63ff" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {stats.topTags.length > 0 && (
        <div className="analytics-section">
          <div className="analytics-section-title">Top Tags</div>
          <div className="tag-stats">{stats.topTags.map(([tag, count]) => (
            <div key={tag} className="tag-stat"><span className="tag active"><I.Tag/>{tag}</span><span className="tag-stat-count">{count} session{count !== 1 ? 's' : ''}</span></div>
          ))}</div>
        </div>
      )}
      <div className="analytics-section">
        <div className="analytics-section-title">Recent Sessions</div>
        <div className="recent-list">{meetings.slice(0, 5).map((m) => (
          <div key={m.id} className="recent-item">
            <div className="recent-title">{m.title}</div>
            <div className="recent-meta">{fmtDate(m.date)} · {fmtTime(m.duration)} · {m.wordCount} words</div>
            <ConfidenceMeter value={m.confidence || 0}/>
          </div>
        ))}</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// Main App
// ══════════════════════════════════════════════════════════════════════════════
function App() {
  // ── Theme & UI language ────────────────────────────────────────────────────
  const [lang, setLang]   = useState(() => detectLanguage());
  const [theme, setTheme] = useState(() => {
    const s = store.get('ms_theme', null);
    return s ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });
  const T   = translations[lang]?.t ?? translations.en.t;
  const dir = translations[lang]?.dir ?? 'ltr';

  // ── Groq API key ───────────────────────────────────────────────────────────
  const [groqKey, setGroqKey]         = useState(() => store.get('ms_groq_key', ''));
  const [showGroqSetup, setGroqSetup] = useState(() => !store.get('ms_groq_prompted', false));
  const groqKeyRef                    = useRef(groqKey);
  useEffect(() => { groqKeyRef.current = groqKey; }, [groqKey]);

  const saveGroqKey = (key) => {
    setGroqKey(key);
    groqKeyRef.current = key;
    store.set('ms_groq_key', key);
    store.set('ms_groq_prompted', true);
    setGroqSetup(false);
    toast.success('Groq Whisper enabled! You\'ll get higher-accuracy transcripts.');
  };
  const skipGroq = () => {
    store.set('ms_groq_prompted', true);
    setGroqSetup(false);
  };

  // ── Navigation ─────────────────────────────────────────────────────────────
  const [view, setView]               = useState('setup');
  const [showShortcuts, setShortcuts] = useState(false);

  // ── Setup form ─────────────────────────────────────────────────────────────
  const [title, setTitle]               = useState('');
  const [date, setDate]                 = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime]                 = useState(new Date().toTimeString().slice(0, 5));
  const [participants, setParticipants] = useState('');
  const [tags, setTags]                 = useState([]);
  const [agenda, setAgenda]             = useState('');
  // Speech recognition language (separate from UI language)
  const [speechLang, setSpeechLang]     = useState(() => store.get('ms_speech_lang', 'en-US'));

  // ── Recording state ────────────────────────────────────────────────────────
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused]       = useState(false);
  const [duration, setDuration]       = useState(0);
  // segments: array of { id, text, interim, whisper, confidence, processing }
  const [segments, setSegments]       = useState([]);
  const [interimText, setInterimText] = useState('');
  const [wordCount, setWordCount]     = useState(0);
  const [confidence, setConfidence]   = useState(100);
  const [pace, setPace]               = useState(0);
  const [audioLevel, setAudioLevel]   = useState(0);
  const [groqActive, setGroqActive]   = useState(false); // true when Whisper is processing
  const [actions, setActions]         = useState([]);
  const [decisions, setDecisions]     = useState([]);
  const [risks, setRisks]             = useState([]);
  const [questions, setQuestions]     = useState([]);
  const [paceHistory, setPaceHistory] = useState([]);

  // ── Library ────────────────────────────────────────────────────────────────
  const [meetings, setMeetings]   = useState(() => store.get('ms_meetings', []));
  const [selected, setSelected]   = useState(null);
  const [filter, setFilter]       = useState('all');
  const [search, setSearch]       = useState('');
  const [sort, setSort]           = useState('newest');
  const [detailTab, setDetailTab] = useState('insights');
  const [clock, setClock]         = useState('');

  // ── Refs ───────────────────────────────────────────────────────────────────
  const recognitionRef  = useRef(null);
  const timerRef        = useRef(null);
  const transcriptRef   = useRef(null);
  const startTimeRef    = useRef(0);
  const durationRef     = useRef(0);
  const isRecordingRef  = useRef(false);
  const isPausedRef     = useRef(false);
  const segmentsRef     = useRef([]);       // always current for callbacks
  const titleRef        = useRef(title);
  const dateRef         = useRef(date);
  const timeRef         = useRef(time);
  const participantsRef = useRef(participants);
  const tagsRef         = useRef(tags);
  const agendaRef       = useRef(agenda);
  const wordCountRef    = useRef(wordCount);
  const confidenceRef   = useRef(confidence);
  const paceRef         = useRef(pace);
  const speechLangRef   = useRef(speechLang);

  useEffect(() => { titleRef.current        = title;        }, [title]);
  useEffect(() => { dateRef.current         = date;         }, [date]);
  useEffect(() => { timeRef.current         = time;         }, [time]);
  useEffect(() => { participantsRef.current = participants; }, [participants]);
  useEffect(() => { tagsRef.current         = tags;         }, [tags]);
  useEffect(() => { agendaRef.current       = agenda;       }, [agenda]);
  useEffect(() => { wordCountRef.current    = wordCount;    }, [wordCount]);
  useEffect(() => { confidenceRef.current   = confidence;   }, [confidence]);
  useEffect(() => { paceRef.current         = pace;         }, [pace]);
  useEffect(() => { durationRef.current     = duration;     }, [duration]);
  useEffect(() => { isRecordingRef.current  = isRecording;  }, [isRecording]);
  useEffect(() => { isPausedRef.current     = isPaused;     }, [isPaused]);
  useEffect(() => { segmentsRef.current     = segments;     }, [segments]);
  useEffect(() => { speechLangRef.current   = speechLang; store.set('ms_speech_lang', speechLang); }, [speechLang]);

  useEffect(() => { store.set('ms_meetings', meetings); }, [meetings]);
  useEffect(() => { store.set('ms_theme', theme); }, [theme]);

  // Live clock
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString('en-US', { hour12: false }));
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);

  // System theme sync
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const h  = (e) => { if (!store.get('ms_theme', null)) setTheme(e.matches ? 'dark' : 'light'); };
    mq.addEventListener('change', h); return () => mq.removeEventListener('change', h);
  }, []);

  // Timer
  useEffect(() => {
    if (isRecording && !isPaused) { timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000); }
    else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [isRecording, isPaused]);

  // Pace history
  useEffect(() => {
    if (!isRecording || isPaused) return;
    const id = setInterval(() => {
      setPaceHistory((prev) => [...prev.slice(-29), { t: fmtTime(durationRef.current), wpm: paceRef.current }]);
    }, 10000);
    return () => clearInterval(id);
  }, [isRecording, isPaused]);

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptRef.current) transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
  }, [segments, interimText]);

  // Keyboard shortcuts
  useEffect(() => {
    const h = (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key === 'k') { e.preventDefault(); setShortcuts((s) => !s); return; }
      if (mod && e.key === 'n') { e.preventDefault(); if (!isRecordingRef.current) { setView('setup'); setSelected(null); } }
      if (mod && e.key === 'l') { e.preventDefault(); if (!isRecordingRef.current) { setView('library'); setSelected(null); } }
      if (mod && e.key === 's' && isRecordingRef.current) { e.preventDefault(); stopRecording(); }
      if (mod && e.key === 't') { e.preventDefault(); toggleTheme(); }
      if (e.key === ' ' && isRecordingRef.current && !e.target.matches('input,textarea,select')) { e.preventDefault(); togglePause(); }
      if (e.key === 'Escape') {
        if (showShortcuts) { setShortcuts(false); return; }
        if (selected) { setSelected(null); setView('library'); }
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [selected, showShortcuts]); // eslint-disable-line

  // ── Derived transcript string (for saving/exporting) ──────────────────────
  const fullTranscript = useMemo(
    () => segments.filter((s) => !s.interim).map((s) => s.text).join(' '),
    [segments]
  );

  // ── AI Detection ───────────────────────────────────────────────────────────
  const detect = useCallback((text) => {
    const upper = text.toUpperCase();
    const d     = durationRef.current;
    const ts    = `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;

    if (PATTERNS.actions.keywords.some((k) => upper.includes(k))) {
      PATTERNS.actions.owners.lastIndex = 0; PATTERNS.actions.deadlines.lastIndex = 0;
      const om = PATTERNS.actions.owners.exec(text);
      PATTERNS.actions.deadlines.lastIndex = 0;
      const dm = PATTERNS.actions.deadlines.exec(text);
      let priority = 'NORMAL';
      if (PATTERNS.actions.priority.CRITICAL.some((p) => upper.includes(p))) priority = 'CRITICAL';
      else if (PATTERNS.actions.priority.HIGH.some((p) => upper.includes(p))) priority = 'HIGH';
      setActions((prev) => [...prev, { id:uid(), text:text.trim(), timestamp:ts, priority, owner:om?.[1]??'Unassigned', deadline:dm?.[1]??'Not specified', status:'Open' }]);
    }
    if (PATTERNS.decisions.keywords.some((k) => upper.includes(k))) {
      let impact = 'LOW';
      if (PATTERNS.decisions.impact.HIGH.some((i) => upper.includes(i))) impact = 'HIGH';
      else if (PATTERNS.decisions.impact.MEDIUM.some((i) => upper.includes(i))) impact = 'MEDIUM';
      setDecisions((prev) => [...prev, { id:uid(), text:text.trim(), timestamp:ts, impact }]);
    }
    if (PATTERNS.risks.keywords.some((k) => upper.includes(k))) {
      let severity = 'MEDIUM';
      if (PATTERNS.risks.severity.CRITICAL.some((s) => upper.includes(s))) severity = 'CRITICAL';
      else if (PATTERNS.risks.severity.HIGH.some((s) => upper.includes(s))) severity = 'HIGH';
      setRisks((prev) => [...prev, { id:uid(), text:text.trim(), timestamp:ts, severity }]);
    }
    if (text.includes('?') || PATTERNS.questions.starters.some((s) => upper.startsWith(s + ' '))) {
      setQuestions((prev) => [...prev, { id:uid(), text:text.trim(), timestamp:ts }]);
    }
  }, []);

  // ── Groq Whisper post-processing ──────────────────────────────────────────
  // Called with each audio chunk. Sends to Groq, then updates the matching segment.
  const processWithGroq = useCallback(async (audioBlob, segId) => {
    const key = groqKeyRef.current;
    if (!key) return;

    // Build a prompt from the last few confirmed segments for better context
    const prior = segmentsRef.current
      .filter((s) => !s.interim && s.id !== segId)
      .slice(-3)
      .map((s) => s.text)
      .join(' ');

    setGroqActive(true);
    // Mark segment as processing
    setSegments((prev) => prev.map((s) => s.id === segId ? { ...s, processing: true } : s));

    try {
      const result = await transcribeWithGroq(audioBlob, key, speechLangRef.current.split('-')[0], prior);
      if (result?.text) {
        setSegments((prev) => prev.map((s) =>
          s.id === segId
            ? { ...s, text: result.text, whisper: true, confidence: result.confidence, processing: false }
            : s
        ));
        // Update overall confidence to latest Whisper confidence
        setConfidence(result.confidence);
        confidenceRef.current = result.confidence;
      } else {
        setSegments((prev) => prev.map((s) => s.id === segId ? { ...s, processing: false } : s));
      }
    } catch (e) {
      setSegments((prev) => prev.map((s) => s.id === segId ? { ...s, processing: false } : s));
      if (e.message === 'GROQ_AUTH') {
        toast.error('Groq API key invalid. Go to Settings to update it.');
        setGroqKey(''); store.set('ms_groq_key', '');
      } else if (e.message === 'GROQ_RATELIMIT') {
        toast('Groq rate limit reached. Using Web Speech only for now.', { icon: '⚠️' });
      }
    } finally {
      setGroqActive(false);
    }
  }, []);

  // ── Audio recorder hook ───────────────────────────────────────────────────
  // audioChunkQueue maps segId → audioBlob, processed when Web Speech finalizes
  const pendingChunkRef = useRef(null); // { blob, timestamp }

  const audioRecorder = useAudioRecorder({
    onChunk: (blob, startMs) => {
      // Store the latest chunk — Web Speech finalizer will pick it up
      pendingChunkRef.current = { blob, startMs };
    },
    onLevel: setAudioLevel,
  });

  // ── Wire speech recognition ────────────────────────────────────────────────
  const wireRecognition = useCallback((rec) => {
    rec.onstart = () => { startTimeRef.current = Date.now(); };

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text   = result[0].transcript;

        if (result.isFinal) {
          const clean = text.trim();
          if (!clean) continue;

          const segId    = uid();
          const wsConf   = Math.round((result[0].confidence || 0.85) * 100);

          // Add confirmed segment immediately with Web Speech text
          setSegments((prev) => {
            // Remove any existing interim segment
            const withoutInterim = prev.filter((s) => !s.interim);
            return [...withoutInterim, { id: segId, text: clean, interim: false, whisper: false, confidence: wsConf, processing: false }];
          });
          setInterimText('');

          // Update stats
          setWordCount((wc) => {
            const newWc = wc + clean.split(/\s+/).filter(Boolean).length;
            wordCountRef.current = newWc;
            const mins = (Date.now() - startTimeRef.current) / 60000;
            if (mins > 0) { const p = Math.round(newWc / mins); setPace(p); paceRef.current = p; }
            return newWc;
          });
          setConfidence(wsConf);
          confidenceRef.current = wsConf;

          detect(clean);

          // Grab the most recent audio chunk and send to Groq
          const chunk = pendingChunkRef.current;
          pendingChunkRef.current = null;
          if (chunk && groqKeyRef.current) {
            processWithGroq(chunk.blob, segId);
          }
        } else {
          interim += text;
        }
      }

      if (interim) {
        setInterimText(interim);
      }
    };

    rec.onerror = (e) => {
      if (e.error === 'not-allowed') {
        toast.error(T.errors.micDenied);
        isRecordingRef.current = false;
        setIsRecording(false);
        setView('setup');
      } else if (e.error !== 'no-speech' && e.error !== 'aborted') {
        console.warn('Speech recognition error:', e.error);
      }
    };

    rec.onend = () => {
      if (isRecordingRef.current && !isPausedRef.current) {
        setTimeout(() => { try { rec.start(); } catch {} }, 150);
      }
    };
  }, [detect, processWithGroq, T]);

  // ── Start recording ────────────────────────────────────────────────────────
  const startRecording = useCallback(async () => {
    if (!title.trim()) { toast.error(T.errors.titleRequired); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast.error(T.errors.noSpeech); return; }

    setDuration(0); durationRef.current = 0;
    setSegments([]); segmentsRef.current = [];
    setInterimText('');
    setWordCount(0); wordCountRef.current = 0;
    setConfidence(100); confidenceRef.current = 100;
    setPace(0); paceRef.current = 0;
    setActions([]); setDecisions([]); setRisks([]); setQuestions([]);
    setPaceHistory([]);
    pendingChunkRef.current = null;

    const rec = new SR();
    rec.continuous     = true;
    rec.interimResults = true;
    rec.lang           = speechLangRef.current;
    wireRecognition(rec);
    recognitionRef.current = rec;

    // Start audio recorder in parallel (for Groq Whisper)
    await audioRecorder.start();

    setView('live');
    isRecordingRef.current = true;
    setIsRecording(true);

    setTimeout(() => {
      try { rec.start(); }
      catch (err) {
        toast.error(T.errors.startFailed);
        isRecordingRef.current = false;
        setIsRecording(false);
        audioRecorder.stop();
        setView('setup');
      }
    }, 100);
  }, [title, wireRecognition, audioRecorder, T]);

  // ── Pause / Resume ─────────────────────────────────────────────────────────
  const togglePause = useCallback(() => {
    const rec = recognitionRef.current;
    if (!rec) return;
    if (isPausedRef.current) {
      try { rec.start(); } catch {}
      audioRecorder.resume();
      isPausedRef.current = false; setIsPaused(false);
    } else {
      try { rec.stop(); } catch {}
      audioRecorder.pause();
      isPausedRef.current = true; setIsPaused(true);
    }
  }, [audioRecorder]);

  // ── Stop & Save ────────────────────────────────────────────────────────────
  const stopRecording = useCallback(() => {
    isRecordingRef.current = false; isPausedRef.current = false;
    clearInterval(timerRef.current);
    const rec = recognitionRef.current;
    if (rec) { rec.onend = null; try { rec.stop(); } catch {} }
    audioRecorder.stop();
    setIsRecording(false); setIsPaused(false); setAudioLevel(0);

    setSegments((segs) => { setActions((a) => { setDecisions((d) => { setRisks((r) => { setQuestions((q) => {
      const finalTranscript = segs.filter((s) => !s.interim).map((s) => s.text).join(' ');
      const meeting = {
        id: `MTG-${Date.now()}`, title: titleRef.current, date: dateRef.current,
        time: timeRef.current, participants: participantsRef.current,
        tags: tagsRef.current, agenda: agendaRef.current,
        duration: durationRef.current, wordCount: wordCountRef.current,
        confidence: confidenceRef.current, pace: paceRef.current,
        transcript: finalTranscript, actions: a, decisions: d, risks: r, questions: q,
        created: new Date().toISOString(), usedWhisper: !!groqKeyRef.current,
      };
      setMeetings((prev) => [meeting, ...prev]);
      toast.success(T.toast.saved);
      return q;
    }); return r; }); return d; }); return a; }); return segs; });

    setTitle(''); setParticipants(''); setTags([]); setAgenda('');
    setView('library');
  }, [audioRecorder, T]);

  // ── Export ─────────────────────────────────────────────────────────────────
  const downloadFile = (content, filename, type) => {
    const url = URL.createObjectURL(new Blob([content], { type }));
    Object.assign(document.createElement('a'), { href: url, download: filename }).click();
    URL.revokeObjectURL(url);
  };

  const exportMarkdown = (m) => {
    const lines = [
      `# ${m.title}`, '',
      `**Date:** ${fmtDate(m.date)} at ${m.time}  `,
      `**Duration:** ${fmtTime(m.duration)} | **Words:** ${m.wordCount}  `,
      m.participants ? `**Participants:** ${m.participants}  ` : null,
      m.tags?.length ? `**Tags:** ${m.tags.join(', ')}  ` : null,
      m.usedWhisper  ? `**Transcription:** Groq Whisper (high accuracy)  ` : null,
      m.agenda ? `\n## Agenda\n${m.agenda}` : null, '',
    ];
    if (m.actions?.length)   lines.push('## Action Items',   ...m.actions.map((a,i)   => `${i+1}. **[${a.priority}]** ${a.text}  \n   *Owner: ${a.owner} · Deadline: ${a.deadline} · Status: ${a.status}*`), '');
    if (m.decisions?.length) lines.push('## Decisions',      ...m.decisions.map((d,i) => `${i+1}. **[${d.impact}]** ${d.text}`), '');
    if (m.risks?.length)     lines.push('## Risks',          ...m.risks.map((r,i)     => `${i+1}. **[${r.severity}]** ${r.text}`), '');
    if (m.questions?.length) lines.push('## Questions',      ...m.questions.map((q,i) => `${i+1}. ${q.text}`), '');
    lines.push('## Full Transcript', '', m.transcript || '*(none)*');
    downloadFile(lines.filter((l) => l !== null).join('\n'), m.title.replace(/\s+/g,'_') + '.md', 'text/markdown');
  };

  const exportTXT = (m) => {
    const lines = [m.title, '─'.repeat(60),
      `Date: ${fmtDate(m.date)} ${m.time}`,
      `Duration: ${fmtTime(m.duration)} | Words: ${m.wordCount} | Confidence: ${m.confidence}%`,
      m.participants ? `Participants: ${m.participants}` : null,
      m.tags?.length ? `Tags: ${m.tags.join(', ')}` : null,
      m.agenda ? `Agenda: ${m.agenda}` : null, '',
    ];
    if (m.actions?.length)   lines.push('ACTIONS',   ...m.actions.map((a,i)   => `  ${i+1}. [${a.priority}] ${a.text}`), '');
    if (m.decisions?.length) lines.push('DECISIONS', ...m.decisions.map((d,i) => `  ${i+1}. [${d.impact}] ${d.text}`), '');
    if (m.risks?.length)     lines.push('RISKS',     ...m.risks.map((r,i)     => `  ${i+1}. [${r.severity}] ${r.text}`), '');
    lines.push('TRANSCRIPT', m.transcript || '');
    downloadFile(lines.filter((l) => l !== null).join('\n'), m.title.replace(/\s+/g,'_') + '.txt', 'text/plain');
  };

  const exportJSON = (m) => downloadFile(JSON.stringify(m, null, 2), m.title.replace(/\s+/g,'_') + '.json', 'application/json');
  const copyText   = (t) => navigator.clipboard.writeText(t).then(() => toast.success(T.toast.copied)).catch(() => toast.error('Copy failed'));

  const deleteSession = (id) => {
    if (!window.confirm('Delete this session?')) return;
    setMeetings((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) { setSelected(null); setView('library'); }
    toast.success(T.toast.deleted);
  };

  const toggleActionDone = (sessionId, actionId) => {
    const flip = (prev) => prev.map((m) => m.id !== sessionId ? m : {
      ...m, actions: m.actions.map((a) => a.id !== actionId ? a : { ...a, status: a.status === 'Open' ? 'Done' : 'Open' }),
    });
    setMeetings(flip);
    if (selected?.id === sessionId) setSelected((prev) => ({
      ...prev, actions: prev.actions.map((a) => a.id !== actionId ? a : { ...a, status: a.status === 'Open' ? 'Done' : 'Open' }),
    }));
  };

  const toggleTheme = () => setTheme((t) => { const n = t === 'dark' ? 'light' : 'dark'; store.set('ms_theme', n); return n; });

  const filtered = useMemo(() => {
    let list = [...meetings];
    if (filter === 'critical') list = list.filter((m) => m.actions?.some((a) => a.priority === 'CRITICAL') || m.risks?.some((r) => r.severity === 'CRITICAL'));
    if (filter === 'high')     list = list.filter((m) => m.decisions?.some((d) => d.impact === 'HIGH'));
    if (search) { const q = search.toLowerCase(); list = list.filter((m) => m.title.toLowerCase().includes(q) || m.participants?.toLowerCase().includes(q) || m.transcript?.toLowerCase().includes(q) || m.tags?.some((t) => t.toLowerCase().includes(q))); }
    if (sort === 'oldest')    list.sort((a, b) => a.created.localeCompare(b.created));
    if (sort === 'longest')   list.sort((a, b) => b.duration - a.duration);
    if (sort === 'mostwords') list.sort((a, b) => b.wordCount - a.wordCount);
    return list;
  }, [meetings, filter, search, sort]);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className={`app ${theme}`} dir={dir}>
      <Toaster position="bottom-right" toastOptions={{ style: { background:'var(--surface)', color:'var(--text)', border:'1px solid var(--border)', fontFamily:'inherit', fontSize:'13px', borderRadius:'10px' } }}/>

      {showGroqSetup && !isRecording && <GroqSetupModal onSave={saveGroqKey} onSkip={skipGroq} />}
      {showShortcuts && <ShortcutsModal onClose={() => setShortcuts(false)} />}

      {/* ── Topbar ── */}
      <header className="topbar">
        <div className="topbar-left">
          <div className="logo"><span className="logo-dot"/><span className="logo-text">MeetingScribe</span></div>
          {isRecording && (
            <div className={`rec-badge ${isPaused ? 'paused' : ''}`}>
              <span className="rec-dot"/>
              {isPaused ? T.live.pausedBadge : T.live.recording}
            </div>
          )}
          {groqActive && <div className="groq-badge"><I.Spark/>Whisper</div>}
        </div>
        <div className="topbar-right">
          <span className="clock">{clock}</span>
          <button className={`nav-btn ${view==='setup'?'active':''}`} disabled={isRecording} onClick={() => { setView('setup'); setSelected(null); }}><I.Plus/>{T.nav.new}</button>
          <button className={`nav-btn ${view==='library'||view==='detail'?'active':''}`} disabled={isRecording} onClick={() => { setView('library'); setSelected(null); }}><I.Grid/>{T.nav.library}</button>
          <button className={`nav-btn ${view==='analytics'?'active':''}`} disabled={isRecording} onClick={() => setView('analytics')}><I.Chart/>Analytics</button>
          <LangSelector lang={lang} setLang={setLang}/>
          {/* Groq key indicator / reset */}
          <button className={`icon-btn-top ${groqKey ? 'groq-on' : ''}`} title={groqKey ? 'Groq Whisper active — click to change key' : 'Enable Groq Whisper'} onClick={() => setGroqSetup(true)}>
            <I.Spark/>
          </button>
          <button className="icon-btn-top" title="Keyboard shortcuts (Ctrl+K)" onClick={() => setShortcuts(true)}><I.Kb/></button>
          <button className="icon-btn-top" title="Toggle theme (Ctrl+T)" onClick={toggleTheme}>{theme==='dark'?<I.Sun/>:<I.Moon/>}</button>
        </div>
      </header>

      <main className="main">

        {/* ── Setup ── */}
        {view === 'setup' && (
          <div className="setup-view">
            <div className="setup-card">
              <div className="setup-card-header">
                <div className="setup-icon"><I.Mic/></div>
                <h1 className="setup-title">{T.setup.title}</h1>
                <p className="setup-sub">{T.setup.sub}</p>
                {groqKey && <div className="groq-active-badge"><I.Spark/>Groq Whisper active — high-accuracy mode</div>}
              </div>
              <div className="form">
                <div className="field">
                  <label className="label">{T.setup.titleLabel} <span className="required">*</span></label>
                  <input className="input" type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && title.trim() && startRecording()}
                    placeholder={T.setup.titlePlaceholder} autoFocus/>
                </div>
                <div className="field-row">
                  <div className="field"><label className="label">{T.setup.date}</label><input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)}/></div>
                  <div className="field"><label className="label">{T.setup.time}</label><input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)}/></div>
                </div>
                <div className="field">
                  <label className="label">{T.setup.participants} <span className="optional">{T.setup.optional}</span></label>
                  <input className="input" type="text" value={participants} onChange={(e) => setParticipants(e.target.value)} placeholder={T.setup.participantsPlaceholder}/>
                </div>
                {/* Speech recognition language selector */}
                <div className="field">
                  <label className="label">Recording Language <span className="optional">for speech recognition</span></label>
                  <select className="input select-input" value={speechLang} onChange={(e) => setSpeechLang(e.target.value)}>
                    {SPEECH_LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label className="label">Agenda <span className="optional">optional</span></label>
                  <textarea className="input textarea" value={agenda} onChange={(e) => setAgenda(e.target.value)} placeholder="What will be discussed?" rows={2}/>
                </div>
                <div className="field">
                  <label className="label">Tags <span className="optional">optional</span></label>
                  <TagPicker tags={tags} onChange={setTags}/>
                </div>
              </div>
              <button className="record-btn" onClick={startRecording} disabled={!title.trim()}>
                <span className="record-btn-dot"/>{T.setup.startBtn}
              </button>
              <p className="setup-hint">{T.setup.hint}</p>
            </div>
          </div>
        )}

        {/* ── Live ── */}
        {view === 'live' && (
          <div className="live-view">
            <div className="live-hero">
              <div className="live-hero-left">
                <h2 className="live-meeting-title">{titleRef.current || title}</h2>
                <div className="live-meeting-meta">
                  {fmtDate(dateRef.current)} · {timeRef.current}
                  {participantsRef.current && ` · ${participantsRef.current}`}
                  {' · '}<span className="speech-lang-badge">{SPEECH_LANGS.find((l) => l.code === speechLangRef.current)?.label ?? speechLangRef.current}</span>
                </div>
                {tagsRef.current.length > 0 && (
                  <div className="live-tags">{tagsRef.current.map((t) => <span key={t} className="tag"><I.Tag/>{t}</span>)}</div>
                )}
              </div>
              <div className="live-right">
                <div className="live-timer">{fmtTime(duration)}</div>
                <AudioVisualizer level={audioLevel} active={isRecording && !isPaused}/>
              </div>
            </div>

            <div className="metrics-row">
              {[
                { label:T.live.words,      value:wordCount.toLocaleString(), accent:false },
                { label:T.live.pace,       value:pace||'—', unit:'wpm',      accent:false },
                { label:T.live.confidence, value:confidence, unit:'%',        accent:false },
                { label:T.live.actions,    value:actions.length,    accent:true, col:'#ff4d6a' },
                { label:T.live.decisions,  value:decisions.length,  accent:true, col:'#6c63ff' },
                { label:T.live.risks,      value:risks.length,      accent:true, col:'#f59e0b' },
                { label:T.live.questions,  value:questions.length,  accent:true, col:'#38bdf8' },
              ].map(({ label, value, unit, accent, col }) => (
                <div key={label} className={`metric-card ${accent?'accent':''}`} style={col?{'--mc':col}:{}}>
                  <div className="metric-label">{label}</div>
                  <div className="metric-value">{value}<span className="metric-unit">{unit}</span></div>
                </div>
              ))}
            </div>

            {paceHistory.length > 1 && (
              <div className="live-chart-card">
                <div className="live-chart-title">Speaking pace (wpm)</div>
                <ResponsiveContainer width="100%" height={56}>
                  <AreaChart data={paceHistory} margin={{ top:4, right:4, left:-30, bottom:0 }}>
                    <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6c63ff" stopOpacity={0.25}/><stop offset="95%" stopColor="#6c63ff" stopOpacity={0}/></linearGradient></defs>
                    <Area type="monotone" dataKey="wpm" stroke="#6c63ff" strokeWidth={1.5} fill="url(#pg)" dot={false}/>
                    <Tooltip contentStyle={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:6, fontSize:11 }} formatter={(v) => [`${v} wpm`]}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="live-layout">
              <div className="transcript-card">
                <div className="transcript-card-header">
                  <span>{T.live.liveTranscript}</span>
                  <span className="transcript-wc">{wordCount} words</span>
                  {groqKey && <span className="whisper-badge"><I.Spark/>Whisper</span>}
                  {isRecording && !isPaused && <span className="live-pill">● {T.live.live}</span>}
                  {isPaused && <span className="paused-pill">⏸ {T.live.pausedBadge}</span>}
                  <button className="transcript-copy-btn" title="Copy transcript" onClick={() => copyText(fullTranscript)}><I.Copy/></button>
                </div>
                <div className="transcript-body" ref={transcriptRef}>
                  {segments.length === 0 && !interimText ? (
                    <div className="transcript-waiting">
                      <div className="waiting-dot"/>
                      <span>{isPaused ? T.live.paused : T.live.listening}</span>
                    </div>
                  ) : (
                    <div className="transcript-segments">
                      {segments.map((seg) => <TranscriptSegment key={seg.id} seg={seg}/>)}
                      {interimText && <span className="seg seg-interim-live"> {interimText}</span>}
                    </div>
                  )}
                </div>
                <ConfidenceMeter value={confidence}/>
                {groqKey && (
                  <div className="transcript-legend">
                    <span className="legend-item"><span className="legend-dot" style={{background:'#22c55e'}}/> High confidence</span>
                    <span className="legend-item"><span className="legend-dot" style={{background:'#f59e0b'}}/> Medium</span>
                    <span className="legend-item"><span className="legend-dot" style={{background:'#ff4d6a'}}/> Low</span>
                    <span className="legend-item legend-whisper"><I.Spark/> Whisper verified</span>
                  </div>
                )}
              </div>

              {(actions.length > 0 || decisions.length > 0 || risks.length > 0) && (
                <div className="live-insights">
                  <div className="live-insights-title">Live Insights</div>
                  {actions.slice(-3).map((a) => (
                    <div key={a.id} className="live-insight-item">
                      <span className={`mini-badge badge-${a.priority.toLowerCase()}`}>{a.priority}</span>
                      <span className="insight-preview">{a.text.slice(0,65)}{a.text.length>65?'…':''}</span>
                    </div>
                  ))}
                  {decisions.slice(-2).map((d) => (
                    <div key={d.id} className="live-insight-item">
                      <span className={`mini-badge badge-${d.impact.toLowerCase()}`}>{d.impact}</span>
                      <span className="insight-preview">{d.text.slice(0,65)}{d.text.length>65?'…':''}</span>
                    </div>
                  ))}
                  {risks.slice(-2).map((r) => (
                    <div key={r.id} className="live-insight-item">
                      <span className={`mini-badge badge-${r.severity.toLowerCase()}`}>{r.severity}</span>
                      <span className="insight-preview">{r.text.slice(0,65)}{r.text.length>65?'…':''}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="live-controls">
              <button className="ctrl-btn" onClick={togglePause}>{isPaused ? T.live.resume : T.live.pause}</button>
              <button className="ctrl-btn stop-btn" onClick={stopRecording}>{T.live.stop}</button>
            </div>
          </div>
        )}

        {/* ── Library ── */}
        {view === 'library' && (
          <div className="library-view">
            <div className="library-header">
              <div>
                <h2 className="library-title">{T.library.title}</h2>
                <p className="library-sub">{filtered.length} {T.library.of} {meetings.length} {meetings.length===1?T.library.sub:T.library.sessions}</p>
              </div>
              <div className="library-controls">
                <SearchBar value={search} onChange={setSearch} placeholder={T.search.placeholder}/>
                <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="newest">Newest</option><option value="oldest">Oldest</option>
                  <option value="longest">Longest</option><option value="mostwords">Most words</option>
                </select>
                <div className="filter-tabs">
                  {['all','critical','high'].map((f) => (
                    <button key={f} className={`filter-tab ${filter===f?'active':''}`} onClick={() => setFilter(f)}>{T.library[f]}</button>
                  ))}
                </div>
              </div>
            </div>
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon"><I.Grid/></div>
                <div className="empty-title">{search?T.search.noResults:T.library.noSessions}</div>
                {!search && <div className="empty-sub">{T.library.noSessionsSub}</div>}
                {!search && <button className="record-btn small" onClick={() => setView('setup')}>{T.library.newSession}</button>}
              </div>
            ) : (
              <div className="session-list">
                {filtered.map((m) => (
                  <div key={m.id} className="session-card" onClick={() => { setSelected(m); setDetailTab('insights'); setView('detail'); }}>
                    <div className="session-card-main">
                      <div className="session-title">
                        {m.title}
                        {m.usedWhisper && <span className="session-whisper-badge"><I.Spark/>Whisper</span>}
                      </div>
                      <div className="session-meta">{fmtDate(m.date)} · {m.time} · {fmtTime(m.duration)}</div>
                      {m.participants && <div className="session-participants">{m.participants}</div>}
                      {m.tags?.length > 0 && <div className="session-tags">{m.tags.map((t) => <span key={t} className="tag small"><I.Tag/>{t}</span>)}</div>}
                    </div>
                    <div className="session-stats">
                      {m.actions?.length   > 0 && <span className="stat-chip actions">{m.actions.length} {m.actions.length===1?T.library.action:T.library.actions}</span>}
                      {m.decisions?.length > 0 && <span className="stat-chip decisions">{m.decisions.length} {m.decisions.length===1?T.library.decision:T.library.decisions}</span>}
                      {m.risks?.length     > 0 && <span className="stat-chip risks">{m.risks.length} {m.risks.length===1?T.library.risk:T.library.risks}</span>}
                      <span className="stat-chip words">{(m.wordCount||0).toLocaleString()} {T.library.words}</span>
                    </div>
                    <div className="session-actions" onClick={(e) => e.stopPropagation()}>
                      <button className="icon-btn" onClick={() => exportMarkdown(m)}>↓ MD</button>
                      <button className="icon-btn" onClick={() => exportTXT(m)}>TXT</button>
                      <button className="icon-btn" onClick={() => exportJSON(m)}>JSON</button>
                      <button className="icon-btn danger" onClick={() => deleteSession(m.id)}><I.Trash/></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Detail ── */}
        {view === 'detail' && selected && (
          <div className="detail-view">
            <button className="back-btn" onClick={() => { setView('library'); setSelected(null); }}><I.Back/>{T.detail.backToLibrary}</button>
            <div className="detail-hero">
              <div className="detail-hero-left">
                <h2 className="detail-title">{selected.title}{selected.usedWhisper && <span className="session-whisper-badge"><I.Spark/>Whisper</span>}</h2>
                <div className="detail-meta">{fmtDate(selected.date)} · {selected.time} · {fmtTime(selected.duration)} · {selected.wordCount} words{selected.participants && ` · ${selected.participants}`}</div>
                {selected.tags?.length > 0 && <div className="detail-tags">{selected.tags.map((t) => <span key={t} className="tag"><I.Tag/>{t}</span>)}</div>}
              </div>
              <div className="detail-kpis">
                {[{v:selected.actions?.length||0,l:'Actions'},{v:selected.decisions?.length||0,l:'Decisions'},{v:`${selected.confidence||0}%`,l:'Confidence'},{v:selected.pace||0,l:'WPM'}].map(({v,l}) => (
                  <div key={l} className="detail-kpi"><div className="detail-kpi-val">{v}</div><div className="detail-kpi-label">{l}</div></div>
                ))}
              </div>
            </div>
            {selected.agenda && <div className="agenda-card"><div className="agenda-label">Agenda</div><div className="agenda-text">{selected.agenda}</div></div>}
            <div className="detail-tabs">
              {['insights','transcript','export'].map((tab) => (
                <button key={tab} className={`detail-tab ${detailTab===tab?'active':''}`} onClick={() => setDetailTab(tab)}>
                  {tab.charAt(0).toUpperCase()+tab.slice(1)}
                </button>
              ))}
            </div>

            {detailTab === 'insights' && (
              <div className="insights-tab">
                {[
                  { key:'actions',   label:T.detail.actionItems, items:selected.actions,   badge:(a)=>a.priority, sub:(a)=>`${T.detail.owner}: ${a.owner} · ${T.detail.deadline}: ${a.deadline}`, extra:(item) => <button className={`status-toggle ${item.status==='Done'?'done':''}`} onClick={() => toggleActionDone(selected.id,item.id)}>{item.status==='Done'?<><I.Check/>Done</>:'Mark done'}</button> },
                  { key:'decisions', label:T.detail.decisions,   items:selected.decisions, badge:(d)=>d.impact+' impact',    sub:null, extra:null },
                  { key:'risks',     label:T.detail.risks,       items:selected.risks,     badge:(r)=>r.severity+' severity', sub:null, extra:null },
                  { key:'questions', label:T.detail.questions,   items:selected.questions, badge:null, sub:null, extra:null },
                ].filter((s) => s.items?.length > 0).map((section) => (
                  <div key={section.key} className="insight-section">
                    <div className="insight-header">{section.label}<span className="insight-count">{section.items.length}</span></div>
                    <div className="insight-list">
                      {section.items.map((item, i) => (
                        <div key={item.id} className={`insight-item ${item.status==='Done'?'done':''}`}>
                          <div className="insight-item-top">
                            <span className="insight-num">{i+1}</span>
                            {section.badge && <span className={`badge badge-${section.badge(item).split(' ')[0].toLowerCase()}`}>{section.badge(item)}</span>}
                            <span className="insight-ts">{item.timestamp}</span>
                            {section.extra && section.extra(item)}
                          </div>
                          <div className="insight-text">{item.text}</div>
                          {section.sub && <div className="insight-sub">{section.sub(item)}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                {!selected.actions?.length && !selected.decisions?.length && !selected.risks?.length && !selected.questions?.length && (
                  <div className="empty-insights">No insights were detected in this session.</div>
                )}
              </div>
            )}

            {detailTab === 'transcript' && (
              <div className="transcript-tab">
                <div className="transcript-tab-header">
                  <span>{selected.wordCount} words · {fmtTime(selected.duration)}</span>
                  <button className="icon-btn" onClick={() => copyText(selected.transcript)}><I.Copy/> Copy</button>
                </div>
                <div className="transcript-full">{selected.transcript || T.detail.noTranscript}</div>
              </div>
            )}

            {detailTab === 'export' && (
              <div className="export-tab">
                {[
                  { icon:'↓', title:'Markdown (.md)',    sub:'Headers, bold priorities, full structure',   fn:() => exportMarkdown(selected) },
                  { icon:'↓', title:'Plain Text (.txt)', sub:'Clean text compatible with any application', fn:() => exportTXT(selected) },
                  { icon:'↓', title:'JSON (.json)',      sub:'Full structured data for integrations',      fn:() => exportJSON(selected) },
                  { icon:<I.Copy/>, title:'Copy Transcript', sub:'Copy full transcript text to clipboard', fn:() => copyText(selected.transcript) },
                ].map(({ icon, title, sub, fn }) => (
                  <div key={title} className="export-option" onClick={fn}>
                    <div className="export-option-icon">{icon}</div>
                    <div className="export-option-info"><div className="export-option-title">{title}</div><div className="export-option-sub">{sub}</div></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === 'analytics' && <AnalyticsView meetings={meetings}/>}
      </main>
    </div>
  );
}

export default function Root() {
  return <ErrorBoundary><App/></ErrorBoundary>;
}
