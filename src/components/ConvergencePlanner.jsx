import React, { useMemo, useState } from 'react';
import { Sliders, ShieldCheck, AlertOctagon, Layers, ArrowRight, RotateCcw } from 'lucide-react';
import { FundingMixDonut, SchemeScoreBars } from './Charts';

export default function ConvergencePlanner({ activeScenario, onJumpToTab }) {
  const [weights, setWeights] = useState({ w1: 0.4, w2: 0.35, w3: 0.25 });

  const [allocations, setAllocations] = useState(() => {
    const map = {};
    activeScenario.workItems.forEach((w) => {
      map[w.id] = [w.defaultScheme];
    });
    return map;
  });

  React.useEffect(() => {
    const map = {};
    activeScenario.workItems.forEach((w) => {
      map[w.id] = [w.defaultScheme];
    });
    setAllocations(map);
  }, [activeScenario]);

  const [allowOverlapTest, setAllowOverlapTest] = useState(false);

  const totalW = weights.w1 + weights.w2 + weights.w3 || 1;
  const nw1 = weights.w1 / totalW;
  const nw2 = weights.w2 / totalW;
  const nw3 = weights.w3 / totalW;

  const rankedSchemes = useMemo(() => {
    return activeScenario.schemes
      .map((s) => {
        const computedScore = (nw1 * s.E + nw2 * s.R + nw3 * s.F) * 100;
        return { ...s, computedScore };
      })
      .sort((a, b) => b.computedScore - a.computedScore);
  }, [activeScenario, nw1, nw2, nw3]);

  const { dynamicSchemes, totalAssignedLakhs, doubleFundingCount } = useMemo(() => {
    const schemeTotals = {};
    activeScenario.schemes.forEach((s) => {
      schemeTotals[s.id] = 0;
    });

    let total = 0;
    let overlaps = 0;

    activeScenario.workItems.forEach((w) => {
      const assigned = allocations[w.id] || [];
      if (assigned.length > 1) overlaps += 1;
      assigned.forEach((sid) => {
        schemeTotals[sid] = (schemeTotals[sid] || 0) + w.costLakhs;
        total += w.costLakhs;
      });
    });

    const enriched = activeScenario.schemes.map((s) => {
      const amt = schemeTotals[s.id] || 0;
      const pct = total > 0 ? Math.round((amt / total) * 100) : 0;
      return { ...s, amountLakhs: amt, sharePct: pct };
    });

    return { dynamicSchemes: enriched, totalAssignedLakhs: total, doubleFundingCount: overlaps };
  }, [activeScenario, allocations]);

  const handleAssign = (workId, schemeId) => {
    setAllocations((prev) => {
      const current = prev[workId] || [];
      if (allowOverlapTest) {
        const exists = current.includes(schemeId);
        const next = exists ? current.filter((id) => id !== schemeId) : [...current, schemeId];
        return { ...prev, [workId]: next.length ? next : [schemeId] };
      }
      return { ...prev, [workId]: [schemeId] };
    });
  };

  const resetOptimal = () => {
    setAllowOverlapTest(false);
    const map = {};
    activeScenario.workItems.forEach((w) => {
      map[w.id] = [w.defaultScheme];
    });
    setAllocations(map);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid-3">
        <div className="glass-panel" style={{ padding: 16 }}>
          <span className="pill pill-emerald">1. SCHEME MATCH SCORE</span>
          <div className="formula-box" style={{ marginTop: 10 }}>
            S = w₁·E + w₂·R + w₃·F
          </div>
          <div style={{ fontSize: 12, color: '#9bb8ae', marginTop: 8 }}>
            Combines Eligibility (<strong style={{ color: '#e2e8f0' }}>E</strong>), Sector Relevance (
            <strong style={{ color: '#e2e8f0' }}>R</strong>), and Fund Availability (<strong style={{ color: '#e2e8f0' }}>F</strong>) across Layer 1 Rule Filter + Layer 2 GraphRAG.
          </div>
        </div>

        <div className="glass-panel" style={{ padding: 16 }}>
          <span className="pill pill-cyan">2. CONVERGENCE OPTIMISATION</span>
          <div className="formula-box" style={{ marginTop: 10 }}>
            Max Σ Fᵢxᵢ &nbsp; s.t. &nbsp; Σ xᵢⱼ ≤ 1
          </div>
          <div style={{ fontSize: 12, color: '#9bb8ae', marginTop: 8 }}>
            Solves Layer 3 Best Mix so each DPR line-item <em>j</em> receives funding from at most one scheme <em>i</em> — guaranteeing <strong>0 double funding</strong>.
          </div>
        </div>

        <div className="glass-panel" style={{ padding: 16 }}>
          <span className="pill pill-amber">3. COMPLIANCE RANK CHECK</span>
          <div className="formula-box" style={{ marginTop: 10 }}>
            Pass if rk(P) = 1 for all k
          </div>
          <div style={{ fontSize: 12, color: '#9bb8ae', marginTop: 8 }}>
            Every statutory rule check <em>k</em> in proposal matrix <em>P</em> must pass deterministically via Open Policy Agent before sanction.
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="glass-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 17 }}>Top Scheme Matches (Live Score)</h3>
              <div style={{ fontSize: 12, color: '#9bb8ae' }}>Adjust w₁, w₂, w₃ weights to inspect scheme sensitivity</div>
            </div>
            <Sliders size={17} color="#34d399" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, padding: 10, borderRadius: 12, background: 'rgba(255,255,255,0.03)' }}>
            <div>
              <div style={{ fontSize: 11, color: '#9bb8ae' }}>w₁ Eligibility ({(nw1 * 100).toFixed(0)}%)</div>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={weights.w1}
                onChange={(e) => setWeights((p) => ({ ...p, w1: parseFloat(e.target.value) }))}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#9bb8ae' }}>w₂ Relevance ({(nw2 * 100).toFixed(0)}%)</div>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={weights.w2}
                onChange={(e) => setWeights((p) => ({ ...p, w2: parseFloat(e.target.value) }))}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#9bb8ae' }}>w₃ Fund Fit ({(nw3 * 100).toFixed(0)}%)</div>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={weights.w3}
                onChange={(e) => setWeights((p) => ({ ...p, w3: parseFloat(e.target.value) }))}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <SchemeScoreBars schemes={rankedSchemes} />
        </div>

        <div className="glass-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 17 }}>Converged Funding Mix (Interactive)</h3>
              <div style={{ fontSize: 12, color: '#9bb8ae' }}>Goal: “{activeScenario.title}”</div>
            </div>
            <span className={`pill ${doubleFundingCount === 0 ? 'pill-emerald' : 'pill-rose'}`}>
              {doubleFundingCount === 0 ? 'Σ x_ij ≤ 1 Valid' : `${doubleFundingCount} Overlap Detected`}
            </span>
          </div>

          <FundingMixDonut schemes={dynamicSchemes} totalLakhs={totalAssignedLakhs} />
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Layers size={17} color="#34d399" />
              <h3 style={{ margin: 0, fontSize: 17 }}>Zero Double-Funding Convergence Matrix (xᵢⱼ Allocation)</h3>
            </div>
            <div style={{ fontSize: 12, color: '#9bb8ae', marginTop: 3 }}>
              Assign each work package <em>j</em> to a funding stream <em>i</em>. Toggle "Simulate Double-Funding" to test how SUZHAL blocks overlap.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className={`btn-secondary ${allowOverlapTest ? 'active' : ''}`}
              style={allowOverlapTest ? { borderColor: '#fb7185', color: '#fda4af', background: 'rgba(251,113,133,0.16)' } : undefined}
              onClick={() => setAllowOverlapTest((v) => !v)}
            >
              {allowOverlapTest ? 'Overlap Test Mode: ON' : 'Simulate Double-Funding'}
            </button>
            <button className="btn-secondary" onClick={resetOptimal}>
              <RotateCcw size={13} /> Reset Optimal Mix
            </button>
          </div>
        </div>

        {doubleFundingCount > 0 && (
          <div
            style={{
              marginBottom: 14,
              padding: '10px 14px',
              borderRadius: 10,
              background: 'rgba(251, 113, 133, 0.14)',
              border: '1px solid rgba(251, 113, 133, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#fecdd3', fontSize: 12.5 }}>
              <AlertOctagon size={17} color="#fb7185" />
              <span>
                <strong>Compliance Block (16th FC §4.2(b)):</strong> Σ xᵢⱼ &gt; 1 detected on {doubleFundingCount} work component(s). PFMS SNA submission blocked until overlap is cleared.
              </span>
            </div>
            <button className="btn-secondary" style={{ fontSize: 11.5 }} onClick={resetOptimal}>
              Auto-Resolve Overlap
            </button>
          </div>
        )}

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(16,185,129,0.22)', textAlign: 'left', color: '#9bb8ae' }}>
                <th style={{ padding: '10px 8px' }}>Work Package (j)</th>
                <th style={{ padding: '10px 8px' }}>Est. Cost</th>
                {activeScenario.schemes.map((s) => (
                  <th key={s.id} style={{ padding: '10px 8px', textAlign: 'center' }}>
                    <span style={{ color: s.color }}>{s.name}</span>
                  </th>
                ))}
                <th style={{ padding: '10px 8px', textAlign: 'right' }}>Σ xᵢⱼ</th>
              </tr>
            </thead>
            <tbody>
              {activeScenario.workItems.map((w) => {
                const assigned = allocations[w.id] || [];
                const violated = assigned.length > 1;
                return (
                  <tr
                    key={w.id}
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.05)',
                      background: violated ? 'rgba(251,113,133,0.08)' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '11px 8px', fontWeight: 600 }}>{w.name}</td>
                    <td className="font-mono-code" style={{ padding: '11px 8px', color: '#cbd5e1' }}>
                      ₹{w.costLakhs.toFixed(1)}L
                    </td>
                    {activeScenario.schemes.map((s) => {
                      const active = assigned.includes(s.id);
                      const isEligible = w.eligible.includes(s.id);
                      return (
                        <td key={s.id} style={{ padding: '8px', textAlign: 'center' }}>
                          <button
                            onClick={() => handleAssign(w.id, s.id)}
                            disabled={!isEligible && !allowOverlapTest}
                            title={isEligible ? `Assign to ${s.name}` : `Ineligible under ${s.clause}`}
                            style={{
                              width: 34,
                              height: 28,
                              borderRadius: 7,
                              border: active
                                ? `1px solid ${s.color}`
                                : isEligible
                                ? '1px solid rgba(255,255,255,0.14)'
                                : '1px solid rgba(255,255,255,0.04)',
                              background: active ? s.color : isEligible ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.01)',
                              color: active ? '#03150f' : isEligible ? '#9bb8ae' : '#3e524b',
                              fontWeight: 800,
                              fontSize: 11,
                              cursor: isEligible || allowOverlapTest ? 'pointer' : 'not-allowed',
                            }}
                          >
                            {active ? '1' : isEligible ? '0' : '×'}
                          </button>
                        </td>
                      );
                    })}
                    <td
                      className="font-mono-code"
                      style={{
                        padding: '11px 8px',
                        textAlign: 'right',
                        fontWeight: 700,
                        color: violated ? '#fb7185' : '#34d399',
                      }}
                    >
                      {assigned.length} {violated ? '(!)' : '✓'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#9bb8ae' }}>
            <ShieldCheck size={16} color="#34d399" />
            <span>Every cell marked × is blocked by Layer 1 OPA eligibility clauses before optimisation.</span>
          </div>
          <button className="btn-primary" onClick={() => onJumpToTab('pathway')}>
            Generate Execution Pathway <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
