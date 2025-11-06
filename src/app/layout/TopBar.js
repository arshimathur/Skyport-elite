import React from "react";
import "./TopBar.css";

export default function TopBar() {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand__icon">✈️</span>
        <div className="brand__text">
          <div className="brand__title">SkyPort Elite</div>
          <div className="brand__subtitle">Advanced Airport Management System</div>
        </div>
      </div>

      <div className="system">
        <span className="dot" /> SYSTEM ONLINE
      </div>

      <div className="widgets">
        <div className="widget">☀️ 22°C <span className="muted">Clear Sky</span></div>
        <div className="widget">🕒 <span className="muted">Local Time</span></div>
        <div className="widget radar">RADAR</div>
      </div>
    </header>
  );
}
