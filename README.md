# SUZHAL (சுழல்) — Government Schemes Planning & Decision Support System

**Kanniyakumari Hackathon 2026** • **DRDA, Kanniyakumari** • **Team: NULL POINTER EXCEPTIONIST**

## Problem Statement
Officers miss development funds because no one can track every Union, State, and special-fund scheme, and proposals get rejected for non-compliance.

SUZHAL converts plain-language goals (Tamil / English, text or voice) into converged multi-scheme funding plans with zero double-funding, execution pathways, and clause-cited compliance checks.

## Key Features
- **Interactive 3D Kanniyakumari Monument Twin (`Monument3DViewer`)**: Three.js viewport featuring a procedural Thiruvalluvar Statue + Atharapeedam fallback and built-in `.glb`/`.gltf` drag-and-drop & `IndexedDB` persistence (`GLTFLoader` + `DRACOLoader`), shader/topology modes (`Clay`, `Granite`, `Mesh`, `SDG Aura`), camera presets, and spatial scheme hotspots.
- **Role-Based Access Control (RBAC)**: Switch between `Block Officer`, `Scrutiny`, `DRDA Admin`, and `Collector` roles across all 9 Kanniyakumari Panchayat Unions (with LGD codes).
- **Goal Studio (Tamil / English & AI)**: Bilingual text + Web Speech API voice capture (Sarvam + Bhashini pipeline), DPR/G.O. scan upload (Vision AI OCR), Structured Needs extraction, and 6-stage LangGraph pipeline trace.
- **Convergence & Math Engine**:
  - Live Scheme Match Score: $S = w_1 \cdot E + w_2 \cdot R + w_3 \cdot F$
  - Zero Double-Funding Convergence Matrix: $\max \sum F_i x_i \text{ s.t. } \sum x_{ij} \le 1$
  - Deterministic Compliance Rank Check: $\text{Pass if } rk(P) = 1 \text{ for all } k$
- **Pathway Generator, Compliance Engine & Versioned Repo**: Step-by-step Concept → DPR → Approval → Work roadmap, clause-cited flags, `VB-G RAM G Act 2025` / `16th FC` / `TN RD&PR 2026–27` / `PM Surya Ghar` versioned rule repository, RBAC-gated AI G.O. draft approval, and tamper-proof audit trail.
- **Blueprint, Impact & Research**: Existing portals gap matrix, 5 feasibility pillars, MVP targets, UN SDGs (6, 7, 16, 17), and statutory/research references.

## Local Development
```bash
npm install
npm run dev
```

To auto-load a custom `.glb` 3D model on startup, place it at `public/models/thiruvalluvar.glb`, or drag and drop any `.glb` directly onto the 3D viewport in the browser.

## Team — NULL POINTER EXCEPTIONIST
1. Aakash Raj
2. Vimanthan A
3. Vijayaramanujam
4. Ponnurajan
