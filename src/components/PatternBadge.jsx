import React from "react";

const patternStyles = {
  "Healthy flow":   { bg: "#f0fdf4", border: "#86efac", text: "#166534", dot: "#22c55e" },
  "Quality watch":  { bg: "#fffbeb", border: "#fcd34d", text: "#92400e", dot: "#f59e0b" },
  "Needs review":   { bg: "#fef2f2", border: "#fca5a5", text: "#991b1b", dot: "#ef4444" },
};

export default function PatternBadge({ pattern }) {
  const style = patternStyles[pattern] || { bg: "#f8fafc", border: "#cbd5e1", text: "#334155", dot: "#94a3b8" };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: style.bg,
        border: `1.5px solid ${style.border}`,
        color: style.text,
        borderRadius: 999,
        padding: "4px 14px",
        fontSize: 13,
        fontWeight: 600,
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: style.dot, display: "inline-block" }} />
      {pattern}
    </span>
  );
}
