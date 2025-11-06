import React, { useEffect, useMemo, useRef, useState } from "react";
import Card from "../components/Card";
import StatTile from "../components/StatTile";
import StatusPill from "../components/StatusPill";
import LineChart from "../components/charts/LineChart";
import DonutChart from "../components/charts/DonutChart";
import TerminalMap from "../components/TerminalMap";
import { useGates } from "../store/GateStore";

export default function CommandCenter() {
  // ✅ global gates (shared across pages)
  const { gates } = useGates();

  // --- KPI data (static for now) ---
  const kpis = [
    { icon: "🛫", label: "Active Flights", value: "4", sub: "+3 from yesterday" },
    { icon: "🧳", label: "Available Gates", value: "18", sub: "67% capacity" },
    { icon: "👥", label: "Passengers Today", value: "3421", sub: "Peak: 2:30 PM" },
    { icon: "👩‍✈️", label: "Staff on Duty", value: "56", sub: "All stations" },
  ];

  // --- Passenger flow chart ---
  const passengerFlow = [
    { x: "6 AM", y: 120 },
    { x: "9 AM", y: 280 },
    { x: "12 PM", y: 460 },
    { x: "3 PM", y: 380 },
    { x: "6 PM", y: 520 },
    { x: "9 PM", y: 210 },
  ];

  // --- On-Time breakdown donut ---
  const onTime = 88, delayed = 8, cancelled = 4;
  const donutData = useMemo(
    () => [
      { label: "On Time", value: onTime, color: "#62d29a" },
      { label: "Delayed", value: delayed, color: "#ffb85c" },
      { label: "Cancelled", value: cancelled, color: "#ff6b6b" },
    ],
    []
  );

  // --- Live activity feed (animated) ---
  const seed = [
    { tag: "Departed", text: "Flight AA123 departed from Gate A12" },
    { tag: "Scheduled", text: "Gate B7 assigned to incoming flight DL5678" },
    { tag: "Delayed", text: "Weather alert: Light rain expected at 3:00 PM" },
    { tag: "On Time", text: "Security checkpoint 2 - Normal operations" },
  ];
  const more = [
    { tag: "Boarding", text: "Flight 6E512 boarding at Gate 04" },
    { tag: "Arrived", text: "Flight UK701 arrived from HYD (Gate 27)" },
    { tag: "Maintenance", text: "Runway 2 scheduled 11 PM – 5 AM" },
    { tag: "Info", text: "Passenger flow peak expected in 30 min" },
  ];

  const [feed, setFeed] = useState(
    seed.map((i, idx) => ({ id: idx + 1, ...i, enter: true }))
  );
  const [playing, setPlaying] = useState(true);
  const idRef = useRef(seed.length + 1);
  const ptrRef = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      const next = more[ptrRef.current % more.length];
      ptrRef.current += 1;
      const item = { id: idRef.current++, ...next, enter: true };
      setFeed((f) => [item, ...f].slice(0, 8)); // keep last 8
      setTimeout(() => {
        setFeed((f) => f.map((x) => (x.id === item.id ? { ...x, enter: false } : x)));
      }, 400);
    }, 2200);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <div className="page">
      {/* KPI tiles */}
      <div className="kpi-grid">
        {kpis.map((k, i) => (
          <Card key={i}>
            <StatTile icon={k.icon} label={k.label} value={k.value} sub={k.sub} />
          </Card>
        ))}
      </div>

      {/* middle row */}
      <div className="two-col">
        <Card
          title="Live Activity Stream"
          right={
            <button
              className="activity-toggle"
              onClick={() => setPlaying((p) => !p)}
              title={playing ? "Pause" : "Play"}
            >
              {playing ? "⏸️ Pause" : "▶️ Play"}
            </button>
          }
        >
          <div style={{ display: "grid", gap: 12 }}>
            {feed.map((item) => (
              <div
                key={item.id}
                className={`activity-item ${item.enter ? "enter" : ""}`}
                style={{ display: "flex", gap: 12, alignItems: "center" }}
              >
                <StatusPill text={item.tag} />
                <div>{item.text}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Terminal Overview" right={<span className="muted">(interactive)</span>}>
          {/* ✅ live global gates */}
          <TerminalMap gates={gates} />
        </Card>
      </div>

      {/* bottom row */}
      <div className="three-col">
        <Card title="On-Time Performance">
          <div className="on-time-wrap">
            <div className="on-time-donut">
              <DonutChart segments={donutData} />
            </div>
            <div className="on-time-stats">
              <div className="on-time-big">{onTime}%</div>
              <div className="muted">on-time today</div>
              <div className="on-time-legend">
                <span>
                  <i style={{ background: "#62d29a" }} /> On Time
                </span>
                <span>
                  <i style={{ background: "#ffb85c" }} /> Delayed
                </span>
                <span>
                  <i style={{ background: "#ff6b6b" }} /> Cancelled
                </span>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Passenger Flow">
          <LineChart data={passengerFlow} />
        </Card>

        <Card title="System Status">
          <StatusPill text="All Systems Operational" />
          <div className="muted" style={{ marginTop: 6 }}>No critical alerts</div>
        </Card>
      </div>
    </div>
  );
}
