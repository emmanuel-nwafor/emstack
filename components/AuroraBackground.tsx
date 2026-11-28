"use client";

import React from "react";

export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      style={{ background: "#030508" }}
    >
      <div className="absolute inset-0">
        <div
          className="absolute rounded-full animate-aurora-1 will-change-transform"
          style={{
            top: "5%",
            left: "28%",
            width: "720px",
            height: "520px",
            background: "#0d4a4a",
            opacity: 0.3,
            filter: "blur(130px)",
          }}
        />
        <div
          className="absolute rounded-full animate-aurora-2 will-change-transform"
          style={{
            top: "12%",
            right: "18%",
            width: "620px",
            height: "420px",
            background: "#0a3d4f",
            opacity: 0.25,
            filter: "blur(120px)",
          }}
        />
        <div
          className="absolute rounded-full animate-aurora-pulse will-change-transform"
          style={{
            top: "15%",
            left: "5%",
            width: "580px",
            height: "400px",
            background: "#2d1060",
            filter: "blur(140px)",
          }}
        />
        <div
          className="absolute rounded-full animate-aurora-4 will-change-transform"
          style={{
            top: "2%",
            left: "42%",
            width: "520px",
            height: "400px",
            background: "#0b4038",
            opacity: 0.2,
            filter: "blur(115px)",
          }}
        />
        <div
          className="absolute rounded-full animate-aurora-pulse will-change-transform"
          style={{
            top: "28%",
            right: "8%",
            width: "480px",
            height: "360px",
            background: "#3b1080",
            filter: "blur(130px)",
            animationDelay: "-7s",
          }}
        />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(3,5,8,0.25) 0%, transparent 25%, transparent 65%, rgba(3,5,8,0.75) 100%)",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.16,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "140px 140px",
          mixBlendMode: "screen",
          filter: "contrast(200%)",
        }}
      />
    </div>
  );
}
