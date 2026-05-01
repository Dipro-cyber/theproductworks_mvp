import React, { useState } from "react";
import { developers } from "../data/developers";
import { metrics } from "../data/metrics";
import { getInterpretation, getNextSteps } from "../data/insights";
import MetricCard from "../components/MetricCard";
import PatternBadge from "../components/PatternBadge";
import InterpretationPanel from "../components/InterpretationPanel";
import NextSteps from "../components/NextSteps";
import TrendChart from "../components/TrendChart";

const MONTHS = ["2026-03", "2026-04"];
const MONTH_LABELS = { "2026-03": "March 2026", "2026-04": "April 2026" };

export default function ICView() {
  const [selectedDev, setSelectedDev] = useState("DEV-002");
  const [selectedMonth, setSelectedMonth] = useState("2026-04");

  const dev = developers.find((d) => d.developer_id === selectedDev);
  const metric = metrics.find(
    (m) => m.developer_id === selectedDev && m.month === selectedMonth
  );

  const interpretation = metric ? getInterpretation(metric) : null;
  const nextSteps = metric ? getNextSteps(metric) : null;

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
          Developer Productivity
        </h1>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#64748b" }}>
          Select a developer and month to see their metrics, interpretation, and next steps.
        </p>
      </div>

      {/* Selectors */}
      <div style={{ display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Developer
          </label>
          <select
            value={selectedDev}
            onChange={(e) => setSelectedDev(e.target.value)}
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              border: "1.5px solid #e2e8f0",
              fontSize: 14,
              color: "#1e293b",
              background: "#fff",
              cursor: "pointer",
              minWidth: 200,
            }}
          >
            {developers.map((d) => (
              <option key={d.developer_id} value={d.developer_id}>
                {d.developer_name} — {d.team_name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Month
          </label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              border: "1.5px solid #e2e8f0",
              fontSize: 14,
              color: "#1e293b",
              background: "#fff",
              cursor: "pointer",
              minWidth: 160,
            }}
          >
            {MONTHS.map((m) => (
              <option key={m} value={m}>{MONTH_LABELS[m]}</option>
            ))}
          </select>
        </div>
      </div>

      {dev && metric ? (
        <>
          {/* Developer profile strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              background: "#fff",
              border: "1.5px solid #e2e8f0",
              borderRadius: 12,
              padding: "16px 24px",
              marginBottom: 24,
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#3b82f6",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {dev.developer_name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{dev.developer_name}</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>
                {dev.level} · {dev.team_name} · {dev.service_type} · Reports to {dev.manager_name}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, color: "#64748b" }}>{MONTH_LABELS[selectedMonth]}</span>
              <PatternBadge pattern={metric.pattern_hint} />
            </div>
          </div>

          {/* Metric cards */}
          <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
            <MetricCard
              label="Lead Time"
              value={metric.avg_lead_time_days}
              unit="days"
              metricKey="avg_lead_time_days"
              description="PR open → production"
            />
            <MetricCard
              label="Cycle Time"
              value={metric.avg_cycle_time_days}
              unit="days"
              metricKey="avg_cycle_time_days"
              description="In Progress → Done"
            />
            <MetricCard
              label="Bug Rate"
              value={`${metric.bug_rate_pct}%`}
              unit=""
              metricKey="bug_rate_pct"
              description="Escaped to production"
            />
            <MetricCard
              label="Deployments"
              value={metric.prod_deployments}
              unit=""
              metricKey="prod_deployments"
              description="Successful this month"
            />
            <MetricCard
              label="PR Throughput"
              value={metric.merged_prs}
              unit="PRs"
              metricKey="merged_prs"
              description="Merged this month"
            />
          </div>

          {/* Review wait callout */}
          <div
            style={{
              background: "#f8fafc",
              border: "1.5px solid #e2e8f0",
              borderRadius: 10,
              padding: "12px 20px",
              marginBottom: 24,
              fontSize: 13,
              color: "#475569",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontWeight: 600, color: "#334155" }}>Avg review wait:</span>
            <span>{metric.avg_review_wait_hours.toFixed(1)}h</span>
            <span style={{ color: "#94a3b8", margin: "0 4px" }}>·</span>
            <span style={{ fontWeight: 600, color: "#334155" }}>Issues completed:</span>
            <span>{metric.issues_done}</span>
            <span style={{ color: "#94a3b8", margin: "0 4px" }}>·</span>
            <span style={{ fontWeight: 600, color: "#334155" }}>Escaped bugs:</span>
            <span>{metric.escaped_bugs}</span>
          </div>

          {/* Interpretation */}
          <div style={{ marginBottom: 16 }}>
            <InterpretationPanel interpretation={interpretation} />
          </div>

          {/* Next steps */}
          <div style={{ marginBottom: 24 }}>
            <NextSteps steps={nextSteps} />
          </div>

          {/* Trend chart */}
          <TrendChart developerId={selectedDev} />
        </>
      ) : (
        <div style={{ color: "#64748b", fontSize: 14 }}>No data found for this selection.</div>
      )}
    </div>
  );
}
