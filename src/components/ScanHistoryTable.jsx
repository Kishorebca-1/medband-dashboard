import React from 'react';
import './ScanHistoryTable.css';
import { CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

export default function ScanHistoryTable({ scans }) {
  return (
    <div className="table-card">
      <div className="table-header">
        <div>
          <h3 className="table-title">Recent Diagnostics & Fast Scan Log</h3>
          <p className="table-subtitle">30-second rapid diagnostic scans saved automatically</p>
        </div>
        <span className="table-badge">OFFLINE DATA STORAGE SYNCED</span>
      </div>

      <div className="table-responsive">
        <table className="diag-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Scan Type</th>
              <th>Heart Rate</th>
              <th>Blood Pressure</th>
              <th>SpO₂</th>
              <th>Temp</th>
              <th>Resp Rate</th>
              <th>Duration</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {scans.map(s => (
              <tr key={s.id}>
                <td className="cell-time">
                  <Clock size={12} className="time-icon" />
                  {s.time}
                </td>
                <td className="cell-type">
                  <span className="type-badge">{s.type}</span>
                </td>
                <td className="cell-vital">{s.hr !== '—' ? `${s.hr} bpm` : '—'}</td>
                <td className="cell-vital">{s.bp}</td>
                <td className="cell-vital">{s.spo2}</td>
                <td className="cell-vital">{s.temp}</td>
                <td className="cell-vital">{s.resp !== '—' ? `${s.resp} br/m` : '—'}</td>
                <td className="cell-duration">{s.duration}</td>
                <td>
                  {s.result === 'normal' ? (
                    <span className="res-pill normal">
                      <CheckCircle2 size={11} /> Normal
                    </span>
                  ) : (
                    <span className="res-pill warning">
                      <AlertTriangle size={11} /> Elevated
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
