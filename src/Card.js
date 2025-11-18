import React from "react";

export default function Card({ card, flipped, onClick }) {
  return (
    <div className={`card ${flipped ? "flipped" : ""}`} onClick={onClick}>
      <div className="card-inner">
        <div className="card-front">❓</div>
        <div className="card-back">{card.symbol}</div>
      </div>
    </div>
  );
}
