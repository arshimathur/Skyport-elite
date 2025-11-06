import React from "react";
import "./StatusPill.css";

const map = {
  Departed: "green",
  Boarding: "amber",
  Scheduled: "blue",
  Delayed: "red",
  "On Time": "green",
  Cancelled: "red",
  Available: "green",
  Occupied: "red",
  Active: "green",
  Break: "amber",
};

export default function StatusPill({ text }) {
  const tone = map[text] || "blue";
  return <span className={`pill pill--${tone}`}>{text}</span>;
}
