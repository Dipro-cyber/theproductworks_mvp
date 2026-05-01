import React, { useState } from "react";
import ICView from "./pages/ICView";
import ManagerView from "./pages/ManagerView";

export default function App() {
  const [view, setView] = useState("ic");

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Top nav */}
      <nav
        style={{
          background: "#fff",
          borderBottom: "1.5px solid #e2e8f0",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          gap: 0,
          height: 56,
        }}
      >
        <span style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", marginRight: 32, letterSpacing: "-0.01em" }}>
          DevPulse
        </span>
        {[
          { key: "ic", label: "Developer View" },
          { key: "manager", label: "Manager View" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setView(tab.key)}
            style={{
              background: "none",
              border: "none",
              padding: "0 16px",
              height: 56,
              fontSize: 14,
              fontWeight: view === tab.key ? 700 : 500,
              color: view === tab.key ? "#3b82f6" : "#64748b",
              borderBottom: view === tab.key ? "2.5px solid #3b82f6" : "2.5px solid transparent",
              cursor: "pointer",
              transition: "color 0.15s",
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Page content */}
      <main>
        {view === "ic" ? <ICView /> : <ManagerView />}
      </main>
    </div>
  );
}
