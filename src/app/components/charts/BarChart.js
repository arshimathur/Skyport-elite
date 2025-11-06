import React from "react";
import "./charts.css";

/** props: data: [{x:"Q1", y:14}, ...], color */
export default function BarChart({ data = [], color = "#a37bff" }) {
  const w = 600, h = 200, pad = 30, innerW = w - pad * 2, innerH = h - pad * 2;
  const max = Math.max(1, ...data.map(d => d.y));
  const bw = innerW / data.length * 0.6;

  return (
    <div className="chart-wrap">
      <svg className="chart-svg" viewBox={`0 0 ${w} ${h}`}>
        {/* axes */}
        <line className="chart-axis" x1={pad} y1={h-pad} x2={w-pad} y2={h-pad} />
        <line className="chart-axis" x1={pad} y1={pad} x2={pad} y2={h-pad} />
        {/* bars */}
        {data.map((d, i) => {
          const x = pad + (i + 0.2) * (innerW / data.length);
          const bh = (d.y / max) * innerH;
          const y = h - pad - bh;
          return (
            <g key={i}>
              <rect x={x} y={y} width={bw} height={bh} rx="6" fill={color} opacity="0.9" />
              <text x={x + bw/2} y={h - 6} textAnchor="middle" className="chart-title">{d.x}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
