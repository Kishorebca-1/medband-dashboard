import React, { useState, useEffect } from "react";
import "./FastScanModal.css";
import {
  X,
  Zap,
  CheckCircle2,
  Heart,
  Activity,
  Droplet,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export default function FastScanModal({
  isOpen,
  onClose,
  activeCartridge,
  onCompleteScan,
}) {
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [liveMetrics, setLiveMetrics] = useState({
    hr: 72,
    spo2: 98,
    bp: "118/76",
    temp: 36.6,
    resp: 16,
    bloodGroup: "O+ (Confirmed)",
  });
  const [isCompleted, setIsCompleted] = useState(false);

  const stages = [
    {
      name: "Optical PPG Pulse & Oxygen Calibration",
      range: [30, 23],
      icon: Heart,
      color: "#0EA5E9",
    },
    {
      name: "Micro-Pin Reagent Electrochemical Assay",
      range: [22, 14],
      icon: Droplet,
      color: "#F43F5E",
    },
    {
      name: "Bio-Impedance & Core Thermal Sync",
      range: [13, 7],
      icon: Activity,
      color: "#F59E0B",
    },
    {
      name: "MedBand Neural AI Diagnostic Synthesis",
      range: [6, 0],
      icon: Sparkles,
      color: "#10B981",
    },
  ];

  // Run 30s countdown and telemetry simulation
  useEffect(() => {
    if (!isOpen) {
      setSecondsLeft(30);
      setCurrentStageIndex(0);
      setIsCompleted(false);
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsCompleted(true);
          // Trigger scan complete in parent
          if (onCompleteScan) {
            onCompleteScan({
              hr: Math.floor(70 + Math.random() * 6),
              bp: `${Math.floor(116 + Math.random() * 5)}/${Math.floor(75 + Math.random() * 4)}`,
              spo2: Math.floor(97 + Math.random() * 3),
              temp: +(36.4 + Math.random() * 0.4).toFixed(1),
              resp: Math.floor(14 + Math.random() * 3),
            });
          }
          return 0;
        }

        // Live telemetry fluctuation
        if (prev % 3 === 0) {
          setLiveMetrics({
            hr: Math.floor(70 + Math.random() * 6),
            spo2: Math.min(100, Math.floor(96 + Math.random() * 4)),
            bp: `${Math.floor(116 + Math.random() * 5)}/${Math.floor(75 + Math.random() * 4)}`,
            temp: +(36.4 + Math.random() * 0.4).toFixed(1),
            resp: Math.floor(14 + Math.random() * 3),
            bloodGroup: "O+ (Antigen Verified)",
          });
        }

        // Stage progress
        if (prev <= 7) setCurrentStageIndex(3);
        else if (prev <= 14) setCurrentStageIndex(2);
        else if (prev <= 23) setCurrentStageIndex(1);
        else setCurrentStageIndex(0);

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, onCompleteScan]);

  if (!isOpen) return null;

  const progressPct = ((30 - secondsLeft) / 30) * 100;
  const currentStage = stages[currentStageIndex];
  const StageIcon = currentStage.icon;

  return (
    <div className="fast-scan-overlay">
      <div className="fast-scan-hud-modal">
        {/* Close Button */}
        <button
          className="scan-modal-close-btn"
          onClick={onClose}
          title="Exit Scan"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="scan-modal-header">
          <div className="scan-title-chip">
            <Zap size={14} className="zap-icon" />
            <span>30-SECOND RAPID DIAGNOSTIC</span>
          </div>
          <h2 className="scan-modal-title">
            {isCompleted
              ? "Diagnostic Scan Complete"
              : "Executing Fast Scan Routine"}
          </h2>
          <p className="scan-modal-desc">
            {isCompleted
              ? "Multi-sensor data and micro-pin assay successfully recorded and encrypted to BLE storage."
              : "Hold MedBand X1 firmly against the wrist. Biosensors are acquiring real-time biological telemetry."}
          </p>
        </div>

        {/* Center Circular Scanner & Radar HUD */}
        <div className="scanner-hud-stage">
          <div className="radar-orbit-ring ring-1"></div>
          <div className="radar-orbit-ring ring-2"></div>
          <div className="radar-orbit-ring ring-3"></div>
          {!isCompleted && <div className="radar-sweep-line"></div>}

          {/* Central Progress Circle */}
          <div className="hud-center-core">
            <svg width={180} height={180} className="hud-svg-ring">
              <circle
                cx={90}
                cy={90}
                r={78}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth={8}
              />
              <circle
                cx={90}
                cy={90}
                r={78}
                fill="none"
                stroke="url(#scanGrad)"
                strokeWidth={8}
                strokeDasharray={2 * Math.PI * 78}
                strokeDashoffset={2 * Math.PI * 78 * (1 - progressPct / 100)}
                strokeLinecap="round"
                transform="rotate(-90 90 90)"
                style={{ transition: "stroke-dashoffset 0.8s ease" }}
              />
              <defs>
                <linearGradient id="scanGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
            </svg>

            <div className="hud-center-readout">
              {isCompleted ? (
                <div className="hud-success-stamp">
                  <CheckCircle2 size={44} className="hud-success-ico" />
                  <span className="hud-done-text">ALL OPTIMAL</span>
                </div>
              ) : (
                <>
                  <span className="hud-countdown-num">{secondsLeft}</span>
                  <span className="hud-sec-label">SECONDS REMAINING</span>
                  <span className="hud-pct-text">
                    {Math.round(progressPct)}%
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Active Stage Indicator */}
        <div className="scan-stage-indicator">
          <div
            className="stage-icon-wrap"
            style={{ color: currentStage.color }}
          >
            <StageIcon size={18} />
          </div>
          <div className="stage-info">
            <span className="stage-step-tag">
              STAGE {currentStageIndex + 1} OF 4
            </span>
            <span className="stage-name-text">{currentStage.name}</span>
          </div>
        </div>

        {/* Real-time Telemetry Grid */}
        <div className="scan-telemetry-hud-grid">
          <div className="hud-vital-box">
            <span className="hud-v-label">HEART RATE</span>
            <span className="hud-v-val">
              {liveMetrics.hr} <small>BPM</small>
            </span>
          </div>
          <div className="hud-vital-box">
            <span className="hud-v-label">BLOOD PRESSURE</span>
            <span className="hud-v-val">
              {liveMetrics.bp} <small>mmHg</small>
            </span>
          </div>
          <div className="hud-vital-box">
            <span className="hud-v-label">SPO₂ OXYGEN</span>
            <span className="hud-v-val">
              {liveMetrics.spo2} <small>%</small>
            </span>
          </div>
          <div className="hud-vital-box">
            <span className="hud-v-label">BODY TEMP</span>
            <span className="hud-v-val">
              {liveMetrics.temp} <small>°C</small>
            </span>
          </div>
          <div className="hud-vital-box cartridge-highlight">
            <span className="hud-v-label">MICRO-PIN REAGENT</span>
            <span className="hud-v-val">
              {activeCartridge?.resultValue || "O+ Positive"}
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="scan-modal-footer">
          {isCompleted ? (
            <button className="scan-complete-btn" onClick={onClose}>
              <ShieldCheck size={16} />
              <span>APPLY &amp; VIEW DASHBOARD</span>
            </button>
          ) : (
            <div className="scanning-active-bar">
              <span className="pulse-scanning-dot"></span>
              <span>Optical Laser Active · Micro-Pin Contact Secured</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
