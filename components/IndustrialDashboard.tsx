"use client";

import { useState } from "react";
import { LINES } from "@/lib/dashboard-data";

const statusColor: Record<string, string> = {
  Running: "#34d399",
  Idle: "#f5b942",
  Fault: "#ef5350",
  Setup: "#8fb0ff",
};

const SIGNALS: Record<string, string> = {
  "PRS-04": "Force · cycle · temp",
  "PRS-05": "Force · cycle",
  "CNV-02": "Speed · jam",
  "VIS-01": "Vision · reject",
  "ROB-11": "Cycle · torque",
  "ROB-12": "Cycle · wait",
  "ASM-03": "Torque · cycle",
  "TST-01": "Test result",
  "OVN-02": "Zone temp",
  "SPR-07": "Flow · pressure",
  "CHL-01": "Tunnel temp",
  "QCS-02": "Scan result",
  "PKG-01": "Rate · jam",
  "PKG-02": "Rate · jam",
  "LBL-04": "Label verify",
  "PLT-01": "Cycle · stack",
};

export default function IndustrialDashboard() {
  const [lineId, setLineId] = useState(LINES[0].id);
  const [activeMachine, setActiveMachine] = useState<string | null>(null);

  const line = LINES.find((l) => l.id === lineId) ?? LINES[0];

  return (
    <div className="dash">
      <div className="dash-bar">
        <span className="title">
          <i /> Operational visibility · illustrative model
        </span>
        <div className="seg" role="group" aria-label="Production line">
          {LINES.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={l.id === lineId}
              onClick={() => {
                setLineId(l.id);
                setActiveMachine(null);
              }}
            >
              {l.name.split(" · ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="dash-body">
        <div className="dash-side">
          <h4>Assets on the line</h4>
          {line.machines.map((m) => (
            <button
              key={m.id}
              type="button"
              className="line-btn"
              aria-pressed={activeMachine === m.id}
              onClick={() =>
                setActiveMachine((cur) => (cur === m.id ? null : m.id))
              }
            >
              <span className={`led led--${m.state === "Fault" ? "bad" : m.state === "Idle" || m.state === "Setup" ? "warn" : "ok"}`} aria-hidden="true" />
              <span className="name">{m.label}</span>
              <span className="pct">{m.id}</span>
            </button>
          ))}
          <h4 style={{ marginTop: "auto" }}>How the layer is built</h4>
          <p
            style={{
              fontSize: 11,
              color: "#a5adbb",
              fontFamily: "var(--font-mono)",
              lineHeight: 1.7,
            }}
          >
            1 · signals from assets
            <br />
            2 · context from history
            <br />
            3 · decisions for the shift
          </p>
        </div>

        <div className="dash-main">
          <div className="kpis">
            {[
              { k: "OEE", v: "Decomposed", d: "availability · performance · quality" },
              { k: "Output", v: "Against plan", d: "by shift and product" },
              { k: "Scrap", v: "By cause", d: "traced to station" },
              { k: "Energy", v: "Per unit", d: "metered by line" },
            ].map((x) => (
              <div className="kpi" key={x.k}>
                <small>{x.k}</small>
                <strong style={{ fontSize: 19 }}>{x.v}</strong>
                <span className="delta" style={{ color: "#a5adbb" }}>
                  {x.d}
                </span>
              </div>
            ))}
          </div>

          <div className="dash-charts">
            <div className="panel">
              <div className="panel-head">
                <h5>From signal to decision</h5>
                <span>{line.name}</span>
              </div>
              <ol style={{ display: "grid", gap: 10, marginTop: 6 }}>
                {[
                  ["Signal", "Cycle, force, temperature and state captured at the asset."],
                  ["Context", "History and shift conditions turn a value into a meaning."],
                  ["Decision", "A named loss, with a cause and an owner, reaches the floor."],
                ].map(([t, d], i) => (
                  <li key={t} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span
                      style={{
                        display: "grid",
                        placeItems: "center",
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        border: "1px solid rgba(255,255,255,0.2)",
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        color: "#c9d6f2",
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <div style={{ fontSize: 12.5, color: "#fff", fontWeight: 500 }}>{t}</div>
                      <div style={{ fontSize: 11.5, color: "#9aa3b2", lineHeight: 1.5 }}>{d}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="panel">
              <div className="panel-head">
                <h5>Asset states</h5>
                <span>example</span>
              </div>
              <table className="dash-table">
                <thead>
                  <tr>
                    <th scope="col">Asset</th>
                    <th scope="col">State</th>
                    <th scope="col">Signals</th>
                  </tr>
                </thead>
                <tbody>
                  {line.machines.map((m) => (
                    <tr
                      key={m.id}
                      data-active={activeMachine === m.id}
                      onClick={() =>
                        setActiveMachine((cur) => (cur === m.id ? null : m.id))
                      }
                    >
                      <td style={{ color: "#8c95a4" }}>{m.id}</td>
                      <td>
                        <span
                          className="status-pill"
                          style={{ color: statusColor[m.state] }}
                        >
                          <span
                            className="dot"
                            style={{ background: statusColor[m.state] }}
                          />
                          {m.state}
                        </span>
                      </td>
                      <td style={{ color: "#a5adbb", fontSize: 11 }}>
                        {SIGNALS[m.id] ?? "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <h5>Event types</h5>
              <span>{line.name.split(" · ")[0]}</span>
            </div>
            <ul className="alerts">
              {[
                "Hydraulic pressure outside band — maintenance review",
                "Asset starved of components — buffer check",
                "Process parameter drift — quality hold",
                "Changeover exceeded target — setup study",
              ].map((t) => (
                <li key={t}>
                  <span
                    className="dot"
                    style={{ background: "#5d6675", marginTop: 6, flexShrink: 0 }}
                  />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="dash-note">
        Illustrative interface. No live readings are shown: this describes how a
        plant visibility layer is structured, not a measured result. Thresholds,
        asset tags and historian integration are configured per site.
      </p>
    </div>
  );
}
