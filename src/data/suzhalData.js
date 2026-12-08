export const TEAM_INFO = {
  event: 'Kanniyakumari Hackathon 2026',
  project: 'SUZHAL',
  tamilName: 'சுழல்',
  subtitle: 'Government Schemes Planning & Decision Support System',
  domain: 'Administration & Governance • Software & AI',
  agency: 'DRDA, Kanniyakumari',
  teamName: 'NULL POINTER EXCEPTIONIST',
  members: [
    '1. AAKASH RAJ',
    '2. VIMANTHAN A',
    '3. VIJAYARAMANUJAM',
    '4. PONNURAJAN',
  ],
  problemStatement:
    'Officers miss development funds because no one can track every Union, State and special-fund scheme, and proposals get rejected for non-compliance.',
  coreFlow: [
    { id: 'goal', label: 'Describe goal', detail: 'Tamil / English, text or voice' },
    { id: 'schemes', label: 'Every scheme', detail: 'Union, State & special funds' },
    { id: 'pathway', label: 'Pathway', detail: 'Concept → DPR → approval → work' },
    { id: 'compliance', label: 'Compliance', detail: 'Flags cite the exact clause' },
  ],
};

export const ROLES = [
  {
    id: 'block_officer',
    name: 'Block Officer',
    badge: 'Field Intake & DPR',
    summary: 'Creates goals in Tamil/English, uploads DPR scans, runs convergence & tracks pathway.',
    permissions: ['goal_intake', 'upload_docs', 'run_convergence', 'submit_dpr'],
    restricted: ['approve_go_rules', 'final_district_sanction'],
    kpi: 'Funds in minutes • Ready pathway • Less paperwork',
  },
  {
    id: 'scrutiny',
    name: 'Scrutiny',
    badge: 'Clause & OCR Audit',
    summary: 'Validates rk(P) = 1 across checklists, inspects DigiLocker/OCR evidence & raises clause-cited flags.',
    permissions: ['verify_compliance', 'flag_clauses', 'inspect_evidence', 'audit_trail'],
    restricted: ['approve_go_rules', 'modify_weights'],
    kpi: 'Auto checklist • Clause-cited flags • Faster approvals',
  },
  {
    id: 'drda_admin',
    name: 'DRDA Admin',
    badge: 'Rule Repo & GraphRAG',
    summary: 'Manages versioned scheme repository, reviews AI-drafted G.O. rule updates & monitors block telemetry.',
    permissions: ['goal_intake', 'run_convergence', 'verify_compliance', 'approve_go_rules', 'audit_trail'],
    restricted: [],
    kpi: 'Versioned rules • GraphRAG curation • Zero double funding',
  },
  {
    id: 'collector',
    name: 'Collector',
    badge: 'Collector / PD View',
    summary: 'District-wide live dashboard, pending tracker, cross-block convergence & final statutory sign-off.',
    permissions: ['goal_intake', 'run_convergence', 'verify_compliance', 'approve_go_rules', 'final_district_sanction', 'audit_trail'],
    restricted: [],
    kpi: 'Live dashboard • Pending tracker • Convergence overview',
  },
];

export const KANYAKUMARI_BLOCKS = [
  { id: 'agastheeswaram', name: 'Agastheeswaram', lgd: '33-595-001', panchayats: 12, pending: 4, convergenceCr: 4.82, lat: 8.11, lon: 77.52, focus: 'Solar & Coastal Tourism Infrastructure' },
  { id: 'thovalai', name: 'Thovalai', lgd: '33-595-002', panchayats: 16, pending: 2, convergenceCr: 3.65, lat: 8.23, lon: 77.51, focus: 'Check Dams & Agri-Solar Microgrids' },
  { id: 'rajakkamangalam', name: 'Rajakkamangalam', lgd: '33-595-003', panchayats: 12, pending: 5, convergenceCr: 5.14, lat: 8.14, lon: 77.38, focus: 'Coastal JJM Piped Water & Sanitation' },
  { id: 'kurunthencode', name: 'Kurunthencode', lgd: '33-595-004', panchayats: 9, pending: 3, convergenceCr: 2.95, lat: 8.19, lon: 77.32, focus: 'Panchayat Bhavan Rooftop Solar' },
  { id: 'thuckalay', name: 'Thuckalay', lgd: '33-595-005', panchayats: 7, pending: 1, convergenceCr: 3.18, lat: 8.24, lon: 77.32, focus: 'School Smart Class & Solar Saturation' },
  { id: 'melpuram', name: 'Melpuram', lgd: '33-595-006', panchayats: 10, pending: 4, convergenceCr: 4.10, lat: 8.33, lon: 77.21, focus: 'Hill-Tribal Water & Culvert Works' },
  { id: 'killiyoor', name: 'Killiyoor', lgd: '33-595-007', panchayats: 8, pending: 2, convergenceCr: 2.74, lat: 8.25, lon: 77.24, focus: 'SBM-G Greywater & Fecal Sludge Units' },
  { id: 'munchirai', name: 'Munchirai', lgd: '33-595-008', panchayats: 11, pending: 3, convergenceCr: 3.88, lat: 8.28, lon: 77.17, focus: 'VB-G RAM G Rural Roads & Ponds' },
  { id: 'thiruvattar', name: 'Thiruvattar', lgd: '33-595-009', panchayats: 10, pending: 2, convergenceCr: 3.41, lat: 8.33, lon: 77.27, focus: 'AGAMT-II Integrated Hamlet Saturation' },
];

export const GOAL_SCENARIOS = [
  {
    id: 'solar_panchayat',
    title: 'Solarise all govt buildings in this Panchayat',
    tamilTitle: 'இந்த ஊராட்சியில் உள்ள அனைத்து அரசு கட்டிடங்களுக்கும் சூரிய மின்சக்தி அமைக்க வேண்டும்',
    sector: 'Energy & Clean Infrastructure',
    sdg: ['SDG 7: Affordable & Clean Energy', 'SDG 16: Strong Institutions'],
    intent: 'Install grid-tied rooftop solar PV (45 kWp aggregate) across Panchayat Bhavan, Primary School, Anganwadi & PHSC.',
    location: 'Suchindram / Agastheeswaram Block (LGD 33-595-001)',
    beneficiaries: '14 Government Institutions • ~4,200 Rural Citizens (SECC / Panchayat Asset Registry)',
    budgetLakhs: 38.5,
    expectedSavings: '₹5.4L / yr electricity bill reduction',
    missingValidation: 'Shadow-free roof structural stability certificate (auto-flagged for PHSC annex)',
    schemes: [
      { id: 'pm_surya_ghar', name: 'PM Surya Ghar', tier: 'Union (MNRE)', score: 92.0, E: 0.96, R: 0.94, F: 0.85, sharePct: 38, amountLakhs: 14.6, color: '#10b981', clause: 'MNRE Rooftop Govt Saturation §4.1(a)' },
      { id: 'fc16_untied', name: '16th FC untied', tier: 'Constitutional Grant', score: 85.0, E: 0.90, R: 0.82, F: 0.84, sharePct: 26, amountLakhs: 10.0, color: '#38bdf8', clause: '16th FC RLB Untied Basic Grant §2.3' },
      { id: 'agamt_ii', name: 'AGAMT-II', tier: 'State (TN RD&PR)', score: 78.0, E: 0.82, R: 0.78, F: 0.73, sharePct: 16, amountLakhs: 6.2, color: '#f59e0b', clause: 'TN RD&PR Policy Note 2026–27 §5.2' },
      { id: 'mlacds', name: 'MLACDS', tier: 'State Constituency', score: 70.0, E: 0.75, R: 0.68, F: 0.66, sharePct: 12, amountLakhs: 4.6, color: '#a855f7', clause: 'TN MLACDS Permissible Asset List §8(iv)' },
      { id: 'own_funds', name: 'Own funds', tier: 'Panchayat General Fund', score: 58.0, E: 0.70, R: 0.52, F: 0.51, sharePct: 8, amountLakhs: 3.1, color: '#fb7185', clause: 'TN Panchayats Act §188(2) Gap-Fill' },
    ],
    workItems: [
      { id: 'w1', name: 'Solar PV Arrays & Mounting Structures (45 kWp)', costLakhs: 16.2, defaultScheme: 'pm_surya_ghar', eligible: ['pm_surya_ghar', 'fc16_untied'] },
      { id: 'w2', name: 'Bi-directional Net Metering & Hybrid Inverters', costLakhs: 7.4, defaultScheme: 'fc16_untied', eligible: ['fc16_untied', 'pm_surya_ghar', 'mlacds'] },
      { id: 'w3', name: 'Roof Retrofitting & Civil Cable Ducts', costLakhs: 6.2, defaultScheme: 'agamt_ii', eligible: ['agamt_ii', 'own_funds'] },
      { id: 'w4', name: 'Battery Backup for Anganwadi & PHSC Cold Chain', costLakhs: 5.6, defaultScheme: 'mlacds', eligible: ['mlacds', 'fc16_untied'] },
      { id: 'w5', name: 'Earthing, Lightning Arresters & O&M AMC (Yr 1)', costLakhs: 3.1, defaultScheme: 'own_funds', eligible: ['own_funds', 'agamt_ii'] },
    ],
    pathway: [
      { step: 1, phase: 'Concept & Site Survey', portal: 'Bhuvan GIS + TNRD Asset Geo-Tag', forms: 'Form S-01 (Roof Area & kW Audit)', clause: 'MNRE Operational Guidelines §3.2', deadline: 'Day 1 – Day 4', status: 'done' },
      { step: 2, phase: 'DPR & Convergence Split', portal: 'SUZHAL Convergence Engine + e-Gram Swaraj', forms: 'Detailed Technical Estimate + No-Overlap Certificate', clause: '16th FC §4.2 & TN RD&PR §5.2', deadline: 'Day 5 – Day 10', status: 'done' },
      { step: 3, phase: 'Scrutiny & Compliance Sign-off', portal: 'DRDA Scrutiny Desk + DigiLocker', forms: 'Structural Stability + Clause Matrix rk(P)=1', clause: 'MNRE §4.1 & TN PWD Schedule of Rates 2026', deadline: 'Day 11 – Day 15', status: 'active' },
      { step: 4, phase: 'Administrative Sanction & PFMS', portal: 'TNRD Portal + PFMS SNA-SPARSH', forms: 'AS Proceedings + Work ID Mapping', clause: 'PFMS SNA Guidelines §6.1', deadline: 'Day 16 – Day 21', status: 'pending' },
      { step: 5, phase: 'Installation, Net-Meter & Audit', portal: 'TANGEDCO Net-Meter + SUZHAL Audit Log', forms: 'Completion Photo Geo-Tag + CEIG Inspection', clause: 'CEA Safety Regs §43', deadline: 'Day 22 – Day 45', status: 'pending' },
    ],
    complianceChecks: [
      { id: 'c1', rule: 'Zero Double-Funding Constraint (Σ x_ij ≤ 1)', clause: '16th FC Operational Manual §4.2(b)', evidence: 'SUZHAL Allocation Matrix Hash #9A4F', status: 'pass', detail: 'Each work package j is uniquely mapped to 1 funding stream.' },
      { id: 'c2', rule: 'Government Building Ownership & Roof Rights', clause: 'MNRE PM Surya Ghar §4.1(a)', evidence: 'TNRD Asset Register + Patta OCR', status: 'pass', detail: 'All 14 buildings verified on revenue/panchayat poramboke records.' },
      { id: 'c3', rule: 'MLACDS Non-Recurring Capital Cap (≤ ₹5L unit)', clause: 'TN MLACDS Guidelines 2026 §8(iv)', evidence: 'Estimate Abstract Line #4 (₹4.60L)', status: 'pass', detail: 'Battery backup tranche stays within MLACDS ceiling.' },
      { id: 'c4', rule: 'PHSC Annex Structural Stability Certificate', clause: 'TN PWD Building Safety Clause §12.3', evidence: 'Missing AE Signed PDF Scan', status: 'flag', detail: 'Proposal flagged prior to DRDA submission: upload AE roof stability certificate to turn rk(P)=1.' },
    ],
  },
  {
    id: 'water_sanitation',
    title: 'Village Water & Sanitation Saturation (FHTC + Greywater)',
    tamilTitle: 'கிராமத்தில் வீடுதோறும் குடிநீர் மற்றும் கழிவுநீர் சுத்திகரிப்பு வசதியை முழுமையாக்க வேண்டும்',
    sector: 'Water & Sanitation',
    sdg: ['SDG 6: Clean Water & Sanitation', 'SDG 17: Partnerships for the Goals'],
    intent: 'Achieve 100% Functional Household Tap Connections (FHTC) with greywater soak-pits & solid waste shed.',
    location: 'Rajakkamangalam Block (LGD 33-595-003)',
    beneficiaries: '680 Households • 2,640 Residents (SECC + KKI + SHG Women Collective)',
    budgetLakhs: 54.0,
    expectedSavings: '100% safe piped water & 72% vector-disease reduction',
    missingValidation: 'TWAD Board water quality potability lab report (pH / TDS / Salinity)',
    schemes: [
      { id: 'jjm', name: 'Jal Jeevan Mission (JJM)', tier: 'Union (MoJS)', score: 94.0, E: 0.97, R: 0.95, F: 0.89, sharePct: 42, amountLakhs: 22.7, color: '#38bdf8', clause: 'JJM Operational Guidelines §5.4' },
      { id: 'sbm_g', name: 'SBM-G Phase II', tier: 'Union (DDWS)', score: 88.0, E: 0.91, R: 0.90, F: 0.82, sharePct: 24, amountLakhs: 13.0, color: '#10b981', clause: 'SBM-G ODF Plus Greywater §3.1' },
      { id: 'fc16_tied', name: '16th FC Tied Grant', tier: 'Constitutional Grant', score: 81.0, E: 0.86, R: 0.80, F: 0.77, sharePct: 18, amountLakhs: 9.7, color: '#f59e0b', clause: '16th FC 60% Tied Water/Sanitation §2.1' },
      { id: 'vbg_ram_g', name: 'VB-G RAM G Act 2025', tier: 'Union Statutory (MoRD)', score: 74.0, E: 0.79, R: 0.74, F: 0.69, sharePct: 10, amountLakhs: 5.4, color: '#a855f7', clause: 'VB-G RAM G Act 2025 Schedule I §4' },
      { id: 'kki_state', name: 'KKI / State Convergence', tier: 'State (TN RD&PR)', score: 63.0, E: 0.68, R: 0.62, F: 0.59, sharePct: 6, amountLakhs: 3.2, color: '#fb7185', clause: 'TN RD&PR Policy Note 2026–27 §2.8' },
    ],
    workItems: [
      { id: 'w1', name: 'HDPE Distribution Network & 680 FHTC Meters', costLakhs: 22.7, defaultScheme: 'jjm', eligible: ['jjm', 'fc16_tied'] },
      { id: 'w2', name: 'Community Greywater DEWATS & Soak Pits', costLakhs: 13.0, defaultScheme: 'sbm_g', eligible: ['sbm_g', 'fc16_tied'] },
      { id: 'w3', name: 'OHT Overhead Tank Rehabilitation & Chlorinator', costLakhs: 9.7, defaultScheme: 'fc16_tied', eligible: ['fc16_tied', 'jjm'] },
      { id: 'w4', name: 'Trenching & Recharge Pit Earthwork (Wage Component)', costLakhs: 5.4, defaultScheme: 'vbg_ram_g', eligible: ['vbg_ram_g'] },
      { id: 'w5', name: 'SHG-led Plastic Recovery & Compost Shed', costLakhs: 3.2, defaultScheme: 'kki_state', eligible: ['kki_state', 'sbm_g'] },
    ],
    pathway: [
      { step: 1, phase: 'Gram Sabha & Village Action Plan', portal: 'e-Gram Swaraj + JJM IMIS', forms: 'Resolution #14 + Household Survey', clause: 'JJM §2.1 & 16th FC Tied Mandate', deadline: 'Day 1 – Day 5', status: 'done' },
      { step: 2, phase: 'Hydrogeological & Salinity GIS Check', portal: 'Bhuvan GIS + TWAD Portal', forms: 'Source Sustainability Certificate', clause: 'JJM Coastal Salinity Protocol §7.2', deadline: 'Day 6 – Day 11', status: 'done' },
      { step: 3, phase: 'Labour-Material Split (VB-G RAM G)', portal: 'SUZHAL Engine + MoRD Portal', forms: '60:40 Wage-Material Compliance Sheet', clause: 'VB-G RAM G Act 2025 §11(2)', deadline: 'Day 12 – Day 16', status: 'active' },
      { step: 4, phase: 'DRDA Technical & Admin Sanction', portal: 'TNRD + PFMS', forms: 'AS Order + Work Code', clause: 'TN RD&PR Policy Note §2.8', deadline: 'Day 17 – Day 24', status: 'pending' },
      { step: 5, phase: 'SHG O&M Handover & IoT Flow Audit', portal: 'JJM Sensor Dashboard', forms: '55 LPCD Test + O&M MoU', clause: 'SBM-G §6.4', deadline: 'Day 25 – Day 60', status: 'pending' },
    ],
    complianceChecks: [
      { id: 'c1', rule: '16th FC 60% Tied Grant Water/Sanitation Alignment', clause: '16th FC Report (2026–31) §2.1', evidence: 'e-Gram Swaraj Budget Head 2215', status: 'pass', detail: 'Tied portion strictly allocated to OHT & water treatment.' },
      { id: 'c2', rule: 'VB-G RAM G Act 2025 Permissible Trenching Work', clause: 'VB-G RAM G Act 2025 Schedule I §4', evidence: 'Job Card Muster Integration Verified', status: 'pass', detail: 'Replaced legacy MGNREGA clause automatically in v2026.07.' },
      { id: 'c3', rule: 'Zero Overlap between JJM & SBM-G Civil Works', clause: 'DDWS Convergence Circular 2026 §3', evidence: 'SUZHAL Matrix Σ x_ij = 1', status: 'pass', detail: 'Supply pipes vs. greywater drains cleanly separated.' },
      { id: 'c4', rule: 'TWAD Coastal TDS / Potability Test Report', clause: 'JJM Quality Assurance §5.4(c)', evidence: 'Pending Lab Certificate Upload', status: 'flag', detail: 'Upload TWAD lab PDF to satisfy coastal groundwater salinity norm.' },
    ],
  },
  {
    id: 'rural_roads_agamt',
    title: 'All-Weather Coastal Connectivity & Storm Drain Upgrade',
    tamilTitle: 'கடற்கரை கிராமங்களுக்கு அனைத்து பருவ சாலை மற்றும் மழைநீர் வடிகால் அமைத்தல்',
    sector: 'Rural Roads & Climate Resilience',
    sdg: ['SDG 16: Strong Institutions', 'SDG 17: Partnerships for the Goals'],
    intent: 'Construct 3.4 km paver-block & BT road with storm-water culvert connecting fishing hamlet to cyclone shelter.',
    location: 'Killiyoor / Munchirai Coastal Corridor (LGD 33-595-007)',
    beneficiaries: '1,120 Fisherfolk Families • 3 SHG Markets',
    budgetLakhs: 68.0,
    expectedSavings: 'Zero monsoon cut-off days • 28% lower transport spoilage',
    missingValidation: 'CRZ-III coastal buffer clearance geo-polygon check',
    schemes: [
      { id: 'mgsmt', name: 'MGSMT (TN Rural Roads)', tier: 'State (TN RD&PR)', score: 91.0, E: 0.94, R: 0.92, F: 0.86, sharePct: 40, amountLakhs: 27.2, color: '#10b981', clause: 'TN RD&PR Policy Note 2026–27 §4.1' },
      { id: 'agamt_ii', name: 'AGAMT-II', tier: 'State (TN RD&PR)', score: 84.0, E: 0.87, R: 0.85, F: 0.79, sharePct: 25, amountLakhs: 17.0, color: '#f59e0b', clause: 'AGAMT-II Hamlet Gap-Fill §3.3' },
      { id: 'nnt', name: 'Namakku Naame Thittam (NNT)', tier: 'State Community Share', score: 77.0, E: 0.80, R: 0.76, F: 0.75, sharePct: 15, amountLakhs: 10.2, color: '#38bdf8', clause: 'TN NNT 1/3rd Public Share §2.2' },
      { id: 'fc16_untied', name: '16th FC Untied', tier: 'Constitutional Grant', score: 71.0, E: 0.76, R: 0.69, F: 0.68, sharePct: 12, amountLakhs: 8.2, color: '#a855f7', clause: '16th FC Untied Local Infra §2.3' },
      { id: 'csr_dmf', name: 'CSR / Special Fund', tier: 'Special Corpus', score: 60.0, E: 0.66, R: 0.58, F: 0.56, sharePct: 8, amountLakhs: 5.4, color: '#fb7185', clause: 'Schedule VII Disaster Resilience' },
    ],
    workItems: [
      { id: 'w1', name: '3.4 km Interlocking Paver & BT Carriageway', costLakhs: 27.2, defaultScheme: 'mgsmt', eligible: ['mgsmt', 'agamt_ii'] },
      { id: 'w2', name: 'Precast RCC Storm-Water Drains & Box Culverts', costLakhs: 17.0, defaultScheme: 'agamt_ii', eligible: ['agamt_ii', 'fc16_untied'] },
      { id: 'w3', name: 'Solar High-Mast Streetlights Along Corridor', costLakhs: 10.2, defaultScheme: 'nnt', eligible: ['nnt', 'fc16_untied'] },
      { id: 'w4', name: 'Retaining Wall & Coastal Erosion Gabions', costLakhs: 8.2, defaultScheme: 'fc16_untied', eligible: ['fc16_untied', 'csr_dmf'] },
      { id: 'w5', name: 'Reflective Signages & Cyclone Evacuation Markers', costLakhs: 5.4, defaultScheme: 'csr_dmf', eligible: ['csr_dmf', 'nnt'] },
    ],
    pathway: [
      { step: 1, phase: 'GIS Alignment & CRZ Buffer Check', portal: 'Bhuvan GIS + TNRD', forms: 'Road Inventory ID + CRZ Map', clause: 'CRZ Notification & TN RD&PR §4.1', deadline: 'Day 1 – Day 6', status: 'done' },
      { step: 2, phase: 'NNT 1/3rd Community Deposit Verification', portal: 'DRDA Escrow + e-Challan', forms: 'NNT Contribution Receipt', clause: 'TN NNT Guidelines §2.2', deadline: 'Day 7 – Day 12', status: 'active' },
      { step: 3, phase: 'Convergence & Clause Check', portal: 'SUZHAL Compliance Engine', forms: 'Non-Duplication Chainage Map', clause: 'MGSMT / AGAMT-II Joint Circular', deadline: 'Day 13 – Day 18', status: 'pending' },
      { step: 4, phase: 'Tender & Work Execution', portal: 'TN Tenders + PFMS', forms: 'E-Tender & Work Order', clause: 'TN Transparency in Tenders Act', deadline: 'Day 19 – Day 55', status: 'pending' },
    ],
    complianceChecks: [
      { id: 'c1', rule: 'Chainage Non-Overlap Across MGSMT & AGAMT-II', clause: 'TN RD&PR Policy Note 2026–27 §4.1', evidence: 'GIS Chainage 0+000 to 3+400 Verified', status: 'pass', detail: 'MGSMT funds carriageway; AGAMT-II strictly covers side drains.' },
      { id: 'c2', rule: 'NNT Community Contribution Escrow (33.3%)', clause: 'TN NNT Guidelines §2.2', evidence: 'Bank Challan Verified via OCR', status: 'pass', detail: 'Fishermen cooperative deposit matched.' },
      { id: 'c3', rule: 'CRZ-III Coastal Distance Geo-Polygon Proof', clause: 'MoEFCC CRZ 2019 Clause 5.3', evidence: 'Awaiting Bhuvan Polygon Layer', status: 'flag', detail: 'Attach 200m HTL overlay from Bhuvan GIS to clear scrutiny.' },
    ],
  },
];

export const EXISTING_GAPS = [
  { name: 'myScheme', role: 'Citizen scheme discovery', gap: 'Individuals only, no convergence', suzhalFix: 'Multi-scheme institutional & Panchayat convergence engine' },
  { name: 'e-Gram Swaraj', role: 'Panchayat planning & accounts', gap: 'Works after a scheme is chosen', suzhalFix: 'AI Goal-to-Scheme discovery BEFORE locking GPDP plan' },
  { name: 'PFMS', role: 'Tracks fund flow', gap: 'No eligibility checks', suzhalFix: 'Pre-submission clause & rk(P)=1 eligibility check' },
  { name: 'Scheme MIS Portals', role: 'NREGASoft, AwaasSoft, TNRD', gap: 'Siloed, one scheme each', suzhalFix: 'Unified GraphRAG layer across Union, State & Special Funds' },
  { name: 'Circulars & G.O.s', role: 'Manual reference', gap: 'Scattered and outdated', suzhalFix: 'Versioned rule repository with AI-drafted G.O. updates' },
];

export const PROPOSED_MODULES = [
  { num: '01', title: 'Plain-Language Goal', desc: 'Tamil / English, text or voice via Sarvam + Bhashini' },
  { num: '02', title: 'Live Scheme Repository', desc: 'Versioned, clause-linked Union, State & Special Fund schemes' },
  { num: '03', title: 'Convergence Planner', desc: 'Best scheme mix with mathematical zero double-funding' },
  { num: '04', title: 'Pathway Generator', desc: 'Concept → DPR → approval → work with portal & deadline map' },
  { num: '05', title: 'Compliance Engine', desc: 'Pre-submission flags cite the exact statutory clause' },
];

export const DATA_SOURCES = [
  { id: 1, title: 'Scheme Guidelines & G.O.s', detail: 'Union & State circulars (MoRD, MNRE, TN RD&PR)' },
  { id: 2, title: 'Union Scheme Portals', detail: 'MoRD, MNRE, myScheme live API & PDF feeds' },
  { id: 3, title: 'Grants & Special Funds', detail: '16th FC, SFC, DMF, CSR corpora' },
  { id: 4, title: 'Village Data', detail: 'LGD codes, Census 2011/projected, Bhuvan GIS' },
  { id: 5, title: 'Proposal Documents', detail: 'Estimates, DPRs, structural scans & site photos' },
  { id: 6, title: 'Beneficiary Lists', detail: 'SECC, PMAY-G, KKI, SHG federation registries' },
  { id: 7, title: 'Officer Input', detail: 'Tamil / English text and voice briefs' },
];

export const PIPELINE_STAGES = [
  { stage: '1. Goal Intake & Document AI', items: ['Capture goal by text or voice', 'Upload G.O.s, estimates, DPRs', 'Vision AI reads scans', 'Store project record'] },
  { stage: '2. Need Structuring', items: ['Normalise units & LGD codes', 'Classify sector', 'Tag beneficiaries', 'Validate missing data'] },
  { stage: '3. 3-Layer Scheme Matching', items: ['Layer 1: Rule Filter (OPA)', 'Layer 2: GraphRAG Search', 'Layer 3: Best Mix Optimiser'] },
  { stage: '4. Pathway Generator', items: ['Steps: survey → DPR → sanction', 'Forms & portals per step', 'Clause linked to each step', 'Deadlines & timeline'] },
  { stage: '5. Compliance Check', items: ['Checklist from scheme rules', 'Evidence via OCR, DigiLocker', 'Limits & prohibited items', 'Flags cite the clause'] },
  { stage: '6. Audit & Rule Updates', items: ['Audit trail of decisions', 'New G.O. → AI draft → approve', 'Versioned rules', 'Feedback improves matching'] },
];

export const TECH_STACK = [
  { name: 'Next.js PWA', role: 'Offline-ready officer frontend & bilingual UI' },
  { name: 'Python FastAPI', role: 'High-speed convergence solver & API gateway' },
  { name: 'Postgres + pgvector', role: 'Versioned scheme clauses & semantic embeddings' },
  { name: 'LangGraph Agents', role: 'Stateful 6-stage goal-to-compliance orchestration' },
  { name: 'Sarvam + Bhashini', role: 'Tamil-first ASR voice intake & Indic translation' },
  { name: 'Open Policy Agent', role: 'Deterministic Rego policy rules for zero hallucination' },
];

export const MVP_TARGETS = [
  { metric: '≥ 90%', label: 'Schemes Found', sub: 'Recall across Union, State & Special Funds', progress: 94 },
  { metric: '100%', label: 'Flags Cite Clause', sub: 'Zero vague rejections — exact G.O. section', progress: 100 },
  { metric: '≤ 30s', label: 'Per Funding Plan', sub: 'From plain-language goal to converged DPR mix', progress: 92 },
  { metric: '≥ 50%', label: 'Less Scrutiny Time', sub: 'Pre-verified OCR + DigiLocker checklist', progress: 68 },
  { metric: '0', label: 'Double Funding', sub: 'Enforced mathematically by Σ x_ij ≤ 1', progress: 100 },
  { metric: '100%', label: 'Rules Approved', sub: 'Human-in-the-loop officer rule sign-off', progress: 100 },
];

export const VERSIONED_REPO = [
  {
    id: 'vbg-ram-g-2026',
    scheme: 'VB-G RAM G Act, 2025',
    tier: 'Union Statutory',
    version: 'v2026.07.01',
    status: 'Active',
    effective: '1 Jul 2026 (Replaced MGNREGA)',
    clauses: '§4 Wage-Material Ratio, §11(2) Rural Water & Infra Works',
    note: 'Statutory framework that replaced MGNREGA from 1 July 2026.',
  },
  {
    id: 'fc-16-2026',
    scheme: '16th Finance Commission Grants (2026–31)',
    tier: 'Constitutional Grant',
    version: 'v2026.04.01',
    status: 'Active',
    effective: 'FY 2026–27 to 2030–31',
    clauses: '§2.1 Tied (60% Water/Sanitation), §2.3 Untied (40%), §4.2(b) No Overlap',
    note: 'Basic (tied / untied) and performance grants for rural local bodies.',
  },
  {
    id: 'tn-rdpr-2026',
    scheme: 'TN RD&PR Policy Note 2026–27 (AGAMT-II, KKI, MLACDS, NNT, MGSMT)',
    tier: 'State Schemes',
    version: 'v2026.06.15',
    status: 'Active',
    effective: 'FY 2026–27',
    clauses: '§2.8 KKI, §3.3 AGAMT-II, §4.1 MGSMT, §5.2 Solar Convergence, §8(iv) MLACDS',
    note: 'Authoritative Tamil Nadu rural development & panchayat raj scheme rules.',
  },
  {
    id: 'pm-surya-2026',
    scheme: 'PM Surya Ghar: Muft Bijli Yojana (MNRE)',
    tier: 'Union (MNRE)',
    version: 'v2026.03.10',
    status: 'Active',
    effective: '2026 Saturation Guidelines',
    clauses: '§3.2 Roof Audit, §4.1(a) Govt Building Saturation, §7.1 DISCOM Net-Meter',
    note: 'Grounds the rooftop solar saturation use case for Panchayat buildings.',
  },
];

export const PENDING_GO_DRAFT = {
  id: 'go-ms-142-2026',
  title: 'G.O.(Ms) No. 142 RD&PR — Coastal Solar Cold-Storage Convergence Addendum',
  source: 'TN RD&PR Circular dated 02 Dec 2026 (Uploaded PDF)',
  extractedDiff: [
    'Allows 16th FC Untied + PM Surya Ghar + Fisheries CSR convergence up to ₹25L per coastal Panchayat.',
    'Mandates IP66 marine-grade inverter enclosure within 500m of Kanniyakumari coastline (§4.1.c).',
    'Exempts Panchayat-owned fish auction sheds from 10% own-fund minimum if NNT community share ≥ 15%.',
  ],
  targetRuleVersion: 'v2026.12.02-draft',
};

export const INITIAL_AUDIT_LOG = [
  { id: 'AUD-9041', ts: '2026-12-07 20:42 IST', actor: 'DRDA Admin', action: 'Rule Version Synced: VB-G RAM G Act 2025 (v2026.07.01)', clause: 'MoRD Notification §11', hash: '0x8f4e...a19c' },
  { id: 'AUD-9040', ts: '2026-12-07 19:15 IST', actor: 'Block Officer (Agastheeswaram)', action: 'Generated 5-Scheme Convergence Plan (₹38.5L, 0 overlap)', clause: '16th FC §4.2(b)', hash: '0x3b71...7d02' },
  { id: 'AUD-9039', ts: '2026-12-07 18:04 IST', actor: 'Scrutiny Desk', action: 'Flagged PHSC Annex Roof Stability Certificate before AS', clause: 'TN PWD §12.3', hash: '0xe910...44b8' },
  { id: 'AUD-9038', ts: '2026-12-07 16:30 IST', actor: 'Collector / PD', action: 'Sanctioned Rajakkamangalam JJM + SBM-G Convergence DPR', clause: 'JJM §5.4 & SBM-G §3.1', hash: '0x5c22...9f11' },
];

export const FEASIBILITY_PILLARS = [
  { title: 'Technical Feasibility', points: ['LLM + RAG goal understanding', 'Rules engine (OPA) for limits', 'Convergence optimiser'] },
  { title: 'Operational Feasibility', points: ['Tamil / English, voice intake', 'Simple officer dashboard', 'Officer approves rule updates'] },
  { title: 'Economic Viability', points: ['100% open-source stack', 'Runs on existing govt cloud', 'Fewer rejected proposals & zero lapses'] },
  { title: 'Safety & Data Security', points: ['Role-based access (4 roles)', 'Data stays in India', 'Tamper-proof audit trail'] },
  { title: 'Deployment Readiness', points: ['Pilot-ready in 2 blocks', 'Scales to all 38 TN districts', 'Works offline (PWA sync)'] },
];

export const CHALLENGES_STRATEGIES = [
  { challenge: 'Changing guidelines', strategy: 'Versioned repository', detail: 'Every circular creates an immutable versioned snapshot with officer approval.' },
  { challenge: 'Complex convergence', strategy: 'Convergence engine', detail: 'Solves max Σ F_i x_i subject to Σ x_ij ≤ 1 across Union, State & Special funds.' },
  { challenge: 'Uneven scrutiny', strategy: 'Clause-cited checks', detail: 'Deterministic rk(P)=1 validation citing exact G.O. & statutory sections.' },
];

export const IMPLEMENTATION_ROADMAP = [
  { step: 'Step 1', title: 'Core MVP', desc: 'LGD Village DB, Versioned Scheme Repo, Basic Rule Filter & Officer Dashboard' },
  { step: 'Step 2', title: 'AI Integration', desc: 'Sarvam/Bhashini Tamil Voice, Vision AI OCR, GraphRAG & LangGraph Agents' },
  { step: 'Step 3', title: 'Compliance', desc: 'OPA Rego Clause Engine, DigiLocker Evidence & Zero Double-Funding Solver' },
  { step: 'Step 4', title: 'Pilot & Scale', desc: 'Pilot in 2 Kanniyakumari Blocks → Scale across all 38 Districts of Tamil Nadu' },
];

export const TARGET_IMPACTS = [
  { audience: 'Block Officers', points: ['Funds in minutes', 'Ready pathway', 'Less paperwork'] },
  { audience: 'DRDA Scrutiny', points: ['Auto checklist', 'Clause-cited flags', 'Faster approvals'] },
  { audience: 'Panchayat Presidents', points: ['Know what to apply for', 'Fewer rejections', 'More works'] },
  { audience: 'Collector / PD', points: ['Live dashboard', 'Pending tracker', 'Convergence oversight'] },
  { audience: 'Villagers', points: ['Faster works', 'Water, roads, energy', 'Full transparency'] },
];

export const BENEFIT_PILLARS = [
  { category: 'Social Benefits', items: ['Inclusive: No village missed', 'Faster: Works start sooner', 'Transparent: Traceable decisions', 'Tamil-first: Local language', 'Equitable: Remote areas too'] },
  { category: 'Economic Benefits', items: ['Max Funds: Every scheme', 'Convergence: No duplication', 'No Lapses: Grants used on time', 'Lower Cost: Less rework', 'Higher ROI: More works per ₹'] },
  { category: 'Technical Benefits', items: ['AI Planning: Goal → schemes', 'Rules Engine: Consistent checks', 'Live Rules: Instant updates', 'GraphRAG: Smart search', 'Scalable: District to state'] },
  { category: 'Governance Benefits', items: ['Compliance: Errors caught early', 'Audit-ready: Full decision trail', 'Accountable: Who approved what', 'Feedback: Scheme gap data', 'Memory: Survives transfers'] },
];

export const UN_SDGS = [
  { num: 6, title: 'Clean Water and Sanitation', color: '#26bde2', schemeLink: 'JJM + SBM-G + 16th FC Tied' },
  { num: 7, title: 'Affordable and Clean Energy', color: '#fcc30b', schemeLink: 'PM Surya Ghar + 16th FC Untied + AGAMT-II' },
  { num: 16, title: 'Peace, Justice & Strong Institutions', color: '#00689d', schemeLink: 'Clause-cited Compliance + Tamper-Proof Audit' },
  { num: 17, title: 'Partnerships for the Goals', color: '#19486a', schemeLink: 'Union–State–Special Fund Convergence' },
];

export const RESEARCH_REFERENCES = [
  {
    description: 'VB-G RAM G Act, 2025 & MoRD notifications (2026) — Official act',
    methods: 'Statutory framework that replaced MGNREGA from 1 July 2026',
    inference: 'Schemes change often, so the repository must be versioned.',
  },
  {
    description: 'Report of the 16th Finance Commission (2026–31) — Official report',
    methods: 'Basic (tied / untied) and performance grants for rural local bodies',
    inference: 'Defines grant conditions used in convergence planning.',
  },
  {
    description: 'TN RD&PR Policy Note 2026–27 — Official document',
    methods: 'State schemes: AGAMT-II, KKI, MLACDS, NNT, MGSMT',
    inference: 'Source of Tamil Nadu scheme rules.',
  },
  {
    description: 'PM Surya Ghar: Muft Bijli Yojana guidelines (MNRE) — Official guidelines',
    methods: 'Rooftop solar saturation of government buildings',
    inference: 'Grounds the solar use case in current rules.',
  },
  {
    description: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP (Lewis et al., 2020) — Research paper',
    methods: 'Retrieval-augmented generation (RAG)',
    inference: 'Grounds AI answers in guideline text.',
  },
  {
    description: 'From Local to Global: A Graph RAG Approach (Edge et al., 2024) — Research paper',
    methods: 'Knowledge-graph retrieval (GraphRAG)',
    inference: 'Links schemes and clauses to find convergence.',
  },
];
