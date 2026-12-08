import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Shield,
  BookOpen,
  Globe,
  TrendingUp,
  Layers,
  Award,
} from 'lucide-react';
import {
  TEAM_INFO,
  EXISTING_GAPS,
  PROPOSED_MODULES,
  CHALLENGES_STRATEGIES,
  FEASIBILITY_PILLARS,
  IMPLEMENTATION_ROADMAP,
  MVP_TARGETS,
  TARGET_IMPACTS,
  BENEFIT_PILLARS,
  UN_SDGS,
  RESEARCH_REFERENCES,
} from '../data/suzhalData';

export default function BlueprintImpact() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Existing Solutions & Gaps vs SUZHAL */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ marginBottom: 14 }}>
          <span className="pill pill-rose">EXISTING SOLUTIONS & GAPS</span>
          <h2 style={{ margin: '6px 0 2px', fontSize: 19 }}>Why Existing Portals Miss Funds & How SUZHAL Bridges Them</h2>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(16,185,129,0.22)', textAlign: 'left', color: '#9bb8ae' }}>
                <th style={{ padding: '10px 8px' }}>Existing Portal</th>
                <th style={{ padding: '10px 8px' }}>Current Scope</th>
                <th style={{ padding: '10px 8px' }}>Critical Gap</th>
                <th style={{ padding: '10px 8px' }}>SUZHAL Solution</th>
              </tr>
            </thead>
            <tbody>
              {EXISTING_GAPS.map((row) => (
                <tr key={row.name} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '11px 8px', fontWeight: 700, color: '#f1f7f5' }}>{row.name}</td>
                  <td style={{ padding: '11px 8px', color: '#cbd5e1' }}>{row.role}</td>
                  <td style={{ padding: '11px 8px', color: '#fda4af' }}>
                    <AlertCircle size={13} style={{ display: 'inline', marginRight: 5 }} />
                    {row.gap}
                  </td>
                  <td style={{ padding: '11px 8px', color: '#6ee7b7' }}>
                    <CheckCircle2 size={13} style={{ display: 'inline', marginRight: 5 }} />
                    {row.suzhalFix}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5 Proposed Solution Modules */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <span className="pill pill-emerald">PROPOSED SOLUTION ARCHITECTURE</span>
        <h2 style={{ margin: '6px 0 14px', fontSize: 19 }}>5 Core SUZHAL Capabilities</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {PROPOSED_MODULES.map((m) => (
            <div
              key={m.num}
              style={{
                padding: 14,
                borderRadius: 12,
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
              }}
            >
              <div className="font-mono-code" style={{ fontSize: 11, color: '#34d399', fontWeight: 700 }}>
                MODULE {m.num}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, margin: '4px 0' }}>{m.title}</div>
              <div style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.45 }}>{m.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MVP Targets + Challenges & Strategies */}
      <div className="grid-2">
        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <TrendingUp size={17} color="#34d399" />
            <h3 style={{ margin: 0, fontSize: 17 }}>Performance Metrics (MVP Targets)</h3>
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            {MVP_TARGETS.map((t) => (
              <div key={t.label} style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#34d399' }}>{t.metric}</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#f1f7f5' }}>{t.label}</div>
                <div style={{ fontSize: 11, color: '#9bb8ae', marginTop: 3 }}>{t.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Shield size={17} color="#38bdf8" />
            <h3 style={{ margin: 0, fontSize: 17 }}>Challenges, Strategies & 4-Step Implementation</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CHALLENGES_STRATEGIES.map((cs) => (
              <div key={cs.challenge} style={{ padding: 10, borderRadius: 10, background: 'rgba(56, 189, 248, 0.07)', border: '1px solid rgba(56,189,248,0.2)' }}>
                <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                  <span style={{ color: '#fda4af' }}>{cs.challenge}</span> → <span style={{ color: '#6ee7b7' }}>{cs.strategy}</span>
                </div>
                <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 3 }}>{cs.detail}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {IMPLEMENTATION_ROADMAP.map((r) => (
              <div key={r.step} style={{ padding: 10, borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="font-mono-code" style={{ fontSize: 10.5, color: '#fcd34d', fontWeight: 700 }}>
                  {r.step}: {r.title}
                </div>
                <div style={{ fontSize: 11, color: '#9bb8ae', marginTop: 3 }}>{r.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5 Feasibility & Viability Pillars */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <span className="pill pill-amber">FEASIBILITY, VIABILITY & DEPLOYMENT READINESS</span>
        <h3 style={{ margin: '6px 0 12px', fontSize: 17 }}>5-Pillar Readiness Matrix (Pilot 2 Blocks → 38 Districts)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {FEASIBILITY_PILLARS.map((fp) => (
            <div key={fp.title} style={{ padding: 13, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fcd34d', marginBottom: 6 }}>{fp.title}</div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.6 }}>
                {fp.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Impact on 5 Target Audiences + 4 Benefit Pillars + UN SDGs */}
      <div className="glass-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <span className="pill pill-emerald">IMPACT & BENEFITS</span>
          <h3 style={{ margin: '6px 0 12px', fontSize: 17 }}>Impact on 5 Governance Personas & Villagers</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
            {TARGET_IMPACTS.map((ti) => (
              <div key={ti.audience} style={{ padding: 12, borderRadius: 12, background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#6ee7b7', marginBottom: 6 }}>{ti.audience}</div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11.5, color: '#e2e8f0', lineHeight: 1.55 }}>
                  {ti.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid-4">
          {BENEFIT_PILLARS.map((bp) => (
            <div key={bp.category} style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#7dd3fc', marginBottom: 6 }}>
                <Layers size={13} style={{ display: 'inline', marginRight: 5 }} />
                {bp.category}
              </div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.55 }}>
                {bp.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <Globe size={16} color="#fcd34d" />
            <h4 style={{ margin: 0, fontSize: 15 }}>UN Sustainable Development Goals Alignment</h4>
          </div>
          <div className="grid-4">
            {UN_SDGS.map((sdg) => (
              <div
                key={sdg.num}
                style={{
                  padding: 13,
                  borderRadius: 12,
                  background: `${sdg.color}22`,
                  border: `1px solid ${sdg.color}66`,
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>SDG {sdg.num}</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#f8fafc', marginTop: 2 }}>{sdg.title}</div>
                <div style={{ fontSize: 11, color: '#cbd5e1', marginTop: 5 }}>{sdg.schemeLink}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Research & References + Team */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={17} color="#34d399" />
            <h3 style={{ margin: 0, fontSize: 17 }}>Statutory & Research References</h3>
          </div>
          <span className="pill pill-emerald">
            <Award size={12} /> {TEAM_INFO.event} • Team {TEAM_INFO.teamName}
          </span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(16,185,129,0.22)', textAlign: 'left', color: '#9bb8ae' }}>
                <th style={{ padding: '10px 8px' }}>Description</th>
                <th style={{ padding: '10px 8px' }}>Methods Used</th>
                <th style={{ padding: '10px 8px' }}>Inference for SUZHAL</th>
              </tr>
            </thead>
            <tbody>
              {RESEARCH_REFERENCES.map((ref) => (
                <tr key={ref.description} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '10px 8px', fontWeight: 600, color: '#f1f7f5' }}>{ref.description}</td>
                  <td style={{ padding: '10px 8px', color: '#cbd5e1' }}>{ref.methods}</td>
                  <td style={{ padding: '10px 8px', color: '#6ee7b7' }}>{ref.inference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
