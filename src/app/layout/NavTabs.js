import React from "react";
import { NavLink } from "react-router-dom";
import "./NavTabs.css";

const tabs = [
  { path: "/dashboard", label: "Command Center" },
  { path: "/flight-ops", label: "Flight Ops" },
  { path: "/gate-control", label: "Gate Control" },
  { path: "/passenger-hub", label: "Passenger Hub" },
  { path: "/crew-management", label: "Crew Management" },
  { path: "/analytics", label: "Analytics" }
];

export default function NavTabs() {
  return (
    <nav className="navtabs">
      <div className="nav__inner">
        {tabs.map(t => (
          <NavLink
            key={t.path}
            to={t.path}
            className={({ isActive }) => `tab ${isActive ? "active" : ""}`}
            end
          >
            {t.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
