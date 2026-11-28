import React from "react";
import "./AiDiagnosticView.css";
import {
  Brain,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Zap,
} from "lucide-react";

export default function AiDiagnosticView({ alerts, scanLogs }) {
  return (
    <div className="ai-diag-container">
      {/* AI Intelligence Stream */}
      <div className="ai-stream-card">
        <div className="card-top-head">
          <div className="head-title-group">
            <div className="brain-icon-box">
              <Brain size={16} />
            </div>
            <div>
              <h3 className="section-title">MedBand Neural Anomaly Stream</h3>
              <p className="section-sub">
                Autonomous continuous pattern recognition
              </p>
            </div>
          </div>
          <span className="live-ai-chip">
            <span className="ai-dot"></span> Active Inference
          </span>
        </div>

        <div className="alerts-stack">
          {alerts.map((a) => (
            <div key={a.id} className={`alert-bubble ${a.level}`}>
              <div className="alert-bubble-left">
                {a.level === "optimal" && (
                  <CheckCircle2 size={15} className="alert-ico opt" />
                )}
                {a.level === "info" && (
                  <Zap size={15} className="alert-ico inf" />
                )}
                {a.level === "notice" && (
                  <AlertCircle size={15} className="alert-ico not" />
                )}
                <div className="alert-copy">
                  <div className="alert-title">{a.title}</div>
                  <div className="alert-desc">{a.desc}</div>
                </div>
              </div>
              <span className="alert-time">{a.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 30s Rapid Scan Log */}
      <div className="scan-log-card">
        <div className="card-top-head">
          <div className="head-title-group">
            <div className="brain-icon-box history-box">
              <FileCheck size={16} />
            </div>
            <div>
              <h3 className="section-title">30s Rapid Scan History</h3>
              <p className="section-sub">
                Stored locally in offline EEPROM · Synced with BLE
              </p>
            </div>
          </div>
          <span className="sync-badge">
            <Clock size={11} /> BLE SYNCED
          </span>
        </div>

        <div className="log-table-wrap">
          <table className="lux-log-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Scan Mode</th>
                <th>Heart Rate</th>
                <th>BP (mmHg)</th>
                <th>SpO₂</th>
                <th>Temp</th>
                <th>Duration</th>
                <th>Assessment</th>
              </tr>
            </thead>
            <tbody>
              {scanLogs.map((s) => (
                <tr key={s.id}>
                  <td className="time-td">
                    <span className="date-tag">{s.date}</span>
                    <span className="time-val">{s.time}</span>
                  </td>
                  <td>
                    <span className="scan-type-pill">{s.type}</span>
                  </td>
                  <td className="metric-td">
                    {s.hr !== "—" ? `${s.hr} bpm` : "—"}
                  </td>
                  <td className="metric-td">{s.bp}</td>
                  <td className="metric-td">{s.spo2}</td>
                  <td className="metric-td">{s.temp}</td>
                  <td className="duration-td">{s.duration}</td>
                  <td>
                    <span className="status-badge-pill optimal">
                      <CheckCircle2 size={11} /> {s.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
