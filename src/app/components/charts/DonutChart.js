import React from "react";
import "./charts.css";

/** props: segments: [{label, value, color}] */
export default function DonutChart({ segments = [] }) {
  const size = 200, r = 70, c = 2 * Math.PI * r;
  const total = segments.reduce((a,b)=>a+b.value,0) || 1;

  let offset = 0;
  return (
    <div>
      <svg className="chart-svg" viewBox="0 0 200 200" style={{ width: "100%", height: 200 }}>
        <g transform="translate(100,100)">
          <circle r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="22" />
          {segments.map((s,i)=>{
            const frac = s.value/total;
            const len = c * frac;
            const dash = `${len} ${c-len}`;
            const circle = (
              <circle
                key={i}
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="22"
                strokeDasharray={dash}
                strokeDashoffset={-offset}
                transform="rotate(-90)"
              />
            );
            offset += len;
            return circle;
          })}
          <text textAnchor="middle" dy="6" fill="#e8efff" fontSize="18" fontWeight="700">{total}</text>
        </g>
      </svg>
      <div className="legend">
        {segments.map((s,i)=>(
          <span key={i}><i style={{background:s.color}} /> {s.label} ({s.value})</span>
        ))}
      </div>
    </div>
  );
}
