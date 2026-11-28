import React, { useState, useEffect, useRef } from "react";
import "./InteractiveDevice.css";
import { Heart, Droplet, Zap, CheckCircle2, Maximize2 } from "lucide-react";

export default function InteractiveDevice({
  vitals,
  activeCartridge,
  onCycleCartridge,
  onTriggerScan,
  isScanning,
}) {
  const [screenMode, setScreenMode] = useState("ecg"); // 'ecg' | 'vitals' | 'cartridge'
  const canvasRef = useRef(null);

  // Cycle OLED display screen on user click
  const cycleScreenMode = () => {
    setScreenMode((prev) => {
      if (prev === "ecg") return "vitals";
      if (prev === "vitals") return "cartridge";
      return "ecg";
    });
  };

  // Live Canvas Animated ECG Waveform on Device Screen
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let offset = 0;

    const width = canvas.width;
    const height = canvas.height;

    // ECG P-Q-R-S-T curve pattern
    const ecgPattern = [
      0,
      0,
      1,
      2,
      0,
      -2,
      0,
      0, // P wave
      0,
      -3,
      24,
      -8,
      0, // QRS complex
      0,
      2,
      4,
      3,
      1,
      0, // T wave
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint oscilloscope grid
      ctx.strokeStyle = "rgba(14, 165, 233, 0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 12) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 10) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw glowing ECG Line
      ctx.beginPath();
      ctx.strokeStyle = isScanning ? "#38BDF8" : "#38BDF8";
      ctx.shadowColor = "#38BDF8";
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2;

      const centerY = height / 2;
      const speed = isScanning ? 2.5 : 1.2;
      offset += speed;

      for (let x = 0; x < width; x++) {
        const patternIndex = Math.floor((x + offset) * 0.4) % ecgPattern.length;
        const yVal = ecgPattern[patternIndex] || 0;
        const y = centerY - yVal * 1.1;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Sweep head dot
      const sweepX = (offset * 1.5) % width;
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "#FFFFFF";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(sweepX, centerY, 3, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isScanning]);

  return (
    <div className="device-hero-card">
      {/* Top Banner Tag */}
      <div className="device-card-header">
        <div className="header-badge-group">
          <span className="live-hw-badge">
            <span className="live-beacon"></span>
            HARDWARE TWIN ACTIVE
          </span>
          <span className="device-title">MedBand Mini X1</span>
        </div>
        <div className="screen-mode-pills">
          <button
            className={`mode-pill-btn ${screenMode === "ecg" ? "active" : ""}`}
            onClick={() => setScreenMode("ecg")}
          >
            ECG Wave
          </button>
          <button
            className={`mode-pill-btn ${screenMode === "vitals" ? "active" : ""}`}
            onClick={() => setScreenMode("vitals")}
          >
            Telemetry
          </button>
          <button
            className={`mode-pill-btn ${screenMode === "cartridge" ? "active" : ""}`}
            onClick={() => setScreenMode("cartridge")}
          >
            Cartridge
          </button>
        </div>
      </div>

      {/* 3D Hardware Display Area */}
      <div className="hardware-stage">
        {/* Ambient bioluminescent glow */}
        <div className="stage-glow-backdrop"></div>

        {/* Physical Device Body */}
        <div className={`medband-body ${isScanning ? "scanning-mode" : ""}`}>
          {/* Top Silicone Strap */}
          <div className="silicone-strap strap-top">
            <div className="strap-texture"></div>
            <div className="strap-pin-accent"></div>
          </div>

          {/* Central Alloy Case */}
          <div className="alloy-case">
            {/* Bevel rim */}
            <div className="metallic-rim">
              {/* Active OLED Glass Screen */}
              <div
                className="curved-oled-screen"
                onClick={cycleScreenMode}
                title="Click to cycle screen display mode"
              >
                <div className="screen-reflection"></div>
                <div className="screen-header-bar">
                  <span className="screen-time">14:34</span>
                  <span className="screen-status-icon">
                    <Heart size={10} className="heart-beat-icon" />
                    <span>{vitals.hr.value} BPM</span>
                  </span>
                </div>

                {/* Dynamic Screen Contents */}
                {screenMode === "ecg" && (
                  <div className="screen-view-ecg">
                    <canvas
                      ref={canvasRef}
                      width={180}
                      height={58}
                      className="ecg-screen-canvas"
                    />
                    <div className="ecg-label-row">
                      <span>LEAD-I · NORMAL SINUS</span>
                      <span className="ecg-volt">1.0 mV/cm</span>
                    </div>
                  </div>
                )}

                {screenMode === "vitals" && (
                  <div className="screen-view-vitals">
                    <div className="vitals-lcd-grid">
                      <div className="lcd-item">
                        <span className="lcd-label">BP</span>
                        <span className="lcd-val">{vitals.bp.value}</span>
                      </div>
                      <div className="lcd-item">
                        <span className="lcd-label">SpO₂</span>
                        <span className="lcd-val">{vitals.spo2.value}%</span>
                      </div>
                      <div className="lcd-item">
                        <span className="lcd-label">TEMP</span>
                        <span className="lcd-val">{vitals.temp.value}°</span>
                      </div>
                      <div className="lcd-item">
                        <span className="lcd-label">RESP</span>
                        <span className="lcd-val">{vitals.resp.value}</span>
                      </div>
                    </div>
                  </div>
                )}

                {screenMode === "cartridge" && (
                  <div className="screen-view-cartridge">
                    <div className="cartridge-lcd-box">
                      <Droplet size={14} className="cartridge-lcd-icon" />
                      <div>
                        <div className="cartridge-lcd-title">
                          {activeCartridge?.name || "Blood Group Assay"}
                        </div>
                        <div className="cartridge-lcd-res">
                          {activeCartridge?.resultValue || "O+ Positive"}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Click to change hint */}
                <div className="screen-tap-hint">
                  <Maximize2 size={9} /> Tap Screen
                </div>
              </div>

              {/* Physical Micro-Pin Cartridge Slot */}
              <div
                className="cartridge-slot-bay"
                onClick={onCycleCartridge}
                title="Click to switch or eject micro-pin cartridge"
              >
                <div className="cartridge-connector">
                  <span className="connector-led"></span>
                  <div className="connector-details">
                    <span className="cartridge-code-text">
                      PIN: {activeCartridge?.code || "ABO-RH"}
                    </span>
                    <span className="cartridge-status-text">
                      SLOTTED &amp; ACTIVE
                    </span>
                  </div>
                </div>
                <div className="eject-btn-hint">SWAP ↻</div>
              </div>
            </div>

            {/* Side Sensor Knurling */}
            <div className="case-sensor-ports">
              <span className="port-dot"></span>
              <span className="port-dot"></span>
              <span className="port-dot"></span>
            </div>

            {/* Fast Scan Physical Trigger Button */}
            <button
              className={`device-side-trigger ${isScanning ? "active-scan" : ""}`}
              onClick={onTriggerScan}
              title="Click to trigger 30s Fast Scan"
            >
              <Zap size={12} />
              <span>SCAN</span>
            </button>
          </div>

          {/* Bottom Silicone Strap with Optical Laser Emitter */}
          <div className="silicone-strap strap-bottom">
            <div className="strap-texture"></div>
            <div className="optical-laser-emitter">
              <div className="laser-lens"></div>
              {isScanning && <div className="scanning-laser-beam"></div>}
            </div>
          </div>
        </div>
      </div>

      {/* Device Quick Stats Strip */}
      <div className="device-meta-footer">
        <div className="meta-footer-item">
          <span className="footer-label">CALIBRATION</span>
          <span className="footer-val">
            <CheckCircle2 size={12} className="check-ico" /> 100% Synced
          </span>
        </div>
        <div className="meta-footer-item">
          <span className="footer-label">SAMPLING RATE</span>
          <span className="footer-val">500 Hz High-Res</span>
        </div>
        <div className="meta-footer-item">
          <span className="footer-label">AI DIAGNOSTIC ENGINE</span>
          <span className="footer-val">MedBand Neural v2.4</span>
        </div>
      </div>
    </div>
  );
}
