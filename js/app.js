const { useState, useEffect, useRef } = React;

function classNames(...values) {
  return values.filter(Boolean).join(" ");
}

// Placeholder fetch that uses stubbed data now, but mirrors a real API in shape.
async function fetchWordData() {
  // Later: replace this with real API calls like:
  // const res = await fetch('/api/word/today');
  // const json = await res.json();
  // return json;
  return new Promise((resolve) => {
    setTimeout(() => resolve(window.WORD_DASHBOARD_DATA), 300);
  });
}

function LevelBadge({ level }) {
  const colors = {
    CLEAR: "bg-emerald-900/60 text-emerald-300 border-emerald-500/60",
    GUARDED: "bg-sky-900/60 text-sky-300 border-sky-500/60",
    ELEVATED: "bg-amber-900/60 text-amber-300 border-amber-500/60",
    SEVERE: "bg-orange-900/60 text-orange-300 border-orange-500/60",
    CRITICAL: "bg-rose-900/60 text-rose-300 border-rose-500/60"
  };
  return (
    <span className={classNames(
      "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border",
      colors[level] || colors.ELEVATED
    )}>
      {level}
    </span>
  );
}

function Gauge({ score, subscores }) {
  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="gauge-ring w-64 h-64 rounded-full flex items-center justify-center">
        <div className="w-44 h-44 rounded-full bg-slate-950/80 flex flex-col items-center justify-center border border-slate-700/80">
          <p className="text-xs uppercase tracking-[0.25em] text-textSoft">WORD SCORE</p>
          <p className="text-5xl font-semibold mt-2">{score}</p>
          <p className="text-sm text-slate-400 mt-1">/ 100</p>
        </div>
      </div>
      <div className="mt-4 flex gap-4 text-xs text-slate-400">
        {Object.entries(subscores).map(([k, v]) => (
          <div key={k} className="flex flex-col items-center">
            <span className="text-slate-300 font-semibold">{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ForecastChart({ data }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, canvasRef.current.width, 0);
    gradient.addColorStop(0, "#14F1FF");
    gradient.addColorStop(1, "#f97316");

    const chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.map(d => d.label),
        datasets: [{
          label: "WORD Forecast",
          data: data.map(d => d.score),
          borderColor: gradient,
          borderWidth: 2,
          pointRadius: 0,
          tension: 0.35
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          x: {
            ticks: { color: "#64748b" },
            grid: { color: "rgba(148,163,184,0.15)" }
          },
          y: {
            ticks: { color: "#64748b" },
            grid: { color: "rgba(148,163,184,0.15)" }
          }
        }
      }
    });

    return () => chart.destroy();
  }, [data]);

  return <canvas ref={canvasRef} className="w-full h-32" />;
}

function Panel({ title, children, className = "" }) {
  return (
    <section className={classNames(
      "bg-panel/80 rounded-2xl border border-slate-800/80 shadow-neon/10 p-4 flex flex-col gap-3",
      className
    )}>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wide text-slate-200 uppercase">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function WirePanel({ wire }) {
  return (
    <Panel title="Wire Fraud Intelligence">
      <div className="text-xs text-textSoft">SafeSend anomaly rate</div>
      <div className="flex items-baseline gap-2">
        <div className="h-8 flex-1 bg-slate-900/70 rounded-lg overflow-hidden">
          <div className="h-full w-1/2 bg-gradient-to-r from-accent/40 to-danger/60" />
        </div>
        <span className="text-lg font-semibold">{wire.anomalyRate.toFixed(1)}%</span>
      </div>

      <div className="mt-2 text-xs text-textSoft">Title Company Alerts</div>
      <div className="space-y-1">
        {wire.titleCompanies.map((t) => (
          <div key={t.name} className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-300 truncate">{t.name}</span>
            <div className="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden mx-2">
              <div
                className="h-full bg-gradient-to-r from-accent to-danger"
                style={{ width: `${Math.min(100, t.score * 100)}%` }}
              />
            </div>
            <span className="text-[10px] text-textSoft">{Math.round(t.score * 100)}%</span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-textSoft">
        <span>Today's Wire Threat Score</span>
        <span className="text-base font-semibold text-amber-300">{wire.todayThreatScore}</span>
      </div>
    </Panel>
  );
}

function OnChainPanel({ onChain }) {
  return (
    <Panel title="On-Chain Threats">
      <div className="flex items-baseline justify-between">
        <div className="text-xs text-textSoft">Change (24h)</div>
        <div className="text-emerald-300 text-lg font-semibold">+{onChain.changePct}%</div>
      </div>
      <div className="mt-2 h-16 bg-slate-900/70 rounded-lg flex items-end overflow-hidden">
        <div className="w-full h-full bg-gradient-to-t from-orange-500/50 via-emerald-400/70 to-accent/70 opacity-80" />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-textSoft">
        <div className="flex flex-col">
          <span>New high-risk addresses</span>
          <span className="text-base font-semibold text-slate-200">{onChain.highRiskAddresses}</span>
        </div>
        <div className="flex flex-col">
          <span>Today's Threat Score</span>
          <span className="text-base font-semibold text-amber-300">{onChain.todayThreatScore}</span>
        </div>
      </div>
    </Panel>
  );
}

function SocialPanel({ social }) {
  return (
    <Panel title="Real-Time Social / OSINT">
      <div className="flex items-baseline justify-between">
        <span className="text-xs text-textSoft">Reddit / OSINT signal</span>
        <span className="text-emerald-300 text-lg font-semibold">+{social.redditChangePct}%</span>
      </div>
      <div className="mt-2 h-16 bg-slate-900/80 rounded-xl flex items-center justify-center border border-slate-700/60">
        <span className="text-xs text-slate-300">Network chatter map (stub)</span>
      </div>
      <div className="mt-3 text-xs text-textSoft">Trending scam tag</div>
      <div className="inline-flex items-center rounded-full border border-amber-400/60 bg-amber-900/40 px-3 py-1 text-xs text-amber-100">
        #{social.trendingTag}
      </div>
      <div className="mt-3 text-xs text-textSoft">High-risk topics</div>
      <ul className="mt-1 flex flex-wrap gap-2">
        {social.highRiskTopics.map((t) => (
          <li key={t} className="text-[11px] px-2 py-1 rounded-full bg-slate-900/80 border border-slate-700/80 text-slate-300">
            {t}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function DevicePanel({ device }) {
  return (
    <Panel title="Device & Identity / ATO">
      <div className="grid grid-cols-3 gap-3 text-xs text-textSoft">
        <div>
          <div>ATO attempt rate</div>
          <div className="mt-1 text-lg font-semibold text-amber-300">{device.atoAttemptRatePct.toFixed(1)}%</div>
        </div>
        <div>
          <div>New device logins</div>
          <div className="mt-1 text-lg font-semibold text-slate-200">{device.newDevicePct.toFixed(0)}%</div>
        </div>
        <div>
          <div>Impossible travel events</div>
          <div className="mt-1 text-lg font-semibold text-rose-300">{device.impossibleTravelEvents}</div>
        </div>
      </div>
      <div className="mt-3 h-20 bg-slate-900/80 rounded-xl border border-slate-700/70 flex items-center justify-center">
        <span className="text-[11px] text-slate-400">ATO anomaly sparkline (stub)</span>
      </div>
    </Panel>
  );
}

function DriversPanel({ drivers }) {
  return (
    <Panel title="Key Drivers">
      <ul className="space-y-2 text-xs">
        {drivers.map((d, idx) => (
          <li key={idx} className="flex gap-2 items-start">
            <span className="mt-[2px] h-4 w-4 rounded-full bg-slate-900 border border-slate-600 flex items-center justify-center text-[10px] text-accent">
              {idx + 1}
            </span>
            <span className="text-slate-300">{d}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function ActionsPanel({ actions }) {
  return (
    <Panel title="Recommended Actions">
      <div className="flex flex-col gap-2 text-xs">
        {actions.map((a) => (
          <button
            key={a}
            className="inline-flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700/80 hover:border-accent/80 hover:bg-slate-900 transition"
          >
            <span>{a}</span>
            <span className="text-[10px] text-accent">VIEW</span>
          </button>
        ))}
      </div>
    </Panel>
  );
}

function TimelinePanel({ timeline }) {
  const colorByType = {
    Social: "bg-sky-500",
    Wire: "bg-amber-400",
    Wallet: "bg-emerald-400",
    ATO: "bg-rose-400"
  };
  return (
    <Panel title="WORD Timeline">
      <div className="relative mt-1">
        <div className="absolute left-2 top-0 bottom-0 w-px bg-slate-700/60" />
        <ul className="space-y-3 text-xs">
          {timeline.map((e, idx) => (
            <li key={idx} className="relative pl-6">
              <span
                className={classNames(
                  "absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full",
                  colorByType[e.type] || "bg-slate-500"
                )}
              />
              <div className="flex items-center justify-between text-textSoft">
                <span>{e.time}</span>
                <span className="text-[10px] uppercase tracking-wide text-slate-400">{e.type}</span>
              </div>
              <div className="text-slate-200 mt-0.5">{e.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

function Header({ date, level }) {
  return (
    <header className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full border border-accent/70 flex items-center justify-center bg-slate-950/80 shadow-neon">
          <span className="text-accent text-xl font-bold">X</span>
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-wide">
            <span className="text-accent">RiskXLabs</span> WORD Command Center
          </h1>
          <p className="text-xs text-textSoft">The Last Word on Fraud Risk · {date}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <LevelBadge level={level} />
        <button
          id="refresh-btn"
          className="text-xs px-3 py-1.5 rounded-lg border border-slate-700/80 bg-slate-900/60 hover:border-accent/80 hover:text-accent transition"
        >
          Refresh (stub)
        </button>
      </div>
    </header>
  );
}

function WordDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchWordData().then(setData);
  }, []);

  if (!data) {
    return (
      <div className="w-full h-[70vh] flex items-center justify-center text-textSoft text-sm">
        Initializing WORD intelligence…
      </div>
    );
  }

  return (
    <>
      <Header date={data.date} level={data.level} />
      <main className="grid grid-cols-12 gap-4">
        {/* Left column */}
        <div className="col-span-12 md:col-span-3 space-y-4">
          <WirePanel wire={data.wire} />
          <OnChainPanel onChain={data.onChain} />
        </div>

        {/* Center column */}
        <div className="col-span-12 md:col-span-5 space-y-4">
          <Panel title="WORD Score">
            <div className="flex flex-col items-center">
              <Gauge score={data.wordScore} subscores={data.subscores} />
            </div>
          </Panel>
          <Panel title="WORD Forecast · Next 72 Hours">
            <ForecastChart data={data.forecast72h} />
          </Panel>
        </div>

        {/* Right column */}
        <div className="col-span-12 md:col-span-4 space-y-4">
          <SocialPanel social={data.social} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <DriversPanel drivers={data.drivers} />
            <ActionsPanel actions={data.actions} />
          </div>
          <TimelinePanel timeline={data.timeline} />
        </div>
      </main>
    </>
  );
}

function App() {
  return (
    <div className="space-y-4">
      <WordDashboard />
      <footer className="mt-6 text-[11px] text-textSoft flex items-center justify-between border-t border-slate-800/80 pt-3">
        <span>WORD v1.0 · Stubbed data · Ready for /api/word integration.</span>
        <span>© {new Date().getFullYear()} RiskXLabs · We Fight Fraud.</span>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
