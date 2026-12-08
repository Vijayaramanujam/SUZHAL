import React, { useState } from 'react';
import {
  Mic,
  MicOff,
  FileUp,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Users,
  Tag,
  Target,
  ArrowRight,
  Cpu,
  ScanText,
} from 'lucide-react';
import { PIPELINE_STAGES, DATA_SOURCES, TECH_STACK } from '../data/suzhalData';

export default function GoalStudio({
  scenarios,
  activeScenario,
  onSelectScenario,
  activeBlock,
  onCustomGoalAnalyzed,
  onJumpToTab,
}) {
  const [lang, setLang] = useState('en');
  const [goalText, setGoalText] = useState(activeScenario.title);
  const [isListening, setIsListening] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState([
    { name: 'Panchayat_Roof_Estimate_2026.pdf', type: 'Estimate + Scan', ocrStatus: 'Vision AI Parsed • 14 Govt Bldgs (45 kWp)' },
  ]);
  const [pipelineStep, setPipelineStep] = useState(6);
  const [isRunning, setIsRunning] = useState(false);

  const handleSelectPreset = (sc) => {
    onSelectScenario(sc.id);
    setGoalText(lang === 'ta' ? sc.tamilTitle : sc.title);
    setPipelineStep(6);
  };

  const toggleLanguage = (nextLang) => {
    setLang(nextLang);
    setGoalText(nextLang === 'ta' ? activeScenario.tamilTitle : activeScenario.title);
  };

  const handleVoiceCapture = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsListening(true);
      setTimeout(() => {
        const sample = lang === 'ta' ? activeScenario.tamilTitle : activeScenario.title;
        setGoalText(sample);
        setIsListening(false);
      }, 1200);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
    recognition.interimResults = false;
    setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) setGoalText(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const handleRunPipeline = () => {
    setIsRunning(true);
    setPipelineStep(1);
    let step = 1;
    const timer = setInterval(() => {
      step += 1;
      setPipelineStep(step);
      if (step >= 6) {
        clearInterval(timer);
        setIsRunning(false);
        onCustomGoalAnalyzed?.(goalText);
      }
    }, 340);
  };

  const handleDocUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const mapped = files.map((f) => ({
      name: f.name,
      type: f.name.toLowerCase().includes('go') ? 'G.O. / Circular' : 'DPR / Estimate Scan',
      ocrStatus: `Vision AI Parsed (${(f.size / 1024).toFixed(1)} KB) • LGD ${activeBlock.lgd}`,
    }));
    setUploadedDocs((prev) => [...mapped, ...prev]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid-2">
        <div className="glass-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span className="pill pill-emerald">STAGE A • GOAL INTAKE & DOCUMENT AI</span>
              <h2 style={{ margin: '6px 0 2px', fontSize: 19 }}>Plain-Language Officer Goal</h2>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className={`btn-secondary ${lang === 'en' ? 'active' : ''}`} onClick={() => toggleLanguage('en')}>
                English
              </button>
              <button className={`btn-secondary font-tamil ${lang === 'ta' ? 'active' : ''}`} onClick={() => toggleLanguage('ta')}>
                தமிழ் (Sarvam)
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {scenarios.map((sc) => (
              <button
                key={sc.id}
                onClick={() => handleSelectPreset(sc)}
                className={`btn-secondary ${activeScenario.id === sc.id ? 'active' : ''}`}
                style={{ fontSize: 11.5, padding: '6px 10px' }}
              >
                {sc.sector}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative' }}>
            <textarea
              rows={3}
              value={goalText}
              onChange={(e) => setGoalText(e.target.value)}
              placeholder={
                lang === 'ta'
                  ? 'உங்கள் ஊராட்சி மேம்பாட்டு இலக்கை தமிழில் அல்லது ஆங்கிலத்தில் உள்ளிடவும்...'
                  : 'Describe your Panchayat development goal in plain Tamil or English...'
              }
              className={lang === 'ta' ? 'font-tamil' : ''}
              style={{ width: '100%', resize: 'vertical', paddingRight: 115, lineHeight: 1.5 }}
            />
            <button
              onClick={handleVoiceCapture}
              className={`btn-secondary ${isListening ? 'active' : ''}`}
              style={{
                position: 'absolute',
                right: 10,
                bottom: 12,
                padding: '6px 11px',
                fontSize: 11.5,
                borderColor: isListening ? '#fb7185' : undefined,
                color: isListening ? '#fda4af' : undefined,
              }}
            >
              {isListening ? <MicOff size={14} /> : <Mic size={14} />}
              {isListening ? 'Listening...' : 'Voice (ASR)'}
            </button>
          </div>

          <div
            style={{
              background: 'rgba(5, 15, 13, 0.65)',
              border: '1px dashed rgba(16,185,129,0.28)',
              borderRadius: 12,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, fontWeight: 600 }}>
                <ScanText size={16} color="#34d399" />
                <span>G.O.s, Estimates, DPR Scans & Survey Data (Vision AI OCR)</span>
              </div>
              <label className="btn-secondary" style={{ fontSize: 11.5, padding: '6px 10px', cursor: 'pointer' }}>
                <FileUp size={13} /> Upload PDF / Scan
                <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.csv" style={{ display: 'none' }} onChange={handleDocUpload} />
              </label>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {uploadedDocs.map((doc, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 10px',
                    borderRadius: 8,
                    background: 'rgba(16,185,129,0.08)',
                    fontSize: 11.5,
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ fontWeight: 600, color: '#ecfdf5' }}>{doc.name}</span>
                  <span style={{ color: '#6ee7b7' }}>{doc.ocrStatus}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 11.5, color: '#9bb8ae' }}>
              ASR/NMT: <strong style={{ color: '#e2e8f0' }}>Sarvam + Bhashini</strong> • Target Block:{' '}
              <strong style={{ color: '#38bdf8' }}>{activeBlock.name}</strong>
            </div>
            <button className="btn-primary" onClick={handleRunPipeline} disabled={isRunning}>
              <Sparkles size={15} /> {isRunning ? 'Executing LangGraph Pipeline...' : 'Run AI Need Structuring & Match'}
            </button>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span className="pill pill-cyan">STAGE B • STRUCTURED NEEDS</span>
              <h2 style={{ margin: '6px 0 2px', fontSize: 19 }}>AI Extraction & Validation</h2>
            </div>
            <span className="pill pill-emerald">≤ 30s Plan SLA</span>
          </div>

          <div className="grid-2" style={{ gap: 10 }}>
            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: '#34d399', fontWeight: 700, marginBottom: 4 }}>
                <Target size={14} /> INTENT
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.45, color: '#e2e8f0' }}>{activeScenario.intent}</div>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: '#38bdf8', fontWeight: 700, marginBottom: 4 }}>
                <MapPin size={14} /> LOCATION (NORMALISED LGD)
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.45, color: '#e2e8f0' }}>
                {activeBlock.name} Block ({activeBlock.lgd}) • {activeScenario.location}
              </div>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: '#a855f7', fontWeight: 700, marginBottom: 4 }}>
                <Users size={14} /> BENEFICIARIES (SECC / KKI / SHG)
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.45, color: '#e2e8f0' }}>{activeScenario.beneficiaries}</div>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: '#f59e0b', fontWeight: 700, marginBottom: 4 }}>
                <Tag size={14} /> SECTOR & CONVERGENCE POOL
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.45, color: '#e2e8f0' }}>
                {activeScenario.sector} • Est. ₹{activeScenario.budgetLakhs}L ({activeScenario.expectedSavings})
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#fde68a' }}>
              <AlertTriangle size={15} color="#f59e0b" />
              <span>
                <strong>Missing Data Guard:</strong> {activeScenario.missingValidation}
              </span>
            </div>
            <button className="btn-secondary" style={{ fontSize: 11.5, padding: '5px 10px' }} onClick={() => onJumpToTab('convergence')}>
              Open Convergence <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <div>
            <span className="pill pill-violet">LANGGRAPH + GRAPHRAG + OPA</span>
            <h3 style={{ margin: '6px 0 0', fontSize: 17 }}>6-Stage End-to-End Technical Pipeline</h3>
          </div>
          <span className="font-mono-code" style={{ fontSize: 12, color: '#34d399' }}>
            Stage {Math.min(pipelineStep, 6)} / 6 Completed
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(205px, 1fr))', gap: 12 }}>
          {PIPELINE_STAGES.map((st, idx) => {
            const done = idx + 1 <= pipelineStep;
            return (
              <div
                key={st.stage}
                style={{
                  padding: 13,
                  borderRadius: 12,
                  background: done ? 'rgba(16, 185, 129, 0.11)' : 'rgba(255,255,255,0.03)',
                  border: done ? '1px solid rgba(16, 185, 129, 0.42)' : '1px solid rgba(255,255,255,0.06)',
                  transition: 'all 0.25s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: done ? '#6ee7b7' : '#9bb8ae' }}>{st.stage}</span>
                  {done && <CheckCircle2 size={14} color="#34d399" />}
                </div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.55 }}>
                  {st.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid-2">
        <div className="glass-panel" style={{ padding: 18 }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>7 Integrated Governance Data Sources</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 10 }}>
            {DATA_SOURCES.map((ds) => (
              <div key={ds.id} style={{ padding: 10, borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#6ee7b7' }}>
                  {ds.id}. {ds.title}
                </div>
                <div style={{ fontSize: 11.5, color: '#9bb8ae', marginTop: 3 }}>{ds.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Cpu size={17} color="#38bdf8" />
            <h3 style={{ margin: 0, fontSize: 16 }}>Sovereign Open-Source Tech Stack</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 10 }}>
            {TECH_STACK.map((t) => (
              <div key={t.name} style={{ padding: 10, borderRadius: 10, background: 'rgba(56, 189, 248, 0.06)', border: '1px solid rgba(56, 189, 248, 0.18)' }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#7dd3fc' }}>{t.name}</div>
                <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 3 }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
