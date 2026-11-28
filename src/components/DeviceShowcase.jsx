import React from 'react';
import './DeviceShowcase.css';
import { Power, Cpu, Radio, Sparkles } from 'lucide-react';

export default function DeviceShowcase({ hr, bpSys, bpDia, isScanning }) {
  return (
    <div className="showcase-card">
      <div className="showcase-header">
        <div>
          <h3 className="showcase-title">MedBand Mini Device Visualizer</h3>
          <p className="showcase-subtitle">Ultracompact wearable medical scanner</p>
        </div>
        <span className="showcase-badge">
          <Sparkles size={11} /> 1-TOUCH DIAGNOSTICS
        </span>
      </div>

      <div className="device-stage">
        {/* Device Representation */}
        <div className="device-assembly">
          {/* Silicone strap band */}
          <div className="silicone-band-top"></div>

          {/* Main Device Housing */}
          <div className={`device-housing ${isScanning ? 'scanning' : ''}`}>

            {/* Screen */}
            <div className="device-screen">
              <div className="screen-top-row">
                <div className="screen-bp-val">
                  <div className="screen-num">{bpSys}</div>
                  <div className="screen-lbl">SYSTOLIC</div>
                </div>
                <div className="screen-divider"></div>
                <div className="screen-bp-val">
                  <div className="screen-num">{bpDia}</div>
                  <div className="screen-lbl">DIASTOLIC</div>
                </div>
              </div>

              <div className="screen-bottom-row">
                <div className="screen-hr-val">
                  <span className="heart-icon">♥</span>
                  <span className="screen-num-sm">{hr}</span>
                  <span className="screen-lbl-sm">BPM</span>
                </div>
                <div className="screen-ecg-wave">
                  <svg viewBox="0 0 50 16" width="50" height="16">
                    <path
                      d="M0 8 L15 8 L18 2 L22 14 L26 4 L30 11 L33 8 L50 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="screen-resp-val">
                  <span className="screen-lbl-sm">RESP</span>
                </div>
              </div>

              {isScanning && (
                <div className="scanning-overlay">
                  <div className="scan-line"></div>
                </div>
              )}
            </div>

            {/* Bottom Controls / Pin Slot */}
            <div className="device-controls">
              <div className="device-btn power" title="Power / Scan Button">
                <Power size={11} />
              </div>
              <div className="device-btn down">
                ▼
              </div>
            </div>

            {/* Changeable pin slot on side */}
            <div className="device-pin-slot" title="Interchangeable micro-pin slot">
              <div className="pin-metal"></div>
            </div>
          </div>

          <div className="silicone-band-bottom"></div>
        </div>

        {/* Callouts matching image */}
        <div className="callout callout-silicone">
          <div className="callout-line"></div>
          <div className="callout-label">Silicone Grip</div>
        </div>

        <div className="callout callout-monitor">
          <div className="callout-line"></div>
          <div className="callout-label">Digital Monitor</div>
        </div>

        <div className="callout callout-power">
          <div className="callout-line"></div>
          <div className="callout-label">ON/OFF Button</div>
        </div>

        <div className="callout callout-pins">
          <div className="callout-line"></div>
          <div className="callout-label">Changeable Pins</div>
        </div>
      </div>

      {/* Feature Specs Footer */}
      <div className="showcase-specs">
        <div className="spec-item">
          <Cpu size={14} className="spec-icon" />
          <span><b>Multi-Sensor:</b> BP, HR, SpO₂, Temp, Resp</span>
        </div>
        <div className="spec-item">
          <Radio size={14} className="spec-icon" />
          <span><b>Fast Scan:</b> 30s Full Diagnostic Mode</span>
        </div>
      </div>
    </div>
  );
}
