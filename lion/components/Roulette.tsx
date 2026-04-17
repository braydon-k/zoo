"use client";

import { useMemo } from "react";
import { SEGMENT_COLORS, type Segment } from "@/lib/types";

interface RouletteProps {
  segments: Segment[];
  rotation: number;
  isSpinning: boolean;
  spinDurationMs: number;
}

const SIZE = 400;
const CENTER = SIZE / 2;
const RADIUS = 180;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeSegment(startAngle: number, endAngle: number) {
  const startPt = polarToCartesian(CENTER, CENTER, RADIUS, startAngle);
  const endPt = polarToCartesian(CENTER, CENTER, RADIUS, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return [
    `M ${CENTER} ${CENTER}`,
    `L ${startPt.x} ${startPt.y}`,
    `A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${endPt.x} ${endPt.y}`,
    "Z",
  ].join(" ");
}

export default function Roulette({
  segments,
  rotation,
  isSpinning,
  spinDurationMs,
}: RouletteProps) {
  const slices = useMemo(() => {
    const n = segments.length;
    const step = 360 / n;
    return segments.map((seg, i) => {
      const midAngle = i * step;
      const startAngle = midAngle - step / 2;
      const endAngle = midAngle + step / 2;
      const textPos = polarToCartesian(CENTER, CENTER, RADIUS * 0.62, midAngle);
      return {
        id: seg.id,
        label: seg.label,
        path: describeSegment(startAngle, endAngle),
        color: SEGMENT_COLORS[i % SEGMENT_COLORS.length],
        textX: textPos.x,
        textY: textPos.y,
        textRotation: midAngle,
      };
    });
  }, [segments]);

  return (
    <div
      className="relative"
      style={{ width: SIZE, height: SIZE }}
      data-testid="roulette"
    >
      <div className="absolute left-1/2 -translate-x-1/2 -top-1 z-20 pointer-events-none">
        <div className="relative">
          <div
            className="w-0 h-0"
            style={{
              borderLeft: "20px solid transparent",
              borderRight: "20px solid transparent",
              borderTop: "36px solid #E11D48",
              filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))",
            }}
          />
        </div>
      </div>

      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning
            ? `transform ${spinDurationMs}ms cubic-bezier(0.17, 0.67, 0.2, 0.99)`
            : "none",
          filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.3))",
        }}
      >
        <defs>
          <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F3E8FF" />
          </radialGradient>
        </defs>

        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS + 10}
          fill="#FFF8F0"
          stroke="#D4AF37"
          strokeWidth="6"
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS + 4}
          fill="none"
          stroke="#FDE68A"
          strokeWidth="2"
        />

        {slices.map((slice) => (
          <g key={slice.id}>
            <path
              d={slice.path}
              fill={slice.color}
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <text
              x={slice.textX}
              y={slice.textY}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="22"
              fontWeight="800"
              stroke="rgba(0,0,0,0.35)"
              strokeWidth="0.6"
              paintOrder="stroke"
              transform={`rotate(${slice.textRotation}, ${slice.textX}, ${slice.textY})`}
            >
              {slice.label}
            </text>
          </g>
        ))}

        <circle
          cx={CENTER}
          cy={CENTER}
          r={34}
          fill="url(#centerGrad)"
          stroke="#D4AF37"
          strokeWidth="4"
        />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={10}
          fill="#D4AF37"
        />
      </svg>
    </div>
  );
}
