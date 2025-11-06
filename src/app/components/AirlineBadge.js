import React from "react";
import "./AirlineBadge.css";

// brand colors (approx)
const BRANDS = {
  "air india":   { color: "#E91D2B", code: "AI" },
  "indigo":      { color: "#2A5BD7", code: "6E" },
  "vistara":     { color: "#5B2C6F", code: "UK" },
  "spicejet":    { color: "#D81B60", code: "SG" },
};

function getBrand(airline = "") {
  const key = airline.trim().toLowerCase();
  return BRANDS[key] || { color: "#6c87b5", code: airline.slice(0,2).toUpperCase() || "XX" };
}

export default function AirlineBadge({ name = "" }) {
  const { color, code } = getBrand(name);

  return (
    <div className="airline-badge">
      <svg
        className="airline-logo"
        viewBox="0 0 28 28"
        aria-hidden="true"
      >
        {/* circle background */}
        <circle cx="14" cy="14" r="12" fill={color} opacity="0.92" />
        {/* simple "wing" accent */}
        <path d="M6 16 C12 14, 16 10, 22 9 L20 12 C16 13, 12 16, 8 18 Z" fill="rgba(255,255,255,0.8)" />
        {/* tail */}
        <path d="M18 7 L22 9 L20 12 L16 10 Z" fill="rgba(255,255,255,0.9)" />
      </svg>
      <div className="airline-text">
        <div className="airline-name">{name}</div>
        <div className="airline-code">{code}</div>
      </div>
    </div>
  );
}
