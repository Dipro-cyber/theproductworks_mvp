import React from "react";

export default function InterpretationPanel({ interpretation }) {
  if (!interpretation) return null;
  const { summary, details } = interpretation;

  return (
    <div
      style={{
        background: "#f8fafc",
        border: "1.5px solid #e2e8f0",
        borderRadius: 12,
        padding: "24px 28px",
      }}
    >
      <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>
        What's happening
      </h3>
      <p style={{ margin: "0 0 16px", fontSize: 14, color: "#334155", lineHeight: 1.6 }}>
        {summary}
      </p>
      {details.length > 0 && (
        <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
          {details.map((d, i) => (
            <li key={i} style={{ fontSize: 13, color: "#475569", lineHeight: 1.6 }}>
              {d}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
