import React, { useState } from 'react';
import {
  Compass,
  Mic,
  GitMerge,
  ShieldCheck,
  BookOpen,
  UserCheck,
  MapPin,
  ArrowRight,
  WifiOff,
  CheckCircle2,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  TEAM_INFO,
  ROLES,
  KANYAKUMARI_BLOCKS,
  GOAL_SCENARIOS,
  MVP_TARGETS,
  INITIAL_AUDIT_LOG,
} from './data/suzhalData';
import Monument3DViewer from './components/Monument3DViewer';
import { FundingMixDonut, SchemeScoreBars } from './components/Charts';
import GoalStudio from './components/GoalStudio';
import ConvergencePlanner from './components/ConvergencePlanner';
import PathwayCompliance from './components/PathwayCompliance';
import BlueprintImpact from './components/BlueprintImpact';

const TABS = [
  { id: 'overview', label: 'Command & 3D Twin', icon: Compass },
  { id: 'goal', label: 'Goal Studio (Tamil / AI)', icon: Mic },
  { id: 'convergence', label: 'Convergence & Math', icon: GitMerge },
  { id: 'pathway', label: 'Pathway, Compliance & Repo', icon: ShieldCheck },
  { id: 'blueprint', label: 'Blueprint, Impact & Research', icon: BookOpen },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [roleId, setRoleId] = useState('collector');
  const [blockId, setBlockId] = useState('agastheeswaram');
  const [scenarioId, setScenarioId] = useState('solar_panchayat');
  const [auditLog, setAuditLog] = useState(INITIAL_AUDIT_LOG);

  const activeRole = ROLES.find((r) => r.id === roleId) || ROLES[0];
  const activeBlock = KANYAKUMARI_BLOCKS.find((b) => b.id === blockId) || KANYAKUMARI_BLOCKS[0];
  const activeScenario = GOAL_SCENARIOS.find((s) => s.id === scenarioId) || GOAL_SCENARIOS[0];

  const handleAppendAudit = ({ actor, action, clause }) => {
    const nextNum = 9042 + auditLog.length - INITIAL_AUDIT_LOG.length;
    const randHex = Math.floor(1000 + Math.random() * 8999).toString(16);
    setAuditLog((prev) => [
      {
        id: `AUD-${nextNum}`,
        ts: '2026-12-07 21:25 IST',
        actor,
        action,
        clause,
        hash: `0x${randHex}...e4a2`,
      },
      ...prev,
    ]);
  };

  return (
    <div className="app-shell grid-bg-subtle">
      {/* Top Civic Command Header */}
      <header className="top-nav">
        <div className="nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {/* Custom SUZHAL Bifurcated Arrow Logo */}
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'linear-gradient(145deg, rgba(16,185,129,0.22), rgba(56,189,248,0.14))',
                border: '1px solid rgba(52,211,153,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
                <path d="M16 28V16M16 16C16 11 11 8 7 6M16 16C16 11 21 8 25 6" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 2" />
                <path d="M5 9L7 5L11 7" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 7L25 5L27 9" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: '0.03em' }}>
                  {TEAM_INFO.project}
                </span>
                <span className="font-tamil" style={{ fontSize: 15, color: '#34d399', fontWeight: 700 }}>
                  {TEAM_INFO.tamilName}
                </span>
                <span className="pill pill-emerald" style={{ fontSize: 10 }}>
                  <span className="pulse-dot" /> DRDA KANNIYAKUMARI
                </span>
                <span className="pill pill-cyan" style={{ fontSize: 10 }}>
                  <WifiOff size={10} /> Offline PWA Ready
                </span>
              </div>
              <div style={{ fontSize: 12, color: '#9bb8ae', marginTop: 2 }}>
                {TEAM_INFO.subtitle} • {TEAM_INFO.event}
              </div>
            </div>
          </div>

          {/* Role-Based Access Switcher + Block Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={14} color="#38bdf8" />
              <select
                value={blockId}
                onChange={(e) => setBlockId(e.target.value)}
                aria-label="Select Kanniyakumari Block"
                style={{ padding: '7px 10px', fontSize: 12.5 }}
              >
                {KANYAKUMARI_BLOCKS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.lgd})
                  </option>
                ))}
              </select>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                padding: 4,
                borderRadius: 11,
                background: 'rgba(16,185,129,0.08)',
                border: '1px solid rgba(16,185,129,0.25)',
              }}
            >
              <UserCheck size={14} color="#34d399" style={{ marginLeft: 6 }} />
              {ROLES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRoleId(r.id)}
                  style={{
                    border: 'none',
                    borderRadius: 8,
                    padding: '6px 10px',
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: roleId === r.id ? '#10b981' : 'transparent',
                    color: roleId === r.id ? '#03150f' : '#cbd5e1',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="tab-strip">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                <Icon size={15} />
                {t.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-container">
        {/* RBAC Active Context Strip */}
        <div
          className="glass-panel"
          style={{
            padding: '10px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="pill pill-emerald">{activeRole.badge}</span>
            <span style={{ fontSize: 12.5, color: '#e2e8f0' }}>{activeRole.summary}</span>
          </div>
          <div style={{ fontSize: 11.5, color: '#6ee7b7', fontWeight: 600 }}>{activeRole.kpi}</div>
        </div>

        {activeTab === 'overview' && (
          <>
            {/* Hero Split: 3D Monument Twin + Officer Decision Insights */}
            <div className="grid-hero">
              {/* Left: Interactive 3D Thiruvalluvar / GLB Viewer */}
              <Monument3DViewer
                activeScenarioId={scenarioId}
                onSelectScenario={(id) => setScenarioId(id)}
                activeBlock={activeBlock}
              />

              {/* Right: Problem Statement, 4-Step Flow & Sample Goal Insights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="glass-panel" style={{ padding: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="pill pill-amber">PROBLEM STATEMENT • DRDA KANNIYAKUMARI</span>
                    <span className="font-mono-code" style={{ fontSize: 11, color: '#9bb8ae' }}>
                      {activeBlock.pending} Pending DPRs
                    </span>
                  </div>
                  <h1 className="font-serif-display" style={{ margin: '10px 0 8px', fontSize: 28, lineHeight: 1.15, fontWeight: 400 }}>
                    Every Union, State & Special-Fund Scheme — <span style={{ color: '#34d399', fontStyle: 'italic' }}>Converged & Clause-Checked</span>.
                  </h1>
                  <p style={{ margin: 0, fontSize: 13, color: '#9bb8ae', lineHeight: 1.55 }}>{TEAM_INFO.problemStatement}</p>

                  {/* 4-Stage Core Flow */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 14 }}>
                    {TEAM_INFO.coreFlow.map((step, i) => (
                      <div
                        key={step.id}
                        onClick={() => setActiveTab(i === 0 ? 'goal' : i === 1 ? 'convergence' : 'pathway')}
                        style={{
                          padding: '9px 8px',
                          borderRadius: 10,
                          background: 'rgba(16,185,129,0.08)',
                          border: '1px solid rgba(16,185,129,0.22)',
                          cursor: 'pointer',
                        }}
                      >
                        <div className="font-mono-code" style={{ fontSize: 10, color: '#34d399', fontWeight: 700 }}>
                          0{i + 1}
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 700, marginTop: 2 }}>{step.label}</div>
                        <div style={{ fontSize: 10.5, color: '#9bb8ae', marginTop: 2 }}>{step.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Officer Insights Dashboard Card (Page 2 Match) */}
                <div className="glass-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <div>
                      <span className="pill pill-emerald">OFFICER INSIGHTS DASHBOARD</span>
                      <div style={{ fontSize: 14, fontWeight: 700, marginTop: 5 }}>“{activeScenario.title}”</div>
                    </div>
                    <select
                      value={scenarioId}
                      onChange={(e) => setScenarioId(e.target.value)}
                      style={{ padding: '6px 10px', fontSize: 12 }}
                    >
                      {GOAL_SCENARIOS.map((sc) => (
                        <option key={sc.id} value={sc.id}>
                          {sc.sector}
                        </option>
                      ))}
                    </select>
                  </div>

                  <FundingMixDonut schemes={activeScenario.schemes} totalLakhs={activeScenario.budgetLakhs} />

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 700 }}>Top Scheme Matches (Score)</span>
                      <button className="btn-secondary" style={{ fontSize: 11.5, padding: '5px 10px' }} onClick={() => setActiveTab('convergence')}>
                        Tune Weights & Matrix <ArrowRight size={12} />
                      </button>
                    </div>
                    <SchemeScoreBars schemes={activeScenario.schemes} />
                  </div>
                </div>
              </div>
            </div>

            {/* Kanniyakumari 9-Block District Pulse Strip */}
            <div className="glass-panel" style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <span className="pill pill-cyan">KANNIYAKUMARI DISTRICT • 9 PANCHAYAT UNIONS (LGD TELEMETRY)</span>
                  <h3 style={{ margin: '6px 0 0', fontSize: 16 }}>Live Block Convergence & Scrutiny Queue</h3>
                </div>
                <span style={{ fontSize: 12, color: '#9bb8ae' }}>Click any block to switch active LGD context</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: 10 }}>
                {KANYAKUMARI_BLOCKS.map((b) => {
                  const selected = b.id === blockId;
                  return (
                    <div
                      key={b.id}
                      onClick={() => setBlockId(b.id)}
                      style={{
                        padding: 12,
                        borderRadius: 12,
                        cursor: 'pointer',
                        background: selected ? 'rgba(16,185,129,0.14)' : 'rgba(255,255,255,0.03)',
                        border: selected ? '1px solid #34d399' : '1px solid rgba(255,255,255,0.06)',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 700, fontSize: 13 }}>{b.name}</span>
                        <span className="font-mono-code" style={{ fontSize: 10.5, color: '#7dd3fc' }}>
                          {b.lgd}
                        </span>
                      </div>
                      <div style={{ fontSize: 11.5, color: '#9bb8ae', marginTop: 4 }}>{b.focus}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginTop: 8, color: '#cbd5e1' }}>
                        <span>{b.panchayats} Panchayats</span>
                        <span style={{ color: '#34d399', fontWeight: 700 }}>₹{b.convergenceCr} Cr</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MVP Performance Targets Strip */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
              {MVP_TARGETS.map((m) => (
                <div key={m.label} className="glass-panel" style={{ padding: 14 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: '#34d399' }}>{m.metric}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{m.label}</div>
                  <div style={{ fontSize: 11, color: '#9bb8ae', marginTop: 3 }}>{m.sub}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'goal' && (
          <GoalStudio
            scenarios={GOAL_SCENARIOS}
            activeScenario={activeScenario}
            onSelectScenario={(id) => setScenarioId(id)}
            activeBlock={activeBlock}
            onCustomGoalAnalyzed={(text) =>
              handleAppendAudit({
                actor: activeRole.name,
                action: `LangGraph 6-stage structured need for goal: "${text.slice(0, 48)}..."`,
                clause: `LGD ${activeBlock.lgd}`,
              })
            }
            onJumpToTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'convergence' && (
          <ConvergencePlanner activeScenario={activeScenario} onJumpToTab={(tab) => setActiveTab(tab)} />
        )}

        {activeTab === 'pathway' && (
          <PathwayCompliance
            activeScenario={activeScenario}
            activeRole={activeRole}
            auditLog={auditLog}
            onAppendAudit={handleAppendAudit}
          />
        )}

        {activeTab === 'blueprint' && <BlueprintImpact />}

        {/* Team & Attribution Footer */}
        <footer
          className="glass-panel"
          style={{
            padding: '14px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginTop: 6,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="pill pill-emerald">
              <Sparkles size={11} /> {TEAM_INFO.event}
            </span>
            <span style={{ fontSize: 12.5, fontWeight: 700 }}>
              Team {TEAM_INFO.teamName}
            </span>
            <span style={{ fontSize: 12, color: '#9bb8ae', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Users size={13} /> {TEAM_INFO.members.join('  •  ')}
            </span>
          </div>
          <div style={{ fontSize: 11.5, color: '#6ee7b7', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={13} /> Built for {TEAM_INFO.agency} • Drop any .GLB onto the 3D Viewport
          </div>
        </footer>
      </main>
    </div>
  );
}
