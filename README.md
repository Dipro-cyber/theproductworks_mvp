# DevPulse — Developer Productivity MVP

A focused full-stack MVP that helps individual contributors and managers move from raw SDLC metrics to actionable understanding. Built as part of an intern assignment for The Product Works.

---

## What it does

Most productivity tools stop at showing numbers. DevPulse goes one step further — it interprets the metrics and tells you what's likely happening and what to do next.

**Developer View (IC)**
- Select any developer and month
- See 5 key metrics with color-coded health indicators
- Read a plain-English interpretation of what the numbers mean together
- Get 1–2 specific, data-driven next steps
- View a 2-month trend chart for cycle time, lead time, and bug rate

**Manager View**
- Team-level rollup across all 3 managers
- Avg lead time, cycle time, bug rate, and a signal badge per team
- Designed to surface which teams need attention before drilling into the IC view

---

## The 5 metrics

| Metric | Definition |
|---|---|
| Lead Time for Changes | Avg time from PR opened → successful production deployment |
| Cycle Time | Avg time from issue In Progress → Done |
| Bug Rate | Escaped production bugs ÷ issues completed in the month |
| Deployment Frequency | Count of successful prod deployments in the month |
| PR Throughput | Count of merged pull requests in the month |

---

## Tech stack

- **Frontend:** React 18 + Vite 5
- **Charts:** Recharts
- **Data:** Static JS data files (no backend needed — all sample data from the assignment workbook)
- **Styling:** Inline styles, no CSS framework

---

## Project structure

```
src/
├── data/
│   ├── developers.js      # Dim_Developers — 8 devs across 3 teams
│   ├── metrics.js         # Pre-computed IC + manager rollups from workbook
│   └── insights.js        # Interpretation logic and next-step generation
├── components/
│   ├── MetricCard.jsx     # Single metric display with health color coding
│   ├── PatternBadge.jsx   # Healthy flow / Quality watch / Needs review badge
│   ├── InterpretationPanel.jsx  # "What's happening" section
│   ├── NextSteps.jsx      # Suggested actions panel
│   └── TrendChart.jsx     # 2-month line chart via Recharts
├── pages/
│   ├── ICView.jsx         # Individual contributor view
│   └── ManagerView.jsx    # Manager summary table
└── App.jsx                # Nav + routing between views
```

---

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

> Requires Node.js 20.19+ or 22.12+. If you're on an older Node, use `npm create vite@5`.

---

## Sample data

Data covers **8 developers** across **3 teams** (Payments API, Checkout Web, Mobile Growth) for **March and April 2026**. All data is sourced directly from the assignment workbook — Jira issues, pull requests, CI/CD deployments, and bug reports.

---

## AI usage note

Used Kiro (AI dev environment) to scaffold components, generate the static data files from the workbook, and structure the interpretation logic. All metric definitions, product flow decisions, and interpretation copy were verified against the assignment workbook and written with understanding of what each number means.
