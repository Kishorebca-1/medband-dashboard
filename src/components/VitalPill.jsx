import React from "react";
import "./VitalPill.css";
import {
  Heart,
  Activity,
  Droplets,
  Thermometer,
  Wind,
  Check,
} from "lucide-react";

export default function VitalPill({
  id,
  vitalKey,
  metricKey,
  data,
  vital,
  isSelected,
  onSelect,
}) {
  const key = vitalKey || metricKey || "hr";
  const item = data ||
    vital || { label: "Vital", value: 0, unit: "", color: "#0EA5E9" };

  const getIcon = () => {
    switch (key) {
      case "hr":
        return <Heart size={16} className="vital-icon pulse-heart" />;
      case "bp":
        return <Activity size={16} className="vital-icon" />;
      case "spo2":
        return <Droplets size={16} className="vital-icon" />;
      case "temp":
        return <Thermometer size={16} className="vital-icon" />;
      case "resp":
        return <Wind size={16} className="vital-icon" />;
      default:
        return <Activity size={16} className="vital-icon" />;
    }
  };

  return (
    <div
      className={`vital-pill-card ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect && onSelect(key)}
      style={{ "--accent-color": item.color }}
    >
      <div className="pill-top-row">
        <div className="icon-badge-box">{getIcon()}</div>
        <div className="status-pill-badge">
          <Check size={10} />
          <span>Optimal</span>
        </div>
      </div>

      <div className="pill-metric-box">
        <span className="pill-label">{item.label}</span>
        <div className="pill-value-row">
          <span className="pill-value">{item.value}</span>
          <span className="pill-unit">{item.unit}</span>
        </div>
      </div>

      {/* Mini SVG Live Pulse Waveform */}
      <div className="pill-mini-wave">
        <svg
          viewBox="0 0 100 24"
          className="mini-wave-svg"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 12 Q 15 12 25 12 T 35 12 L 40 4 L 46 22 L 52 2 L 58 16 L 64 12 T 80 12 T 100 12"
            fill="none"
            stroke={item.color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="pill-footer">
        <span className="pill-avg">Avg: {item.avg || item.value}</span>
        <span className="pill-tap-action">
          {isSelected ? "Active View" : "Focus Graph →"}
        </span>
      </div>
    </div>
  );
}
