import React from "react";

export default function NextSteps({ steps }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div
      style={{
        background: "#fff",
        border: "1.5px solid #e2e8f0",
        borderRadius: 12,
        padding: "24px 28px",
      }}
    >
      <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>
        Suggested next steps
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {steps.map((step, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
              background: "#f8fafc",
              borderRadius: 8,
              padding: "14px 16px",
            }}
          >
            <span
              style={{
                minWidth: 26,
                height: 26,
                borderRadius: "50%",
                background: "#3b82f6",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1e293b", marginBottom: 4 }}>
                {step.action}
              </div>
              <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.5 }}>
                {step.reason}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
