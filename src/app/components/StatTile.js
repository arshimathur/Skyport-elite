import React from "react";
import "./StatTile.css";

export default function StatTile({ icon, label, value, sub }) {
  return (
    <div className="tile tile--kpi">
      <div className="tile__icon">{icon}</div>
      <div className="tile__nums">
        <div className="tile__value">{value}</div>
        <div className="tile__label">{label}</div>
        {sub && <div className="tile__sub">{sub}</div>}
      </div>
    </div>
  );
}
