import React, { useState } from "react";
import "./HealthScoreRing.css";
import { ShieldCheck, Sparkles, ChevronRight } from "lucide-react";

export default function HealthScoreRing({ scores, onOpenAiTab }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const size = 150;
  const strokeWidth = 6;
  const center = size / 2;
  const baseRadius = center - strokeWidth - 2;

  // Composite AI Health score
  const avgScore = Math.round(
    scores.reduce((sum, item) => sum + item.score, 0) / scores.length,
  );

  return (
    <div className="hs-lux-card">
      <div className="hs-lux-header">
        <div className="hs-title-group">
          <div className="hs-sparkle-dot">
            <Sparkles size={13} />
          </div>
          <div>
            <h3 className="hs-lux-title">AI Health Index</h3>
            <p className="hs-lux-subtitle">Multi-sensor bio-synthesis</p>
          </div>
        </div>
        <button
          className="hs-explore-btn"
          onClick={onOpenAiTab}
          title="View AI Insights"
        >
          <span>Analysis</span>
          <ChevronRight size={13} />
        </button>
      </div>

      <div className="hs-lux-body">
        {/* Concentric Circular Radial SVG Rings */}
        <div className="hs-ring-container">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            {scores.map((s, idx) => {
              const r = baseRadius - idx * (strokeWidth + 3.5);
              const circumference = 2 * Math.PI * r;
              const offset = circumference - (s.score / 100) * circumference;
              const isHovered = hoveredIndex === idx;

              return (
                <g
                  key={s.name}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Track */}
                  <circle
                    cx={center}
                    cy={center}
                    r={r}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth={strokeWidth}
                    opacity="0.5"
                  />
                  {/* Active Arc */}
                  <circle
                    cx={center}
                    cy={center}
                    r={r}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={isHovered ? strokeWidth + 2 : strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${center} ${center})`}
                    style={{
                      transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                      filter: isHovered
                        ? `drop-shadow(0 0 6px ${s.color})`
                        : "none",
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Center score readout */}
          <div className="hs-center-telemetry">
            <span className="hs-big-num">{avgScore}</span>
            <span className="hs-unit">/100</span>
            <div className="hs-status-badge">
              <ShieldCheck size={10} />
              <span>OPTIMAL</span>
            </div>
          </div>
        </div>

        {/* Breakdown bars */}
        <div className="hs-breakdown-list">
          {scores.map((s, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <div
                key={s.name}
                className={`hs-item-row ${isHovered ? "hovered" : ""}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="hs-item-left">
                  <span
                    className="hs-color-dot"
                    style={{ background: s.color }}
                  ></span>
                  <span className="hs-item-name">{s.name}</span>
                </div>
                <div className="hs-item-right">
                  <div className="hs-mini-bar-track">
                    <div
                      className="hs-mini-bar-fill"
                      style={{ width: `${s.score}%`, background: s.color }}
                    ></div>
                  </div>
                  <span className="hs-item-score">{s.score}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
