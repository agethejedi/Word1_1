// Stubbed WORD dashboard data.
// Later, replace fetchWordData() implementation in app.js
// with real API calls to /api/word/today, /api/word/7day, etc.

window.WORD_DASHBOARD_DATA = {
  date: "2025-12-04",
  wordScore: 66,
  level: "ELEVATED",
  subscores: {
    W: 72,
    O: 55,
    R: 68,
    D: 61
  },
  forecast72h: [
    { label: "T-48h", score: 52 },
    { label: "T-36h", score: 55 },
    { label: "T-24h", score: 58 },
    { label: "T-12h", score: 60 },
    { label: "Now", score: 66 },
    { label: "+12h", score: 70 },
    { label: "+24h", score: 73 },
    { label: "+36h", score: 75 }
  ],
  wire: {
    anomalyRate: 1.9,
    titleCompanies: [
      { name: "Title Company 1", score: 0.7 },
      { name: "Title Company 2", score: 0.4 },
      { name: "USA Totals", score: 0.9 }
    ],
    todayThreatScore: 72
  },
  onChain: {
    changePct: 21,
    highRiskAddresses: 221,
    todayThreatScore: 72
  },
  social: {
    redditChangePct: 41,
    trendingTag: "VVK-571",
    highRiskTopics: ["Escrow scam", "Fake support", "Airdrop bait"]
  },
  device: {
    atoAttemptRatePct: 7.4,
    newDevicePct: 18,
    impossibleTravelEvents: 5
  },
  drivers: [
    "Fraudulent wiring instructions via email",
    "High-risk crypto addresses in closing flows",
    "Surge in escrow scam chatter on Reddit",
    "ATO anomalies increasing vs 7-day baseline"
  ],
  actions: [
    "Run SafeSend Check",
    "Verify Wallet Address",
    "Initiate Identity Challenge",
    "Delay High-Value Transfer"
  ],
  timeline: [
    { time: "08:12", label: "Reddit escrow scam spike", type: "Social" },
    { time: "09:34", label: "Wire fraud alert - TX", type: "Wire" },
    { time: "11:05", label: "Cluster of new risky wallets", type: "Wallet" },
    { time: "13:47", label: "ATO attempts exceed threshold", type: "ATO" },
    { time: "15:22", label: "Title company compromise reported", type: "Wire" }
  ]
};
