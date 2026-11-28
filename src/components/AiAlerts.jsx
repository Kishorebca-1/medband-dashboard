import React from 'react';
import './AiAlerts.css';
import { Info, AlertTriangle, AlertCircle } from 'lucide-react';

export default function AiAlerts({ alerts }) {
  const getIcon = level => {
    switch (level) {
      case 'warning': return <AlertTriangle size={15} />;
      case 'critical': return <AlertCircle size={15} />;
      default: return <Info size={15} />;
    }
  };

  return (
    <div className="alerts-card">
      <div className="alerts-header">
        <div>
          <h3 className="alerts-title">AI Real-time Alerts</h3>
          <p className="alerts-subtitle">Live anomaly & trend detection</p>
        </div>
        <span className="alerts-badge">3 ACTIVE</span>
      </div>

      <div className="alerts-list">
        {alerts.map(a => (
          <div key={a.id} className={`alert-item ${a.level}`}>
            <div className={`alert-icon-wrap ${a.level}`}>
              {getIcon(a.level)}
            </div>
            <div className="alert-body">
              <div className="alert-top">
                <span className="alert-heading">{a.title}</span>
                <span className="alert-time">{a.time}</span>
              </div>
              <p className="alert-desc">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
