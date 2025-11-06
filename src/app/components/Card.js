import React from "react";
import "./Card.css";

export default function Card({ title, right, children, className = "" }) {
  return (
    <div className={`card ${className}`}>
      {(title || right) && (
        <div className="card__head">
          <h3 className="card__title">{title}</h3>
          <div className="card__right">{right}</div>
        </div>
      )}
      <div className="card__body">{children}</div>
    </div>
  );
}
