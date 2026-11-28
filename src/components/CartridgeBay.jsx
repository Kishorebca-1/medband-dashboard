import React from "react";
import "./CartridgeBay.css";
import {
  Droplet,
  Activity,
  Dna,
  Heart,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function CartridgeBay({
  cartridges,
  activeCartridgeId,
  onSelectCartridge,
}) {
  const getIcon = (name) => {
    switch (name) {
      case "Droplet":
        return <Droplet size={18} />;
      case "Activity":
        return <Activity size={18} />;
      case "Dna":
        return <Dna size={18} />;
      case "Heart":
        return <Heart size={18} />;
      default:
        return <Droplet size={18} />;
    }
  };

  return (
    <div className="cartridge-bay-card">
      <div className="bay-header">
        <div className="bay-title-group">
          <div className="bay-sparkle-box">
            <Sparkles size={14} />
          </div>
          <div>
            <h3 className="bay-title">Micro-Pin Bio-Cartridge Bay</h3>
            <p className="bay-subtitle">
              Interchangeable electrochemical &amp; antigen assays · Snap in to
              test
            </p>
          </div>
        </div>
        <div className="bay-status-chip">
          <ShieldCheck size={12} />
          <span>4 Reagents Calibrated</span>
        </div>
      </div>

      {/* Cartridge Grid */}
      <div className="cartridge-grid">
        {cartridges.map((c) => {
          const isInserted = c.id === activeCartridgeId;
          return (
            <div
              key={c.id}
              className={`cartridge-item-card ${isInserted ? "inserted" : ""}`}
              onClick={() => onSelectCartridge(c.id)}
              style={{ "--c-color": c.color }}
            >
              <div className="cartridge-top">
                <span className="cartridge-tag">{c.tag}</span>
                <span
                  className={`cartridge-state-pill ${isInserted ? "active" : ""}`}
                >
                  {isInserted ? (
                    <>
                      <span className="cartridge-glow-dot"></span>
                      <span>IN DEVICE</span>
                    </>
                  ) : (
                    <span>READY</span>
                  )}
                </span>
              </div>

              <div className="cartridge-body">
                <div className="cartridge-icon-box">{getIcon(c.icon)}</div>
                <div className="cartridge-text">
                  <h4 className="cartridge-name">{c.name}</h4>
                  <div className="cartridge-code">
                    {c.code} · {c.testTime}
                  </div>
                </div>
              </div>

              <p className="cartridge-desc">{c.desc}</p>

              <div className="cartridge-footer">
                <div className="cartridge-result-preview">
                  <span className="res-label">Assay Readout</span>
                  <span className="res-val">{c.resultValue}</span>
                </div>
                <button
                  className={`cartridge-action-btn ${isInserted ? "active" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCartridge(c.id);
                  }}
                >
                  {isInserted ? (
                    <>
                      <CheckCircle2 size={12} />
                      <span>Loaded</span>
                    </>
                  ) : (
                    <>
                      <span>Insert</span>
                      <ArrowRight size={12} />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
