import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { metrics } from "../data/metrics";

export default function TrendChart({ developerId }) {
  const devMetrics = metrics
    .filter((m) => m.developer_id === developerId)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({
      month: m.month,
      "Cycle Time (d)": m.avg_cycle_time_days,
      "Lead Time (d)": m.avg_lead_time_days,
      "Bug Rate (%)": m.bug_rate_pct,
    }));

  if (devMetrics.length < 2) return null;

  return (
    <div
      style={{
        background: "#fff",
        border: "1.5px solid #e2e8f0",
        borderRadius: 12,
        padding: "24px 28px",
      }}
    >
      <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>
        Trend — last 2 months
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={devMetrics} margin={{ top: 4, right: 16, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} />
          <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
          <Tooltip
            contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13 }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="Cycle Time (d)" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="Lead Time (d)"  stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="Bug Rate (%)"   stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
