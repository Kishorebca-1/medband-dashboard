import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import InteractiveDevice from "./components/InteractiveDevice";
import VitalPill from "./components/VitalPill";
import HealthScoreRing from "./components/HealthScoreRing";
import InteractiveChart from "./components/InteractiveChart";
import CartridgeBay from "./components/CartridgeBay";
import AiDiagnosticView from "./components/AiDiagnosticView";
import FastScanModal from "./components/FastScanModal";

import {
  patientInfo,
  initialVitals,
  healthScores,
  scanHistory,
  aiAlerts,
  initialCartridges,
  trendData,
  generateSparkline,
} from "./data/mockData";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [vitals, setVitals] = useState(initialVitals);
  const [cartridges, setCartridges] = useState(initialCartridges);
  const [activeCartridgeId, setActiveCartridgeId] = useState("blood-group");
  const [activeMetric, setActiveMetric] = useState("hr");
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [scanLogs, setScanLogs] = useState(scanHistory);
  const [activeTab, setActiveTab] = useState("telemetry"); // 'telemetry' | 'cartridges' | 'ai'

  // Update theme class on root
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDarkMode ? "dark" : "light",
    );
  }, [isDarkMode]);

  const activeCartridge =
    cartridges.find((c) => c.id === activeCartridgeId) || cartridges[0];

  const handleSelectCartridge = (id) => {
    setActiveCartridgeId(id);
    setCartridges((prev) =>
      prev.map((c) => ({
        ...c,
        attached: c.id === id,
        status: c.id === id ? "Inserted" : "Ready in Bay",
      })),
    );
  };

  const handleCompleteScan = (newMetrics) => {
    // Update live vitals
    setVitals((prev) => ({
      ...prev,
      hr: { ...prev.hr, value: newMetrics.hr },
      bp: { ...prev.bp, value: newMetrics.bp },
      spo2: { ...prev.spo2, value: newMetrics.spo2 },
      temp: { ...prev.temp, value: newMetrics.temp },
      resp: { ...prev.resp, value: newMetrics.resp },
    }));

    // Add new scan log entry
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newLog = {
      id: Date.now(),
      time: timeStr,
      date: "Just Now",
      type: "30s Fast Scan",
      hr: newMetrics.hr,
      bp: newMetrics.bp,
      spo2: `${newMetrics.spo2}%`,
      temp: `${newMetrics.temp}°C`,
      resp: `${newMetrics.resp}`,
      result: "All Optimal",
      duration: "30s",
      verified: true,
    };
    setScanLogs((prev) => [newLog, ...prev]);
  };

  return (
    <div className="app-shell">
      {/* Top Glass Navbar */}
      <Header
        patient={patientInfo}
        onTriggerFastScan={() => setIsScanModalOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      {/* Main Content Dashboard */}
      <main className="dashboard-main">
        {/* Top Hero Section: Hardware Unit + Key Vitals & AI Score */}
        <section className="hero-grid-section">
          {/* Column 1: Interactive Device Visualizer */}
          <div className="device-column">
            <InteractiveDevice
              activeCartridge={activeCartridge}
              vitals={vitals}
              onTriggerScan={() => setIsScanModalOpen(true)}
              onCycleCartridge={() => {
                const currentIndex = cartridges.findIndex(
                  (c) => c.id === activeCartridgeId,
                );
                const nextCartridge =
                  cartridges[(currentIndex + 1) % cartridges.length];
                handleSelectCartridge(nextCartridge.id);
              }}
              isScanning={isScanModalOpen}
            />
          </div>

          {/* Column 2: Live Vital Telemetry & AI Health Index */}
          <div className="telemetry-column">
            {/* 5 Vitals Row */}
            <div className="vitals-row-grid">
              <VitalPill
                metricKey="hr"
                vital={vitals.hr}
                sparkline={generateSparkline(72, 8)}
                isSelected={activeMetric === "hr"}
                onSelect={setActiveMetric}
              />
              <VitalPill
                metricKey="bp"
                vital={vitals.bp}
                sparkline={generateSparkline(118, 6)}
                isSelected={activeMetric === "bp"}
                onSelect={setActiveMetric}
              />
              <VitalPill
                metricKey="spo2"
                vital={vitals.spo2}
                sparkline={generateSparkline(98, 2)}
                isSelected={activeMetric === "spo2"}
                onSelect={setActiveMetric}
              />
              <VitalPill
                metricKey="temp"
                vital={vitals.temp}
                sparkline={generateSparkline(36.6, 0.3)}
                isSelected={activeMetric === "temp"}
                onSelect={setActiveMetric}
              />
              <VitalPill
                metricKey="resp"
                vital={vitals.resp}
                sparkline={generateSparkline(16, 2)}
                isSelected={activeMetric === "resp"}
                onSelect={setActiveMetric}
              />
            </div>

            {/* Health Score Overview Ring Banner */}
            <HealthScoreRing
              scores={healthScores}
              overallScore={97}
              onOpenAiTab={() => setActiveTab("ai")}
            />
          </div>
        </section>

        {/* View Segment Switcher */}
        <div className="dashboard-subnav">
          <button
            className={`subnav-pill ${activeTab === "telemetry" ? "active" : ""}`}
            onClick={() => setActiveTab("telemetry")}
          >
            Telemetry &amp; Biometric Trends
          </button>
          <button
            className={`subnav-pill ${activeTab === "cartridges" ? "active" : ""}`}
            onClick={() => setActiveTab("cartridges")}
          >
            Micro-Pin Bio-Cartridge Bay
          </button>
          <button
            className={`subnav-pill ${activeTab === "ai" ? "active" : ""}`}
            onClick={() => setActiveTab("ai")}
          >
            Neural Stream &amp; Scan History
          </button>
        </div>

        {/* Dynamic Section Display based on tab selection */}
        <div className="dynamic-view-area">
          {activeTab === "telemetry" && (
            <div className="view-fade-in">
              <InteractiveChart
                data={trendData}
                activeMetric={activeMetric}
                onMetricChange={setActiveMetric}
              />
            </div>
          )}

          {activeTab === "cartridges" && (
            <div className="view-fade-in">
              <CartridgeBay
                cartridges={cartridges}
                activeCartridgeId={activeCartridgeId}
                onSelectCartridge={handleSelectCartridge}
              />
            </div>
          )}

          {activeTab === "ai" && (
            <div className="view-fade-in">
              <AiDiagnosticView alerts={aiAlerts} scanLogs={scanLogs} />
            </div>
          )}
        </div>
      </main>

      {/* 30-Second Fast Scan Fullscreen HUD Modal */}
      <FastScanModal
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
        activeCartridge={activeCartridge}
        onCompleteScan={handleCompleteScan}
      />
    </div>
  );
}
