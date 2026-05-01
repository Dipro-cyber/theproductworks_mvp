import React, { useState } from "react";
import { managerMetrics } from "../data/metrics";

const MONTHS = ["2026-03", "2026-04"];
const MONTH_LABELS = { "2026-03": "March 2026", "2026-04": "April 2026" };

const signalStyles = {
  "Healthy flow":       { bg: "#f0fdf4", border: "#86efac", text: "#166534", dot: "#22c55e" },
  "Watch bottlenecks":  { bg: "#fffbeb", border: "#fcd34d", text: "#92400e", dot: "#f59e0b" },
};

function SignalBadge({ signal }) {
  const s = signalStyles[signal] || { bg: "#f8fafc", border: "#cbd5e1", text: "#334155", dot: "#94a3b8" };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: s.bg,
        border: `1.5px solid ${s.border}`,
        color: s.text,
        borderRadius: 999,
        padding: "3px 12px",
        fontSize: 12,
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
      {signal}
    </span>
  );
}

export default function ManagerView() {
  const [selectedMonth, setSelectedMonth] = useState("2026-04");

  const rows = managerMetrics.filter((m) => m.month === selectedMonth);

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 24px" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
          Manager Summary
        </h1>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#64748b" }}>
          Team-level rollup. Use this to spot which teams need attention, then drill into the IC view.
        </p>
      </div>

      {/* Month selector */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 32, maxWidth: 200 }}>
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
          }}
        >
          {MONTHS.map((m) => (
            <option key={m} value={m}>{MONTH_LABELS[m]}</option>
          ))}
        </select>
      </div>

      {/* Summary table */}
      <div
        style={{
          background: "#fff",
          border: "1.5px solid #e2e8f0",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["Manager", "Team Size", "Avg Lead Time", "Avg Cycle Time", "Avg Bug Rate", "Signal"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "12px 20px",
                    textAlign: "left",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#64748b",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    borderBottom: "1.5px solid #e2e8f0",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.manager_id}
                style={{
                  borderBottom: i < rows.length - 1 ? "1px solid #f1f5f9" : "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ padding: "16px 20px" }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{row.manager_name}</div>
                </td>
                <td style={{ padding: "16px 20px", fontSize: 14, color: "#334155" }}>{row.team_size}</td>
                <td style={{ padding: "16px 20px", fontSize: 14, color: "#334155" }}>{row.avg_lead_time_days}d</td>
                <td style={{ padding: "16px 20px", fontSize: 14, color: "#334155" }}>{row.avg_cycle_time_days}d</td>
                <td style={{ padding: "16px 20px", fontSize: 14, color: "#334155" }}>{row.avg_bug_rate_pct}%</td>
                <td style={{ padding: "16px 20px" }}>
                  <SignalBadge signal={row.signal} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Note */}
      <p style={{ marginTop: 20, fontSize: 12, color: "#94a3b8" }}>
        Metrics are averages across all developers in the team for the selected month.
        Bug rate = escaped production bugs ÷ issues completed.
      </p>
    </div>
  );
}
