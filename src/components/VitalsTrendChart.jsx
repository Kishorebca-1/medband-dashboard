import React from 'react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RTTooltip
} from 'recharts';
import './VitalsTrendChart.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="vt-tooltip">
        <div className="vt-tooltip-time">{label}</div>
        {payload.map((entry, index) => (
          <div key={index} className="vt-tooltip-row">
            <span className="vt-tooltip-name">
              <span className="vt-tooltip-swatch" style={{ background: entry.color }}></span>
              {entry.name === 'hr' ? 'Heart Rate' : entry.name === 'bpSys' ? 'Systolic' : 'Diastolic'}
            </span>
            <span className="vt-tooltip-val">
              {entry.value} <span className="vt-tooltip-unit">{entry.name === 'hr' ? 'bpm' : 'mmHg'}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function VitalsTrendChart({ data }) {
  // Brand colors
  const cHR = "var(--series-1)";
  const cSys = "var(--series-2)";
  const cDia = "var(--series-3)";

  return (
    <div className="vt-container">
      <div className="vt-header">
        <div>
          <h3 className="vt-title">Heart Rate & Blood Pressure Trend</h3>
          <p className="vt-subtitle">Continuous bio-sensor monitoring over selected period</p>
        </div>
        <div className="vt-legend">
          <div className="vt-legend-item"><span className="vt-swatch" style={{ background: cHR }}></span> Heart Rate</div>
          <div className="vt-legend-item"><span className="vt-swatch" style={{ background: cSys }}></span> Systolic BP</div>
          <div className="vt-legend-item"><span className="vt-swatch" style={{ background: cDia }}></span> Diastolic BP</div>
        </div>
      </div>

      <div className="vt-chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="fillHR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={cHR} stopOpacity={0.2} />
                <stop offset="95%" stopColor={cHR} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="none" vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="time"
              tickCount={6}
              minTickGap={30}
              tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis
              domain={['dataMin - 10', 'auto']}
              tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
              axisLine={false}
              tickLine={false}
            />
            <RTTooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--text-muted)', strokeWidth: 1, strokeDasharray: '4 4' }} />

            <Area type="monotone" dataKey="hr" stroke={cHR} fillOpacity={1} fill="url(#fillHR)" strokeWidth={2} name="hr" activeDot={{ r: 5, fill: cHR, stroke: 'var(--bg-card)', strokeWidth: 2 }} />
            <Area type="monotone" dataKey="bpSys" stroke={cSys} fill="none" strokeWidth={2} name="bpSys" activeDot={{ r: 5, fill: cSys, stroke: 'var(--bg-card)', strokeWidth: 2 }} />
            <Area type="monotone" dataKey="bpDia" stroke={cDia} fill="none" strokeWidth={2} name="bpDia" activeDot={{ r: 5, fill: cDia, stroke: 'var(--bg-card)', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
