import React from "react";

const statusColor = {
  good: { bg: "#f0fdf4", border: "#86efac", text: "#166534" },
  warn: { bg: "#fffbeb", border: "#fcd34d", text: "#92400e" },
  bad:  { bg: "#fef2f2", border: "#fca5a5", text: "#991b1b" },
  neutral: { bg: "#f8fafc", border: "#cbd5e1", text: "#334155" },
};

function getStatus(key, value) {
  if (key === "bug_rate_pct") {
    if (value === 0) return "good";
    if (value <= 25) return "warn";
    return "bad";
  }
  if (key === "avg_cycle_time_days") {
    if (value <= 4) return "good";
    if (value <= 6) return "warn";
    return "bad";
  }
  if (key === "avg_lead_time_days") {
    if (value <= 3) return "good";
    if (value <= 5) return "warn";
    return "bad";
  }
  if (key === "avg_review_wait_hours") {
    if (value <= 12) return "good";
    if (value <= 20) return "warn";
    return "bad";
  }
  return "neutral";
}

export default function MetricCard({ label, value, unit, metricKey, description }) {
  const status = getStatus(metricKey, value);
  const colors = statusColor[status];

  return (
    <div
      style={{
        background: colors.bg,
        border: `1.5px solid ${colors.border}`,
        borderRadius: 12,
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        minWidth: 150,
        flex: 1,
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>
        {label}
      </span>
      <span style={{ fontSize: 32, fontWeight: 700, color: colors.text, lineHeight: 1.1 }}>
        {value}
        <span style={{ fontSize: 14, fontWeight: 500, marginLeft: 4 }}>{unit}</span>
      </span>
      {description && (
        <span style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{description}</span>
      )}
    </div>
  );
}
