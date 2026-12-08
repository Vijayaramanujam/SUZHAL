import React, { useState, useEffect } from 'react';
import {
  Route,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ShieldCheck,
  FileCheck2,
  GitBranch,
  History,
  Lock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { VERSIONED_REPO, PENDING_GO_DRAFT } from '../data/suzhalData';

export default function PathwayCompliance({ activeScenario, activeRole, auditLog, onAppendAudit }) {
  const [pathwaySteps, setPathwaySteps] = useState(activeScenario.pathway);
  const [checks, setChecks] = useState(activeScenario.complianceChecks);
  const [repoList, setRepoList] = useState(VERSIONED_REPO);
  const [goApproved, setGoApproved] = useState(false);

  useEffect(() => {
    setPathwaySteps(activeScenario.pathway);
    setChecks(activeScenario.complianceChecks);
  }, [activeScenario]);

  const canApproveRules = activeRole.permissions.includes('approve_go_rules');
  const canVerifyCompliance = activeRole.permissions.includes('verify_compliance') || activeRole.id === 'block_officer';

  const passingCount = checks.filter((c) => c.status === 'pass').length;
  const allRankPass = passingCount === checks.length;

  const toggleStepStatus = (stepNum) => {
    setPathwaySteps((prev) =>
      prev.map((st) => {
        if (st.step !== stepNum) return st;
        const next = st.status === 'done' ? 'active' : st.status === 'active' ? 'done' : 'done';
        return { ...st, status: next };
      })
    );
  };

  const resolveFlag = (checkId) => {
    const target = checks.find((c) => c.id === checkId);
    if (!target || target.status === 'pass') return;
    setChecks((prev) =>
      prev.map((c) =>
        c.id === checkId
          ? {
              ...c,
              status: 'pass',
              evidence: 'DigiLocker / AE Signed PDF Verified via OCR',
              detail: 'Flag resolved — deterministic check rk(P) = 1 satisfied.',
            }
          : c
      )
    );
    onAppendAudit?.({
      actor: activeRole.name,
      action: `Resolved compliance flag: ${target.rule}`,
      clause: target.clause,
    });
  };

  const handleApproveGoDraft = () => {
    if (!canApproveRules || goApproved) return;
    setGoApproved(true);
    setRepoList((prev) => [
      {
        id: PENDING_GO_DRAFT.id,
        scheme: PENDING_GO_DRAFT.title,
        tier: 'State G.O. Update',
        version: 'v2026.12.02',
        status: 'Active',
        effective: '02 Dec 2026 (Officer Approved)',
        clauses: '§4.1.c Coastal Marine IP66, NNT 15% Exemption',
        note: 'AI-drafted from uploaded circular and approved via RBAC human-in-the-loop.',
      },
      ...prev,
    ]);
    onAppendAudit?.({
      actor: activeRole.name,
      action: `Approved AI-drafted rule update: ${PENDING_GO_DRAFT.title}`,
      clause: 'G.O.(Ms) No. 142 RD&PR',
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Pathway Generator */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <span className="pill pill-cyan">4. PATHWAY GENERATOR • CONCEPT → DPR → APPROVAL → WORK</span>
            <h2 style={{ margin: '6px 0 2px', fontSize: 19 }}>Execution Roadmap: {activeScenario.title}</h2>
          </div>
          <span style={{ fontSize: 12, color: '#9bb8ae' }}>Click any step to mark milestone complete</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
          {pathwaySteps.map((st) => {
            const isDone = st.status === 'done';
            const isActive = st.status === 'active';
            return (
              <div
                key={st.step}
                onClick={() => toggleStepStatus(st.step)}
                style={{
                  padding: 14,
                  borderRadius: 13,
                  cursor: 'pointer',
                  background: isDone
                    ? 'rgba(16, 185, 129, 0.12)'
                    : isActive
                    ? 'rgba(56, 189, 248, 0.11)'
                    : 'rgba(255,255,255,0.03)',
                  border: isDone
                    ? '1px solid rgba(16, 185, 129, 0.45)'
                    : isActive
                    ? '1px solid rgba(56, 189, 248, 0.45)'
                    : '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span className="font-mono-code" style={{ fontSize: 11, fontWeight: 700, color: isDone ? '#34d399' : '#7dd3fc' }}>
                    STEP 0{st.step} • {st.deadline}
                  </span>
                  {isDone ? <CheckCircle2 size={16} color="#34d399" /> : <Clock size={15} color={isActive ? '#38bdf8' : '#658379'} />}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{st.phase}</div>
                <div style={{ fontSize: 11.5, color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div>
                    <strong style={{ color: '#9bb8ae' }}>Portals:</strong> {st.portal}
                  </div>
                  <div>
                    <strong style={{ color: '#9bb8ae' }}>Forms:</strong> {st.forms}
                  </div>
                  <div style={{ color: '#fcd34d' }}>
                    <ExternalLink size={11} style={{ display: 'inline', marginRight: 4 }} />
                    {st.clause}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compliance Engine */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <span className="pill pill-amber">5. COMPLIANCE ENGINE • OCR + DIGILOCKER + OPA</span>
            <h2 style={{ margin: '6px 0 2px', fontSize: 19 }}>Pre-Submission Clause Verification</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="formula-box" style={{ padding: '7px 12px', fontSize: 12 }}>
              rk(P) = {allRankPass ? '1 ∀ k (PASS)' : '0 on flagged k'}
            </div>
            <span className={`pill ${allRankPass ? 'pill-emerald' : 'pill-rose'}`}>
              {passingCount} / {checks.length} Clauses Verified
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {checks.map((c) => {
            const pass = c.status === 'pass';
            return (
              <div
                key={c.id}
                style={{
                  padding: 14,
                  borderRadius: 12,
                  background: pass ? 'rgba(16, 185, 129, 0.07)' : 'rgba(245, 158, 11, 0.11)',
                  border: pass ? '1px solid rgba(16, 185, 129, 0.25)' : '1px solid rgba(245, 158, 11, 0.45)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, minWidth: 260 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                    {pass ? <ShieldCheck size={16} color="#34d399" /> : <AlertTriangle size={16} color="#f59e0b" />}
                    <span style={{ fontWeight: 700, fontSize: 13.5 }}>{c.rule}</span>
                    <span className="pill pill-cyan" style={{ fontSize: 10.5 }}>
                      {c.clause}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: '#cbd5e1' }}>{c.detail}</div>
                  <div className="font-mono-code" style={{ fontSize: 11, color: '#9bb8ae', marginTop: 4 }}>
                    Evidence: {c.evidence}
                  </div>
                </div>

                <div>
                  {pass ? (
                    <span className="pill pill-emerald">rk(P) = 1</span>
                  ) : (
                    <button
                      className="btn-primary"
                      style={{ fontSize: 12, padding: '8px 12px' }}
                      disabled={!canVerifyCompliance}
                      onClick={() => resolveFlag(c.id)}
                    >
                      <FileCheck2 size={14} /> Upload DigiLocker Scan & Clear
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Versioned Scheme Repo + G.O. AI Draft Approval + Audit Trail */}
      <div className="grid-2">
        <div className="glass-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <GitBranch size={17} color="#34d399" />
              <h3 style={{ margin: 0, fontSize: 17 }}>Versioned Scheme Repository</h3>
            </div>
            <span className="pill pill-emerald">100% Officer Approved</span>
          </div>

          {/* Pending New G.O. -> AI Draft -> Approve */}
          <div
            style={{
              padding: 13,
              borderRadius: 12,
              background: goApproved ? 'rgba(16, 185, 129, 0.1)' : 'rgba(168, 85, 247, 0.1)',
              border: goApproved ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid rgba(168, 85, 247, 0.4)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className={`pill ${goApproved ? 'pill-emerald' : 'pill-violet'}`}>
                <Sparkles size={11} /> {goApproved ? 'PROMOTED TO ACTIVE REPO' : 'NEW G.O. → AI DRAFT PENDING APPROVAL'}
              </span>
              <span className="font-mono-code" style={{ fontSize: 11, color: '#cbd5e1' }}>
                {PENDING_GO_DRAFT.targetRuleVersion}
              </span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{PENDING_GO_DRAFT.title}</div>
            <ul style={{ margin: '6px 0 10px', paddingLeft: 18, fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.5 }}>
              {PENDING_GO_DRAFT.extractedDiff.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            {!goApproved && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11, color: '#d8b4fe' }}>
                  {canApproveRules
                    ? `Authorized as ${activeRole.name} to approve rule update`
                    : `Switch role to DRDA Admin or Collector to approve`}
                </span>
                <button
                  className="btn-primary"
                  style={{ padding: '7px 12px', fontSize: 12, opacity: canApproveRules ? 1 : 0.5 }}
                  disabled={!canApproveRules}
                  onClick={handleApproveGoDraft}
                >
                  {canApproveRules ? 'Approve & Publish Rule Version' : <><Lock size={12} /> RBAC Locked</>}
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {repoList.map((r) => (
              <div
                key={r.id}
                style={{
                  padding: 11,
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: 12.5 }}>{r.scheme}</span>
                  <span className="font-mono-code pill pill-emerald" style={{ fontSize: 10 }}>
                    {r.version}
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: '#9bb8ae', marginTop: 4 }}>
                  <strong>{r.effective}</strong> • {r.clauses}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tamper-Proof Audit Trail */}
        <div className="glass-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <History size={17} color="#38bdf8" />
              <h3 style={{ margin: 0, fontSize: 17 }}>Tamper-Proof Audit Trail</h3>
            </div>
            <span className="pill pill-cyan">Data Stays in India</span>
          </div>
          <div style={{ fontSize: 12, color: '#9bb8ae' }}>
            Every match, clause flag, OCR check, and rule approval is cryptographically chained so institutional memory survives officer transfers.
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, maxHeight: 430, overflowY: 'auto' }}>
            {auditLog.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: 11,
                  borderRadius: 10,
                  background: 'rgba(4, 14, 12, 0.72)',
                  border: '1px solid rgba(56, 189, 248, 0.16)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#7dd3fc', marginBottom: 4 }}>
                  <span className="font-mono-code">
                    {item.id} • {item.actor}
                  </span>
                  <span className="font-mono-code">{item.ts}</span>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#f1f7f5' }}>{item.action}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#9bb8ae', marginTop: 4 }}>
                  <span>Clause: {item.clause}</span>
                  <span className="font-mono-code" style={{ color: '#6ee7b7' }}>
                    Hash {item.hash}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
