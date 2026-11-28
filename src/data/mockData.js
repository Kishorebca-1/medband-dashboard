// ── Simulated sensor data ────────────────────────────────────

function generateSeries(base, variance, count, smooth = 3) {
  const raw = [];
  let v = base;
  for (let i = 0; i < count; i++) {
    v += (Math.random() - 0.5) * variance;
    v = v * 0.9 + base * 0.1;
    raw.push(v);
  }
  const out = [];
  for (let i = 0; i < raw.length; i++) {
    let sum = 0,
      c = 0;
    for (
      let j = Math.max(0, i - smooth);
      j <= Math.min(raw.length - 1, i + smooth);
      j++
    ) {
      sum += raw[j];
      c++;
    }
    out.push(+(sum / c).toFixed(1));
  }
  return out;
}

function timeLabel(i, total) {
  const h = Math.floor((i * 24) / total);
  const m = Math.floor(((i * 24) / total - h) * 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

const POINTS = 48;
const hrRaw = generateSeries(72, 14, POINTS);
const bpSysRaw = generateSeries(117, 12, POINTS);
const bpDiaRaw = generateSeries(76, 8, POINTS);
const spo2Raw = generateSeries(97, 2, POINTS);
const tempRaw = generateSeries(36.6, 0.4, POINTS);
const respRaw = generateSeries(16, 3, POINTS);

export const trendData = Array.from({ length: POINTS }, (_, i) => ({
  time: timeLabel(i, POINTS),
  hr: hrRaw[i],
  bpSys: bpSysRaw[i],
  bpDia: bpDiaRaw[i],
  spo2: Math.min(100, Math.max(90, spo2Raw[i])),
  temp: tempRaw[i],
  resp: Math.max(10, respRaw[i]),
}));

export const patientInfo = {
  name: "Demo Patient",
  id: "MB-DEMO",
  age: 19,
  gender: "Male",
  bloodGroup: "A+",
  bleStatus: "Connected (BLE 5.3)",
  battery: 88,
  deviceModel: "MedBand X1 Pro",
  firmware: "v3.2.0-Production",
  lastCalibration: "Today, 06:00 AM",
};

export const initialVitals = {
  hr: {
    value: 72,
    unit: "bpm",
    label: "Heart Rate",
    status: "normal",
    avg: 74,
    min: 62,
    max: 98,
    color: "#0EA5E9",
  },
  bp: {
    value: "118/76",
    unit: "mmHg",
    label: "Blood Pressure",
    status: "normal",
    sys: 118,
    dia: 76,
    color: "#F43F5E",
  },
  spo2: {
    value: 98,
    unit: "%",
    label: "Blood Oxygen",
    status: "normal",
    avg: 97,
    min: 94,
    max: 99,
    color: "#06B6D4",
  },
  temp: {
    value: 36.6,
    unit: "°C",
    label: "Body Temp",
    status: "normal",
    avg: 36.5,
    min: 36.2,
    max: 37.0,
    color: "#F59E0B",
  },
  resp: {
    value: 16,
    unit: "br/min",
    label: "Respiration",
    status: "normal",
    avg: 15,
    min: 12,
    max: 20,
    color: "#10B981",
  },
};

export const healthScores = [
  { name: "Cardiac Output", score: 96, color: "#0EA5E9", target: "90-100" },
  { name: "Oxygen Saturation", score: 98, color: "#06B6D4", target: "95-100" },
  { name: "Respiratory Rhythm", score: 94, color: "#10B981", target: "90-100" },
  { name: "Thermal Stability", score: 99, color: "#F59E0B", target: "95-100" },
];

export const scanHistory = [
  {
    id: 1,
    time: "2:34 PM",
    date: "Today",
    type: "30s Fast Scan",
    hr: 72,
    bp: "118/76",
    spo2: "98%",
    temp: "36.6°C",
    resp: "16",
    result: "Optimal",
    duration: "28s",
    verified: true,
  },
  {
    id: 2,
    time: "9:15 AM",
    date: "Today",
    type: "30s Fast Scan",
    hr: 68,
    bp: "115/74",
    spo2: "98%",
    temp: "36.4°C",
    resp: "14",
    result: "Optimal",
    duration: "30s",
    verified: true,
  },
  {
    id: 3,
    time: "8:40 PM",
    date: "Yesterday",
    type: "Quick Vital",
    hr: 84,
    bp: "122/80",
    spo2: "96%",
    temp: "36.8°C",
    resp: "18",
    result: "Slight Elevation",
    duration: "12s",
    verified: true,
  },
  {
    id: 4,
    time: "7:00 AM",
    date: "Yesterday",
    type: "30s Fast Scan",
    hr: 64,
    bp: "112/72",
    spo2: "98%",
    temp: "36.3°C",
    resp: "14",
    result: "Optimal",
    duration: "29s",
    verified: true,
  },
  {
    id: 5,
    time: "6:45 PM",
    date: "26 Sep",
    type: "Cartridge Test",
    hr: "—",
    bp: "119/78",
    spo2: "—",
    temp: "—",
    resp: "—",
    result: "Blood Group O+ Verified",
    duration: "15s",
    verified: true,
  },
];

export const aiAlerts = [
  {
    id: 1,
    level: "optimal",
    title: "Cardiovascular Stability High",
    desc: "Sinus rhythm consistent with resting baseline. Normal autonomic tone.",
    time: "Just now",
  },
  {
    id: 2,
    level: "info",
    title: "Micro-Pin Cartridge Synced",
    desc: "Blood Group Anti-A/B/D cartridge detected and ready for 30s optical assay.",
    time: "12m ago",
  },
  {
    id: 3,
    level: "notice",
    title: "Brief Post-Activity HR Spurt",
    desc: "Peak 96 bpm recorded during 11:15 AM walking session. Fully recovered.",
    time: "3h ago",
  },
];

export const initialCartridges = [
  {
    id: "blood-group",
    name: "Blood Group Assay",
    tag: "IMMUNO-CARTRIDGE",
    code: "ABO-RH",
    status: "Inserted",
    attached: true,
    resultValue: "O+ (Rh Positive)",
    testTime: "15s Rapid",
    confidence: "99.8%",
    color: "#F43F5E",
    icon: "Droplet",
    desc: "Agglutination biosensor detects Anti-A, Anti-B, and Anti-D antigens instantly.",
  },
  {
    id: "glucose",
    name: "Glucose Biosensor",
    tag: "ENZYMATIC PIN",
    code: "GLUC-200",
    status: "Ready in Bay",
    attached: false,
    resultValue: "98 mg/dL (Fasting)",
    testTime: "5s Instant",
    confidence: "99.4%",
    color: "#0EA5E9",
    icon: "Activity",
    desc: "Electrochemical oxidase test with micro-volume capillary blood absorption.",
  },
  {
    id: "cbc",
    name: "CBC Micro-Panel",
    tag: "HEMATOLOGY",
    code: "HEM-CBC",
    status: "Ready in Bay",
    attached: false,
    resultValue: "14.2 g/dL Hb",
    testTime: "30s Assay",
    confidence: "98.9%",
    color: "#F59E0B",
    icon: "Dna",
    desc: "Multi-parameter hemoglobin, hematocrit, and platelet impedance count.",
  },
  {
    id: "troponin",
    name: "Cardiac Troponin-I",
    tag: "EMERGENCY MARKER",
    code: "cTnI-CARD",
    status: "Ready in Bay",
    attached: false,
    resultValue: "< 0.01 ng/mL (Normal)",
    testTime: "20s Luminescent",
    confidence: "99.9%",
    color: "#10B981",
    icon: "Heart",
    desc: "High-sensitivity emergency biomarker detection for acute myocardial injury.",
  },
];

export function generateSparkline(base, variance, count = 16) {
  return generateSeries(base, variance, count, 2);
}
