"use client";

import { cn } from "@/lib/utils/cn";

interface DarCareLogoProps {
  className?: string;
  width?: number;
}

export default function DarCareLogo({
  className,
  width = 140,
}: DarCareLogoProps) {
  const height = (width / 400) * 200;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 200"
      width={width}
      height={height}
      className={cn(className)}
      aria-label="DarCare logo"
      role="img"
    >
      <defs>
        <linearGradient id="darGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#1E40AF", stopOpacity: 1 }} />
          <stop
            offset="100%"
            style={{ stopColor: "#3B82F6", stopOpacity: 1 }}
          />
        </linearGradient>
        <linearGradient id="darAccent" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: "#F59E0B", stopOpacity: 1 }} />
          <stop
            offset="100%"
            style={{ stopColor: "#FBBF24", stopOpacity: 1 }}
          />
        </linearGradient>
        <filter id="shadow2" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="3"
            floodColor="#1E40AF"
            floodOpacity="0.2"
          />
        </filter>
      </defs>

      {/* Background */}
      <rect width="400" height="200" rx="16" fill="#1E40AF" />

      {/* Icon: House with heartbeat pulse */}
      <g transform="translate(40, 40)" filter="url(#shadow2)">
        {/* House body */}
        <rect
          x="12"
          y="50"
          width="76"
          height="55"
          rx="6"
          fill="white"
          opacity="0.1"
        />
        <rect
          x="12"
          y="50"
          width="76"
          height="55"
          rx="6"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
        />

        {/* Roof */}
        <path
          d="M5,55 L50,15 L95,55"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Heart shape inside house */}
        <path
          d="M50,65 C50,58 44,53 38,53 C32,53 26,58 26,65 C26,78 50,92 50,92 C50,92 74,78 74,65 C74,58 68,53 62,53 C56,53 50,58 50,65 Z"
          fill="white"
          opacity="0.1"
        />
        <path
          d="M50,65 C50,58 44,53 38,53 C32,53 26,58 26,65 C26,78 50,92 50,92 C50,92 74,78 74,65 C74,58 68,53 62,53 C56,53 50,58 50,65 Z"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
        />

        {/* Pulse/ECG line */}
        <polyline
          points="-15,72 0,72 8,72 30,72 38,72 42,60 48,84 53,68 57,78 60,72 70,72 88,72 100,72 112,72"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Wordmark */}
      <text
        x="155"
        y="93"
        fontFamily="'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
        fontSize="48"
        fontWeight="700"
        letterSpacing="-1"
      >
        <tspan fill="white">Dar</tspan>
        <tspan fill="#FBBF24">Care</tspan>
      </text>

      {/* Arabic subtitle */}
      <text
        x="155"
        y="122"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontSize="18"
        fill="white"
        fontWeight="500"
        opacity="0.8"
        letterSpacing="1"
      >
        {"دار كير"}
      </text>

      {/* Tagline */}
      <text
        x="155"
        y="148"
        fontFamily="'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
        fontSize="13"
        fill="white"
        fontWeight="400"
        opacity="0.5"
        letterSpacing="2"
      >
        HOME IS WHERE CARE LIVES
      </text>

      {/* Accent line */}
      <rect x="155" y="128" width="45" height="3" rx="1.5" fill="#FBBF24" />
    </svg>
  );
}
