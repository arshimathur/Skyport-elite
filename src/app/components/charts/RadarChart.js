import React from "react";
import "./charts.css";

/** props: axes: ["ATC","Security",...], values: [80,65,...] 0-100 */
export default function RadarChart({ axes = [], values = [], stroke = "#4db8ff", fill = "#4db8ff" }) {
  const size = 260, cx = 130, cy = 130, r = 90;
  const n = axes.length || values.length || 3;

  const angle = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (val, i) => {
    const rr = r * (val / 100);
    return [cx + rr * Math.cos(angle(i)), cy + rr * Math.sin(angle(i))];
  };

  const ring = (rad) => {
    const pts = Array.from({length:n}, (_,i)=>[cx + rad*Math.cos(angle(i)), cy + rad*Math.sin(angle(i))]);
    return "M" + pts.map((p,i)=>`${p[0]},${p[1]}`).join(" L ") + " Z";
    };

  const poly = "M" + values.map((v,i)=>point(v,i).join(",")).join(" L ") + " Z";

  return (
    <div className="chart-wrap" style={{ height: 220 }}>
      <svg className="chart-svg" viewBox={`0 0 ${size} ${size}`}>
        {/* grid rings */}
        {[0.25,0.5,0.75,1].map((f,i)=>(
          <path key={i} d={ring(r*f)} fill="none" stroke="rgba(255,255,255,0.12)" />
        ))}
        {/* axes lines + labels */}
        {Array.from({length:n}, (_,i)=>(
          <g key={i}>
            <line x1={cx} y1={cy} x2={cx + r*Math.cos(angle(i))} y2={cy + r*Math.sin(angle(i))} stroke="rgba(255,255,255,0.12)" />
            <text x={cx + (r+16)*Math.cos(angle(i))} y={cy + (r+16)*Math.sin(angle(i))} textAnchor="middle" className="chart-title">
              {axes[i]}
            </text>
          </g>
        ))}
        {/* polygon */}
        <path d={poly} fill={fill} opacity=".15" />
        <path d={poly} stroke={stroke} fill="none" strokeWidth="2.5" />
      </svg>
    </div>
  );
}
