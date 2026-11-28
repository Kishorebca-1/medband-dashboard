import React, { useState } from "react";
import "./InteractiveChart.css";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Activity, Clock } from "lucide-react";

export default function InteractiveChart({
  data,
  selectedMetric,
  activeMetric,
  onSelectMetric,
  onMetricChange,
}) {
  const [timeRange, setTimeRange] = useState("24H");
  const metric = activeMetric || selectedMetric || "hr";
  const handleSelect = onMetricChange || onSelectMetric || (() => {});

  const metricConfigs = {
    hr: {
      key: "hr",
      name: "Heart Rate",
      unit: "bpm",
      color: "#0EA5E9",
      domain: [50, 110],
      formatter: (val) => `${val} bpm`,
    },
    bp: {
      key: "bpSys",
      name: "Systolic Blood Pressure",
      unit: "mmHg",
      color: "#F43F5E",
      domain: [90, 150],
      formatter: (val) => `${val} mmHg`,
    },
    spo2: {
      key: "spo2",
      name: "Blood Oxygen (SpO₂)",
      unit: "%",
      color: "#06B6D4",
      domain: [90, 100],
      formatter: (val) => `${val}%`,
    },
    temp: {
      key: "temp",
      name: "Body Temperature",
      unit: "°C",
      color: "#F59E0B",
      domain: [35.5, 38.0],
      formatter: (val) => `${val}°C`,
    },
    resp: {
      key: "resp",
      name: "Respiration Rate",
      unit: "br/min",
      color: "#10B981",
      domain: [8, 26],
      formatter: (val) => `${val} br/min`,
    },
  };

  const currentConfig = metricConfigs[metric] || metricConfigs.hr;

  // Custom sleek tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) return null;
    const item = payload[0];
    return (
      <div className="lux-chart-tooltip">
        <div className="tooltip-time-row">
          <Clock size={11} />
          <span>{label}</span>
        </div>
        <div className="tooltip-val-row">
          <span
            className="tooltip-color-dot"
            style={{ background: currentConfig.color }}
          ></span>
          <span className="tooltip-metric-name">{currentConfig.name}:</span>
          <span className="tooltip-metric-val">
            {currentConfig.formatter(item.value)}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="interactive-chart-card">
      <div className="chart-header-row">
        <div className="chart-title-box">
          <div
            className="chart-title-icon"
            style={{ color: currentConfig.color }}
          >
            <Activity size={16} />
          </div>
          <div>
            <h3 className="chart-title">
              {currentConfig.name} Telemetry Stream
            </h3>
            <p className="chart-subtitle">
              Continuous bio-impedance &amp; optical sensor data
            </p>
          </div>
        </div>

        {/* Metric pill toggles */}
        <div className="chart-actions-group">
          <div className="metric-chip-group">
            {Object.entries(metricConfigs).map(([mKey, cfg]) => (
              <button
                key={mKey}
                className={`metric-chip-btn ${metric === mKey ? "active" : ""}`}
                onClick={() => handleSelect(mKey)}
                style={{ "--btn-color": cfg.color }}
              >
                {cfg.name.split(" ")[0]}
              </button>
            ))}
          </div>

          {/* Time range pills */}
          <div className="time-pills-box">
            {["1H", "6H", "24H", "7D"].map((r) => (
              <button
                key={r}
                className={`time-pill ${timeRange === r ? "active" : ""}`}
                onClick={() => setTimeRange(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Canvas Area */}
      <div className="chart-viewport">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart
            data={data}
            margin={{ top: 12, right: 10, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id={`grad-${metric}`} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={currentConfig.color}
                  stopOpacity={0.4}
                />
                <stop
                  offset="95%"
                  stopColor={currentConfig.color}
                  stopOpacity={0.0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border)"
              vertical={false}
              opacity={0.6}
            />

            <XAxis
              dataKey="time"
              tick={{ fill: "var(--text-muted)", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
              minTickGap={25}
            />

            <YAxis
              domain={currentConfig.domain}
              tick={{ fill: "var(--text-muted)", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={40}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey={currentConfig.key}
              stroke={currentConfig.color}
              strokeWidth={2.5}
              fill={`url(#grad-${metric})`}
              dot={false}
              activeDot={{
                r: 6,
                fill: currentConfig.color,
                stroke: "#FFFFFF",
                strokeWidth: 2,
                filter: `drop-shadow(0 0 6px ${currentConfig.color})`,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-legend-footer">
        <div className="legend-status-tag">
          <span
            className="status-orb"
            style={{ background: currentConfig.color }}
          ></span>
          <span>Baseline Stability: 99.2%</span>
        </div>
        <div className="chart-stats-summary">
          <span>
            Range: {currentConfig.domain[0]} – {currentConfig.domain[1]}{" "}
            {currentConfig.unit}
          </span>
          <span className="stats-divider">·</span>
          <span>Sampling: Continuous 30s Buffer</span>
        </div>
      </div>
    </div>
  );
}
