import React from "react";
import "./Avatar.css";

export default function Avatar({ name = "", color = "#6ea8fe", size = 36 }) {
  const initials = name.split(" ").map(p => p[0]).slice(0,2).join("").toUpperCase();
  const style = { width: size, height: size, background: color };
  return (
    <div className="avatar" style={style} title={name}>
      {initials || "?"}
    </div>
  );
}
