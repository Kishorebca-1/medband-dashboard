import React from 'react';
import './StatTile.css';
import { Heart, Activity, Droplets, Thermometer, Wind } from 'lucide-react';

const icons = {
  hr:   Heart,
  bp:   Activity,
  spo2: Droplets,
  temp: Thermometer,
  resp: Wind,
};

export default function StatTile({ id, label, value, unit, status, sub, sparkData, color }) {
  const Icon = icons[id] || Activity;

  // Render SVG Sparkline
  const renderSparkline = () => {
    if (!sparkData || sparkData.length < 2) return null;
    const min = Math.min(...sparkData);
    const max = Math.max(...sparkData);
    const range = max - min || 1;
    const w = 140, h = 32, p = 3;

    const pts = sparkData.map((v, i) => {
      const x = p + (i / (sparkData.length - 1)) * (w - p * 2);
      const y = h - p - ((v - min) / range) * (h - p * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    const linePath = 'M' + pts.join(' L');
    const areaPath = `${linePath} L${w - p},${h} L${p},${h} Z`;
    const last = pts[pts.length - 1].split(',');

    return (
      <svg className="tile-sparkline" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <path d={areaPath} fill={color} opacity="0.10" />
        <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={last[0]} cy={last[1]} r="3" fill={color} />
      </svg>
    );
  };

  return (
    <div className={`stat-tile ${status}`}>
      <div className="tile-top">
        <div className="tile-label">
          <div className="tile-icon-wrap" style={{ background: `${color}18`, color }}>
            <Icon size={16} />
          </div>
          <span>{label}</span>
        </div>
        <span className={`status-pill ${status}`}>{status}</span>
      </div>

      <div className="tile-main">
        <div className="tile-val">
          {value}
          {unit && <span className="tile-unit">{unit}</span>}
        </div>
        <div className="tile-sub">{sub}</div>
      </div>

      {renderSparkline()}
    </div>
  );
}
