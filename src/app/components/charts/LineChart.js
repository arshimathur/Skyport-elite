import React, { useMemo, useRef, useState } from "react";
import "./charts.css";

/**
 * props:
 *  data: [{x: "Jan", y: 120}, ...]
 *  stroke: "#4db8ff"
 */
export default function LineChart({ data = [], stroke = "#4db8ff", fill = "#4db8ff" }) {
  const ref = useRef(null);
  const [tip, setTip] = useState(null);

  const { points, path, areaPath, minY, maxY, labels } = useMemo(() => {
    if (!data.length) return { points: [], path: "", areaPath: "", minY: 0, maxY: 1, labels: [] };
    const w = 600, h = 200, pad = 30, innerW = w - pad * 2, innerH = h - pad * 2;

    const ys = data.map(d => d.y);
    let min = Math.min(...ys), max = Math.max(...ys);
    if (min === max) { min -= 1; max += 1; }
    const scaleX = (i) => pad + (i / (data.length - 1)) * innerW;
    const scaleY = (v) => pad + innerH - ((v - min) / (max - min)) * innerH;

    const pts = data.map((d, i) => [scaleX(i), scaleY(d.y)]);
    const p = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
    const a = `M${pts[0][0]},${h - pad} L ${p.replace(/^M/, "")} L${pts[pts.length-1][0]},${h - pad} Z`;

    return { points: pts, path: p, areaPath: a, minY: min, maxY: max, labels: data.map(d=>d.x) };
  }, [data]);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    // find nearest point by x
    let idx = 0, best = Infinity;
    points.forEach((p, i) => {
      const d = Math.abs(p[0] - x);
      if (d < best) { best = d; idx = i; }
    });
    const p = points[idx];
    setTip({ x: p[0], y: p[1], label: labels[idx], value: data[idx].y });
  };

  return (
    <div className="chart-wrap" onMouseMove={onMove} onMouseLeave={()=>setTip(null)}>
      <svg className="chart-svg" viewBox="0 0 600 200" ref={ref}>
        {/* grid */}
        <g className="chart-grid">
          {[0,1,2,3,4].map(i => {
            const y = 30 + i * ((200-60)/4);
            return <line key={i} x1="30" y1={y} x2="570" y2={y} />;
          })}
        </g>

        {/* axes */}
        <line className="chart-axis" x1="30" y1="170" x2="570" y2="170" />
        <line className="chart-axis" x1="30" y1="30"  x2="30"  y2="170" />

        {/* area + line */}
        <path d={areaPath} className="chart-area" fill={fill} />
        <path d={path} className="chart-line" stroke={stroke} />

        {/* dots and labels */}
        {points.map((p,i)=>(
          <g key={i}>
            <circle className="chart-dot" cx={p[0]} cy={p[1]} fill={stroke} />
            <text x={p[0]} y="186" textAnchor="middle" className="chart-title">{labels[i]}</text>
          </g>
        ))}
      </svg>
      {tip && (
        <div className="tooltip" style={{ left: tip.x, top: tip.y }}>
          {tip.label}: {tip.value}
        </div>
      )}
    </div>
  );
}
