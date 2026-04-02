import React, { useState, useRef, useEffect, useCallback } from 'react';
import './App.css';

const AI_ENGINE = {
  actions: {
    keywords: ['ACTION', 'TASK', 'TODO', 'DELIVERABLE', 'ASSIGN', 'RESPONSIBLE', 'FOLLOW UP',
               'NEED TO', 'MUST', 'SHOULD', 'WILL', 'COMPLETE', 'FINISH', 'IMPLEMENT'],
    owners: /(?:^|\s)([A-Z][a-z]+)\s+(?:WILL|NEEDS TO|MUST|SHOULD|TO)\s/g,
    deadlines: /(?:BY|BEFORE|UNTIL|DEADLINE)\s+([A-Z][a-z]+\s+\d{1,2}|NEXT\s+\w+|THIS\s+\w+)/gi,
    priority: {
      CRITICAL: ['URGENT', 'ASAP', 'CRITICAL', 'IMMEDIATELY'],
      HIGH: ['IMPORTANT', 'PRIORITY', 'SOON'],
      NORMAL: []
    }
  },
  decisions: {
    keywords: ['DECIDED', 'APPROVED', 'CONFIRMED', 'AGREED', 'RESOLVED', 'CONCLUDED'],
    impact: {
      HIGH: ['STRATEGIC', 'MAJOR', 'SIGNIFICANT', 'CRITICAL'],
      MEDIUM: ['IMPORTANT', 'NOTABLE'],
      LOW: []
    }
  },
  risks: {
    keywords: ['RISK', 'CONCERN', 'ISSUE', 'PROBLEM', 'BLOCKER', 'CHALLENGE'],
    severity: {
      CRITICAL: ['CRITICAL', 'SEVERE', 'MAJOR'],
      HIGH: ['SIGNIFICANT', 'IMPORTANT'],
      MEDIUM: []
    }
  },
  questions: {
    starters: ['WHAT', 'HOW', 'WHY', 'WHEN', 'WHERE', 'WHO', 'WHICH', 'CAN', 'SHOULD']
  }
};

const storage = {
  get: (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }
};

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 40, fontFamily: 'monospace', background: '#000', color: '#fff', minHeight: '100vh' }}>
          <div style={{ color: '#ff6600', fontWeight: 700, fontSize: 14, marginBottom: 12 }}>⚠ RENDER ERROR</div>
          <div style={{ color: '#999', fontSize: 12, marginBottom: 24 }}>{this.state.error?.message}</div>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{ padding: '8px 16px', background: '#ff6600', border: 'none', color: '#000', fontFamily: 'monospace', fontWeight: 700, cursor: 'pointer' }}
          >
            RETRY
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [view, setView] = useState('SETUP');
  const [theme, setTheme] = useState('dark');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(new Date().toTimeString().slice(0, 5));
  const [participants, setParticipants] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [confidence, setConfidence] = useState(100);
  const [pace, setPace] = useState(0);
  const [actions, setActions] = useState([]);
  const [decisions, setDecisions] = useState([]);
  const [risks, setRisks] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [meetings, setMeetings] = useState(() => storage.get('meetings_ultimate', []));
  const [selected, setSelected] = useState(null);

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const startTimeRef = useRef(0);
  const durationRef = useRef(0);
  // Refs for stale-closure-safe access in recognition callbacks
  const isRecordingRef = useRef(false);
  const isPausedRef = useRef(false);

  useEffect(() => { durationRef.current = duration; }, [duration]);
  useEffect(() => { isRecordingRef.current = isRecording; }, [isRecording]);
  useEffect(() => { isPausedRef.current = isPaused; }, [isPaused]);

  useEffect(() => {
    storage.set('meetings_ultimate', meetings);
  }, [meetings]);

  const formatTime = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return h > 0
      ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // FIX: was 'SHORT' (invalid) — must be lowercase 'short'
  const formatDate = (d) =>
    new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase();

  const detect = useCallback((text) => {
    const upper = text.toUpperCase();
    const d = durationRef.current;
    const ts = `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;

    if (AI_ENGINE.actions.keywords.some(k => upper.includes(k))) {
      // Reset lastIndex on stateful regex before each use
      AI_ENGINE.actions.owners.lastIndex = 0;
      AI_ENGINE.actions.deadlines.lastIndex = 0;
      const ownerMatch = AI_ENGINE.actions.owners.exec(text);
      const owner = ownerMatch ? ownerMatch[1] : 'UNASSIGNED';
      AI_ENGINE.actions.deadlines.lastIndex = 0;
      const deadlineMatch = AI_ENGINE.actions.deadlines.exec(text);
      const deadline = deadlineMatch ? deadlineMatch[1] : 'NOT SPECIFIED';
      let priority = 'NORMAL';
      if (AI_ENGINE.actions.priority.CRITICAL.some(p => upper.includes(p))) priority = 'CRITICAL';
      else if (AI_ENGINE.actions.priority.HIGH.some(p => upper.includes(p))) priority = 'HIGH';
      setActions(prev => [...prev, { id: Date.now(), text: text.trim(), timestamp: ts, priority, owner, deadline, status: 'OPEN' }]);
    }

    if (AI_ENGINE.decisions.keywords.some(k => upper.includes(k))) {
      let impact = 'LOW';
      if (AI_ENGINE.decisions.impact.HIGH.some(i => upper.includes(i))) impact = 'HIGH';
      else if (AI_ENGINE.decisions.impact.MEDIUM.some(i => upper.includes(i))) impact = 'MEDIUM';
      setDecisions(prev => [...prev, { id: Date.now(), text: text.trim(), timestamp: ts, impact }]);
    }

    if (AI_ENGINE.risks.keywords.some(k => upper.includes(k))) {
      let severity = 'MEDIUM';
      if (AI_ENGINE.risks.severity.CRITICAL.some(s => upper.includes(s))) severity = 'CRITICAL';
      else if (AI_ENGINE.risks.severity.HIGH.some(s => upper.includes(s))) severity = 'HIGH';
      setRisks(prev => [...prev, { id: Date.now(), text: text.trim(), timestamp: ts, severity }]);
    }

    if (text.includes('?') || AI_ENGINE.questions.starters.some(s => upper.startsWith(s + ' '))) {
      setQuestions(prev => [...prev, { id: Date.now(), text: text.trim(), timestamp: ts }]);
    }
  }, []);

  const buildRecognitionHandlers = useCallback((recognition) => {
    recognition.onstart = () => { startTimeRef.current = Date.now(); };

    recognition.onresult = (event) => {
      let interimText = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript;
        if (result.isFinal) {
          const cleaned = text.trim();
          if (cleaned) {
            finalText += cleaned + '. ';
            detect(cleaned);
            setConfidence(Math.round((result[0].confidence || 0.95) * 100));
          }
        } else {
          interimText += text;
        }
      }
      if (finalText) {
        setTranscript(prev => {
          const updated = prev + finalText;
          const words = updated.trim().split(/\s+/).filter(w => w);
          setWordCount(words.length);
          const elapsed = (Date.now() - startTimeRef.current) / 60000;
          if (elapsed > 0) setPace(Math.round(words.length / elapsed));
          return updated;
        });
      }
      setInterim(interimText);
    };

    recognition.onerror = (e) => {
      if (e.error === 'not-allowed') {
        setError('MICROPHONE ACCESS DENIED — ALLOW MIC IN BROWSER SETTINGS');
        isRecordingRef.current = false;
        setIsRecording(false);
        setView('SETUP');
      } else if (e.error !== 'no-speech' && e.error !== 'aborted') {
        console.warn('Speech recognition error:', e.error);
      }
    };

    // Auto-restart — uses refs to avoid stale closures
    recognition.onend = () => {
      if (isRecordingRef.current && !isPausedRef.current) {
        setTimeout(() => {
          try { recognition.start(); } catch (_) {}
        }, 150);
      }
    };
  }, [detect]);

  // Timer
  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = setInterval(() => setDuration(d => d + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRecording, isPaused]);

  const startRecording = useCallback(() => {
    if (!title.trim()) { setError('TITLE REQUIRED'); return; }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('SPEECH RECOGNITION NOT SUPPORTED — USE CHROME OR EDGE');
      return;
    }

    // Reset all state
    setError('');
    setDuration(0);
    durationRef.current = 0;
    setTranscript('');
    setInterim('');
    setWordCount(0);
    setConfidence(100);
    setPace(0);
    setActions([]);
    setDecisions([]);
    setRisks([]);
    setQuestions([]);

    // Create a fresh recognition instance each session
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    buildRecognitionHandlers(recognition);
    recognitionRef.current = recognition;

    // Switch view first so LIVE UI is rendered
    setView('LIVE');
    isRecordingRef.current = true;
    setIsRecording(true);

    setTimeout(() => {
      try {
        recognition.start();
      } catch (e) {
        setError('FAILED TO START: ' + e.message);
        isRecordingRef.current = false;
        setIsRecording(false);
        setView('SETUP');
      }
    }, 100);
  }, [title, buildRecognitionHandlers]);

  const togglePause = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    if (isPausedRef.current) {
      try { recognition.start(); } catch (_) {}
      isPausedRef.current = false;
      setIsPaused(false);
    } else {
      try { recognition.stop(); } catch (_) {}
      isPausedRef.current = true;
      setIsPaused(true);
    }
  }, []);

  // Capture current state values into refs for stopRecording
  const titleRef = useRef(title);
  const dateRef = useRef(date);
  const timeRef = useRef(time);
  const participantsRef = useRef(participants);
  const wordCountRef = useRef(wordCount);
  const confidenceRef = useRef(confidence);
  const paceRef = useRef(pace);
  useEffect(() => { titleRef.current = title; }, [title]);
  useEffect(() => { dateRef.current = date; }, [date]);
  useEffect(() => { timeRef.current = time; }, [time]);
  useEffect(() => { participantsRef.current = participants; }, [participants]);
  useEffect(() => { wordCountRef.current = wordCount; }, [wordCount]);
  useEffect(() => { confidenceRef.current = confidence; }, [confidence]);
  useEffect(() => { paceRef.current = pace; }, [pace]);

  const stopRecording = useCallback(() => {
    isRecordingRef.current = false;
    isPausedRef.current = false;
    clearInterval(timerRef.current);

    const recognition = recognitionRef.current;
    if (recognition) {
      recognition.onend = null; // prevent auto-restart
      try { recognition.stop(); } catch (_) {}
    }

    setIsRecording(false);
    setIsPaused(false);

    // Read latest values from refs to avoid stale state captures
    setTranscript(latestTranscript => {
      setActions(latestActions => {
        setDecisions(latestDecisions => {
          setRisks(latestRisks => {
            setQuestions(latestQuestions => {
              const meeting = {
                id: `MTG-${Date.now()}`,
                title: titleRef.current.toUpperCase(),
                date: dateRef.current,
                time: timeRef.current,
                participants: participantsRef.current,
                duration: durationRef.current,
                wordCount: wordCountRef.current,
                confidence: confidenceRef.current,
                pace: paceRef.current,
                transcript: latestTranscript,
                actions: latestActions,
                decisions: latestDecisions,
                risks: latestRisks,
                questions: latestQuestions,
                created: new Date().toISOString()
              };
              setMeetings(prev => [meeting, ...prev]);
              return latestQuestions;
            });
            return latestRisks;
          });
          return latestDecisions;
        });
        return latestActions;
      });
      return latestTranscript;
    });

    setTitle('');
    setParticipants('');
    setView('LIBRARY');
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'n') { e.preventDefault(); if (!isRecordingRef.current) { setView('SETUP'); setSelected(null); } }
        else if (e.key === 'l') { e.preventDefault(); if (!isRecordingRef.current) { setView('LIBRARY'); setSelected(null); } }
        else if (e.key === 's' && isRecordingRef.current) { e.preventDefault(); stopRecording(); }
        else if (e.key === 't') { e.preventDefault(); setTheme(t => t === 'dark' ? 'light' : 'dark'); }
      }
      if (e.key === 'Escape') {
        if (selected) setSelected(null);
        else if (error) setError('');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selected, error, stopRecording]);

  const exportTXT = (m) => {
    const lines = [
      m.title, '='.repeat(80), '',
      `DATE: ${formatDate(m.date)} ${m.time}`,
      `DURATION: ${formatTime(m.duration)}`,
      `WORDS: ${m.wordCount}`,
      `CONFIDENCE: ${m.confidence}%`, ''
    ];
    if (m.actions?.length) { lines.push(`ACTIONS (${m.actions.length})`); m.actions.forEach((a, i) => lines.push(`${i+1}. ${a.text} [${a.priority}]`)); lines.push(''); }
    if (m.decisions?.length) { lines.push(`DECISIONS (${m.decisions.length})`); m.decisions.forEach((d, i) => lines.push(`${i+1}. ${d.text} [${d.impact}]`)); lines.push(''); }
    lines.push('TRANSCRIPT', m.transcript || '');
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `${m.title.replace(/[^A-Z0-9]/g, '_')}.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = (m) => {
    const blob = new Blob([JSON.stringify(m, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `${m.title.replace(/[^A-Z0-9]/g, '_')}.json`; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = meetings.filter(m => {
    if (filter === 'CRITICAL') return m.actions?.some(a => a.priority === 'CRITICAL') || m.risks?.some(r => r.severity === 'CRITICAL');
    if (filter === 'HIGH') return m.decisions?.some(d => d.impact === 'HIGH');
    return true;
  });

  return (
    <div className={`terminal ${theme}`}>
      <div className="status-bar">
        <div className="status-left">
          <span className="status-brand">MEETINGSCRIBE</span>
          <span className="status-sep">|</span>
          <span className="status-time">{new Date().toLocaleTimeString('en-US', { hour12: false })}</span>
        </div>
        <div className="status-right">
          <span className="status-item">SESSIONS: {meetings.length}</span>
          {isRecording && (
            <><span className="status-sep">|</span><span className={`status-live ${isPaused ? 'paused' : ''}`}>⬤ {isPaused ? 'PAUSED' : 'LIVE'}</span></>
          )}
        </div>
      </div>

      <div className="toolbar">
        <button className={`tool-btn ${view === 'SETUP' ? 'active' : ''}`} disabled={isRecording}
          onClick={() => { if (!isRecording) { setView('SETUP'); setSelected(null); } }}>
          <kbd>N</kbd> NEW
        </button>
        <button className={`tool-btn ${view === 'LIBRARY' ? 'active' : ''}`} disabled={isRecording}
          onClick={() => { if (!isRecording) { setView('LIBRARY'); setSelected(null); } }}>
          <kbd>L</kbd> LIBRARY
        </button>
        <div className="tool-spacer"></div>
        {view === 'LIBRARY' && !selected && (
          <>
            <button className={`tool-btn ${filter === 'ALL' ? 'active' : ''}`} onClick={() => setFilter('ALL')}>ALL</button>
            <button className={`tool-btn ${filter === 'CRITICAL' ? 'active' : ''}`} onClick={() => setFilter('CRITICAL')}>CRITICAL</button>
            <button className={`tool-btn ${filter === 'HIGH' ? 'active' : ''}`} onClick={() => setFilter('HIGH')}>HIGH</button>
          </>
        )}
        <button className="tool-btn" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>
          <kbd>T</kbd> {theme === 'dark' ? 'LIGHT' : 'DARK'}
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          <span className="alert-icon">⚠</span>
          <span className="alert-text">{error}</span>
          <button className="alert-close" onClick={() => setError('')}>✕</button>
        </div>
      )}

      <div className="content">
        {view === 'SETUP' && (
          <div className="panel">
            <div className="panel-header">NEW SESSION CONFIGURATION</div>
            <div className="panel-body">
              <div className="form-grid">
                <div className="form-field">
                  <label className="field-label">TITLE *</label>
                  <input type="text" value={title} onChange={e => setTitle(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && title.trim()) startRecording(); }}
                    className="field-input" placeholder="ENTER TITLE" autoFocus />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label className="field-label">DATE</label>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)} className="field-input" />
                  </div>
                  <div className="form-field">
                    <label className="field-label">TIME</label>
                    <input type="time" value={time} onChange={e => setTime(e.target.value)} className="field-input" />
                  </div>
                </div>
                <div className="form-field">
                  <label className="field-label">PARTICIPANTS</label>
                  <input type="text" value={participants} onChange={e => setParticipants(e.target.value)} className="field-input" placeholder="OPTIONAL" />
                </div>
              </div>
              <button onClick={startRecording} className="btn-primary" disabled={!title.trim()}>⬤ START RECORDING</button>
              <div className="help-text">CHROME / EDGE REQUIRED • MICROPHONE ACCESS NEEDED • PRESS ENTER TO START</div>
            </div>
          </div>
        )}

        {view === 'LIVE' && (
          <div className="live-layout">
            <div className="live-header">
              <div className="live-title">{title || titleRef.current}</div>
              <div className="live-meta">{formatDate(date)} {time} {participants && `• ${participants}`}</div>
            </div>

            <div className="metrics-grid">
              <div className="metric"><div className="metric-label">TIME</div><div className="metric-value">{formatTime(duration)}</div></div>
              <div className="metric"><div className="metric-label">WORDS</div><div className="metric-value">{wordCount.toLocaleString()}</div></div>
              <div className="metric"><div className="metric-label">PACE</div><div className="metric-value">{pace || '---'}</div><div className="metric-unit">WPM</div></div>
              <div className="metric"><div className="metric-label">CONF</div><div className="metric-value">{confidence}</div><div className="metric-unit">%</div></div>
              <div className="metric metric-highlight"><div className="metric-label">ACT</div><div className="metric-value">{actions.length}</div></div>
              <div className="metric metric-highlight"><div className="metric-label">DEC</div><div className="metric-value">{decisions.length}</div></div>
              <div className="metric metric-highlight"><div className="metric-label">RSK</div><div className="metric-value">{risks.length}</div></div>
              <div className="metric metric-highlight"><div className="metric-label">QST</div><div className="metric-value">{questions.length}</div></div>
            </div>

            <div className="transcript-panel">
              <div className="transcript-header">
                LIVE TRANSCRIPT <span className="transcript-count">{wordCount} WORDS</span>
                {isRecording && !isPaused && <span className="rec-indicator">⬤ REC</span>}
                {isPaused && <span className="paused-indicator">⏸ PAUSED</span>}
              </div>
              <div className="transcript-body">
                {transcript && <div className="transcript-final">{transcript}</div>}
                {interim && <div className="transcript-interim">{interim}</div>}
                {!transcript && !interim && (
                  <div className="transcript-empty">
                    <div className="pulse"></div>
                    {isPaused ? 'PAUSED — CLICK RESUME TO CONTINUE' : 'LISTENING...'}
                  </div>
                )}
              </div>
            </div>

            <div className="controls">
              <button onClick={togglePause} className="ctrl-btn">{isPaused ? '▶ RESUME' : '⏸ PAUSE'}</button>
              <button onClick={stopRecording} className="ctrl-btn ctrl-primary">■ STOP & SAVE <kbd>CTRL+S</kbd></button>
            </div>
          </div>
        )}

        {view === 'LIBRARY' && !selected && (
          <div className="library-layout">
            <div className="library-header">
              <div className="library-title">SESSION LIBRARY • {filtered.length} OF {meetings.length}</div>
            </div>
            {filtered.length === 0 ? (
              <div className="empty-panel">
                <div className="empty-text">NO SESSIONS FOUND</div>
                <button onClick={() => setView('SETUP')} className="btn-primary">START NEW SESSION</button>
              </div>
            ) : (
              <div className="table">
                <div className="table-header">
                  <div className="th th-title">TITLE</div>
                  <div className="th th-date">DATE</div>
                  <div className="th th-time">TIME</div>
                  <div className="th th-dur">DUR</div>
                  <div className="th th-words">WORDS</div>
                  <div className="th th-act">ACT</div>
                  <div className="th th-dec">DEC</div>
                  <div className="th th-rsk">RSK</div>
                  <div className="th th-actions">ACTIONS</div>
                </div>
                {filtered.map(m => (
                  <div key={m.id} className="table-row" onClick={() => setSelected(m)}>
                    <div className="td td-title">{m.title}</div>
                    <div className="td td-date">{formatDate(m.date)}</div>
                    <div className="td td-time">{m.time}</div>
                    <div className="td td-dur">{formatTime(m.duration)}</div>
                    <div className="td td-words">{(m.wordCount || 0).toLocaleString()}</div>
                    <div className="td td-act">{m.actions?.length || 0}</div>
                    <div className="td td-dec">{m.decisions?.length || 0}</div>
                    <div className="td td-rsk">{m.risks?.length || 0}</div>
                    <div className="td td-actions" onClick={e => e.stopPropagation()}>
                      <button onClick={() => exportTXT(m)} className="action-btn">TXT</button>
                      <button onClick={() => exportJSON(m)} className="action-btn">JSON</button>
                      <button onClick={() => { if (window.confirm('DELETE THIS SESSION?')) setMeetings(prev => prev.filter(x => x.id !== m.id)); }} className="action-btn action-danger">DEL</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === 'LIBRARY' && selected && (
          <div className="detail-layout">
            <button onClick={() => setSelected(null)} className="back-btn">← BACK <kbd>ESC</kbd></button>
            <div className="detail-header">
              <div className="detail-title">{selected.title}</div>
              <div className="detail-meta">{formatDate(selected.date)} {selected.time} • {formatTime(selected.duration)} • {selected.wordCount} WORDS</div>
            </div>

            <div className="detail-grid">
              {selected.actions?.length > 0 && (
                <div className="detail-section">
                  <div className="section-header">ACTION ITEMS ({selected.actions.length})</div>
                  <div className="section-body">
                    {selected.actions.map((a, i) => (
                      <div key={a.id} className="detail-item">
                        <div className="item-header">
                          <span className="item-num">{String(i+1).padStart(3,'0')}</span>
                          <span className={`item-badge badge-${a.priority.toLowerCase()}`}>{a.priority}</span>
                          <span className="item-meta">{a.owner}</span>
                          <span className="item-time">{a.timestamp}</span>
                        </div>
                        <div className="item-text">{a.text}</div>
                        <div className="item-footer">DEADLINE: {a.deadline} • STATUS: {a.status}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {selected.decisions?.length > 0 && (
                <div className="detail-section">
                  <div className="section-header">DECISIONS ({selected.decisions.length})</div>
                  <div className="section-body">
                    {selected.decisions.map((d, i) => (
                      <div key={d.id} className="detail-item">
                        <div className="item-header">
                          <span className="item-num">{String(i+1).padStart(3,'0')}</span>
                          <span className={`item-badge badge-${d.impact.toLowerCase()}`}>{d.impact} IMPACT</span>
                          <span className="item-time">{d.timestamp}</span>
                        </div>
                        <div className="item-text">{d.text}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {selected.risks?.length > 0 && (
                <div className="detail-section">
                  <div className="section-header">RISKS ({selected.risks.length})</div>
                  <div className="section-body">
                    {selected.risks.map((r, i) => (
                      <div key={r.id} className="detail-item">
                        <div className="item-header">
                          <span className="item-num">{String(i+1).padStart(3,'0')}</span>
                          <span className={`item-badge badge-${r.severity.toLowerCase()}`}>{r.severity}</span>
                          <span className="item-time">{r.timestamp}</span>
                        </div>
                        <div className="item-text">{r.text}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {selected.questions?.length > 0 && (
                <div className="detail-section">
                  <div className="section-header">QUESTIONS ({selected.questions.length})</div>
                  <div className="section-body">
                    {selected.questions.map((q, i) => (
                      <div key={q.id} className="detail-item">
                        <div className="item-header">
                          <span className="item-num">{String(i+1).padStart(3,'0')}</span>
                          <span className="item-time">{q.timestamp}</span>
                        </div>
                        <div className="item-text">{q.text}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="detail-section" style={{ marginBottom: 16 }}>
              <div className="section-header">TRANSCRIPT</div>
              <div className="transcript-view">{selected.transcript || '(no transcript)'}</div>
            </div>

            <div className="detail-actions">
              <button onClick={() => exportTXT(selected)} className="btn-primary">EXPORT TXT</button>
              <button onClick={() => exportJSON(selected)} className="btn-secondary">EXPORT JSON</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AppWithBoundary() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
