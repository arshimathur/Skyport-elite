import React, { useMemo, useState, useRef } from "react";
import "./TerminalMap.css";

/**
 * props.gates: [
 *   { id:"A1", status:"Available", flight:"-", capacity:171 },
 *   { id:"B4", status:"Occupied",  flight:"AA1234", capacity:109 },
 *   ...
 * ]
 */
export default function TerminalMap({ gates = [] }) {
  const svgRef = useRef(null);
  const [tip, setTip] = useState(null);

  // quick lookup by gate id
  const gateById = useMemo(() => {
    const m = new Map();
    gates.forEach(g => m.set(g.id.toUpperCase(), g));
    return m;
  }, [gates]);

  // Pre-calc coordinates for gates (fixed layout)
  const layout = useMemo(() => {
    // viewBox: 0 0 800 420
    // Central terminal
    const terminal = { x: 330, y: 155, w: 140, h: 110, r: 16 };

    // concourses as “arms”
    const A = { x: 120, y: 110, w: 200, h: 40, label: "Concourse A" };
    const B = { x: 480, y: 110, w: 200, h: 40, label: "Concourse B" };
    const C = { x: 300, y: 300, w: 200, h: 40, label: "Concourse C" };

    // Gate positions: small circles along each concourse
    const mkRow = (startX, startY, count, dx, idPrefix) =>
      Array.from({ length: count }, (_, i) => {
        const id = `${idPrefix}${i + 1}`;
        return { id, cx: startX + i * dx, cy: startY };
      });

    const gatesA = mkRow(A.x + 18, A.y - 14, 8, 24, "A"); // above A bar
    const gatesB = mkRow(B.x + 18, B.y - 14, 8, 24, "B");
    const gatesC = mkRow(C.x + 18, C.y + C.h + 14, 8, 24, "C"); // below C bar

    return { terminal, A, B, C, gatesA, gatesB, gatesC };
  }, []);

  const allGates = [...layout.gatesA, ...layout.gatesB, ...layout.gatesC];

  const colorFor = (id) => {
    const g = gateById.get(id.toUpperCase());
    if (!g) return { fill: "rgba(255,255,255,0.25)", stroke: "rgba(255,255,255,0.35)" };
    if (g.status === "Available") return { fill: "#62d29a", stroke: "#3fa56e" };
    return { fill: "#ff7b72", stroke: "#cc5c56" };
  };

  const handleEnter = (e, id) => {
    const g = gateById.get(id.toUpperCase());
    if (!g) return;
    const rect = svgRef.current.getBoundingClientRect();
    setTip({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      gate: g.id,
      status: g.status,
      flight: g.flight || "-",
      capacity: g.capacity ?? "-",
    });
  };

  return (
    <div className="terminal-map">
      <svg ref={svgRef} className="terminal-svg" viewBox="0 0 800 420">
        {/* background */}
        <defs>
          <linearGradient id="tm-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
          </linearGradient>
        </defs>

        {/* central terminal */}
        <rect
          x={layout.terminal.x}
          y={layout.terminal.y}
          rx={layout.terminal.r}
          ry={layout.terminal.r}
          width={layout.terminal.w}
          height={layout.terminal.h}
          fill="url(#tm-grad)"
          stroke="rgba(255,255,255,0.25)"
        />
        <text x={layout.terminal.x + layout.terminal.w/2} y={layout.terminal.y + layout.terminal.h/2}
              className="tm-label" textAnchor="middle">MAIN TERMINAL</text>

        {/* concourse bars */}
        {[layout.A, layout.B, layout.C].map((c, i) => (
          <g key={i}>
            <rect
              x={c.x} y={c.y} width={c.w} height={c.h}
              rx="10" ry="10"
              fill="url(#tm-grad)"
              stroke="rgba(255,255,255,0.22)"
            />
            <text x={c.x + c.w/2} y={c.y + c.h/2 + 4} className="tm-label" textAnchor="middle">
              {c.label}
            </text>
            {/* connector to terminal */}
            <line
              x1={c.x + c.w/2}
              y1={c.y + c.h}
              x2={layout.terminal.x + layout.terminal.w/2}
              y2={layout.terminal.y}
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </g>
        ))}

        {/* gates */}
        {allGates.map((g) => {
          const colors = colorFor(g.id);
          return (
            <g key={g.id}
               className="gate-node"
               onMouseMove={(e) => handleEnter(e, g.id)}
               onMouseLeave={() => setTip(null)}>
              <circle cx={g.cx} cy={g.cy} r="8" fill={colors.fill} stroke={colors.stroke} />
              <text x={g.cx} y={g.cy - 12} textAnchor="middle" className="gate-id">{g.id}</text>
            </g>
          );
        })}

        {/* legend */}
        <g transform="translate(600,18)">
          <rect x="0" y="0" width="180" height="60" rx="10" fill="url(#tm-grad)" stroke="rgba(255,255,255,0.22)"/>
          <circle cx="18" cy="20" r="6" fill="#62d29a" /><text x="34" y="24" className="legend-text">Available</text>
          <circle cx="18" cy="42" r="6" fill="#ff7b72" /><text x="34" y="46" className="legend-text">Occupied</text>
        </g>
      </svg>

      {/* tooltip */}
      {tip && (
        <div className="tm-tooltip" style={{ left: tip.x, top: tip.y }}>
          <div className="tt-title">Gate {tip.gate}</div>
          <div className="tt-row"><span>Status</span><b>{tip.status}</b></div>
          <div className="tt-row"><span>Flight</span><b>{tip.flight}</b></div>
          <div className="tt-row"><span>Capacity</span><b>{tip.capacity}</b></div>
        </div>
      )}
    </div>
  );
}
