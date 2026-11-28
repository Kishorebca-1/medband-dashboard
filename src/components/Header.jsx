import React from "react";
import "./Header.css";
import {
  Play,
  Moon,
  Sun,
  Bluetooth,
  BatteryCharging,
  Sparkles,
  UserCheck,
} from "lucide-react";

export default function Header({
  patient,
  theme,
  isDarkMode,
  toggleTheme,
  onToggleTheme,
  onOpenFastScan,
  onTriggerFastScan,
  isScanning,
}) {
  const currentTheme = theme || (isDarkMode ? "dark" : "light");
  const handleToggle = toggleTheme || onToggleTheme || (() => {});
  const handleScan = onOpenFastScan || onTriggerFastScan || (() => {});
  return (
    <header className="lux-header">
      {/* Brand Identity */}
      <div className="header-brand-group">
        <div className="brand-crest-box">
          <span className="crest-glyph">✦</span>
        </div>
        <div>
          <div className="brand-name">
            MEDBAND <span className="brand-x1">X1</span>
            <span className="brand-pro-badge">PRO</span>
          </div>
          <div className="brand-inst">
            INSPIRIA KNOWLEDGE CAMPUS · BIOMEDICAL
          </div>
        </div>
      </div>

      {/* Center Live Telemetry Pill */}
      <div className="patient-pill-card">
        <div className="patient-avatar">
          <UserCheck size={16} />
        </div>
        <div className="patient-meta">
          <div className="patient-name-row">
            <span className="patient-name">{patient.name}</span>
            <span className="patient-blood-badge">{patient.bloodGroup}</span>
          </div>
          <div className="patient-id">
            ID: {patient.id} · Age {patient.age}
          </div>
        </div>
        <div className="ble-status-pill">
          <Bluetooth size={12} className="ble-icon" />
          <span className="pulse-dot"></span>
          <span>BLE 5.3 Active</span>
        </div>
      </div>

      {/* Right Controls & 30s Scan Hero Button */}
      <div className="header-action-group">
        {/* Battery chip */}
        <div className="battery-chip" title="Device Battery Level">
          <BatteryCharging size={15} className="batt-icon" />
          <span>{patient.battery}%</span>
        </div>

        {/* Theme switcher */}
        <button
          className="theme-toggle-btn"
          onClick={handleToggle}
          title={`Switch to ${currentTheme === "dark" ? "Light" : "Dark"} Mode`}
        >
          {currentTheme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* 30-Second Fast Scan Button */}
        <button
          className={`fast-scan-hero-btn ${isScanning ? "scanning" : ""}`}
          onClick={handleScan}
        >
          <div className="btn-glow-aura"></div>
          <div className="btn-content">
            {isScanning ? (
              <>
                <span className="scan-spin-loader"></span>
                <span>SCANNING 30S...</span>
              </>
            ) : (
              <>
                <Sparkles size={16} className="sparkle-icon" />
                <span>30S FAST SCAN</span>
                <Play size={12} fill="currentColor" className="play-arrow" />
              </>
            )}
          </div>
        </button>
      </div>
    </header>
  );
}
