import React from "react";

export default function Carousel({ slides = [] }) {
  const first = slides[0] || { title: "Fresh Produce", subtitle: "Direct from farmers" };

  return (
    <div
      className="carousel card"
      style={{
       // background: "rgba(255, 255, 255, 0.55)", // soft pale background
        borderRadius: "12px",
        padding: "18px 20px",
        textAlign: "center",
        maxWidth: "500px",
        margin: "20px auto",
        backdropFilter: "blur(4px)", // subtle frosted look
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      <div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            fontFamily: "'Poppins', sans-serif",
            letterSpacing: "1px",
            color: "#1b4332",
            textShadow: "1px 1px 2px rgba(0, 0, 0, 0.15)",
          }}
        >
          {first.title}
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: "1rem",
            fontWeight: 400,
            fontFamily: "'Poppins', sans-serif",
            color: "#333",
            letterSpacing: "0.3px",
          }}
          className="small"
        >
          {first.subtitle}
        </div>
      </div>
    </div>
  );
}
