import React from 'react';
import './Sidebar.css';
import {
  Activity, LayoutDashboard, FileText, Cpu, Droplet, HeartPulse
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'live',      label: 'Live Monitor', icon: Activity },
    { id: 'reports',   label: 'Reports', icon: FileText },
  ];

  const diagItems = [
    { id: 'ai',        label: 'AI Analysis', icon: Cpu },
    { id: 'blood',     label: 'Blood Group', icon: Droplet },
    { id: 'vitals',    label: 'Full Vitals', icon: HeartPulse },
  ];

  return (
    <aside className="sidebar">
      {/* Brand from Poster */}
      <div className="sidebar-brand">
        <div className="brand-logo-wrap">
          <div className="brand-logo">
            <span className="brand-crest">✦</span>
          </div>
          <div>
            <div className="brand-title">MedBand <span>X1</span></div>
            <div className="brand-tagline">"Health in a single touch"</div>
          </div>
        </div>
        <div className="brand-sub">INSPIRIA KNOWLEDGE CAMPUS</div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="nav-group-title">Overview</div>
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} className="nav-icon" />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="nav-group-title" style={{ marginTop: '20px' }}>Diagnostics</div>
        {diagItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} className="nav-icon" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Device Status Card */}
      <div className="sidebar-device">
        <div className="device-header">
          <div className="device-tag">CONNECTED DEVICE</div>
          <div className="status-indicator">
            <span className="pulse-dot"></span>
            <span>BLE Active</span>
          </div>
        </div>

        <div className="device-info-row">
          <span className="device-info-label">Battery</span>
          <div className="battery-display">
            <div className="battery-bar"><div className="battery-level" style={{ width: '78%' }}></div></div>
            <span className="battery-pct">78%</span>
          </div>
        </div>

        <div className="device-info-row">
          <span className="device-info-label">Model</span>
          <span className="device-info-val">MedBand Mini X1</span>
        </div>

        <div className="device-info-row">
          <span className="device-info-label">Firmware</span>
          <span className="device-info-val">v2.4.1 (Latest)</span>
        </div>

        <div className="device-info-row">
          <span className="device-info-label">Pins</span>
          <span className="device-info-val" style={{ color: 'var(--blue)' }}>2 Active</span>
        </div>
      </div>
    </aside>
  );
}
