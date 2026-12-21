import React from 'react';
import type { ArtVariant } from '@/src/config/media';

interface ArtCompositionProps {
  variant: ArtVariant;
  className?: string;
}

export function ArtComposition({ variant, className = '' }: ArtCompositionProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-full w-full overflow-hidden bg-[#1F1A16] ${className}`}
    >
      {variant === 'brick-course' && <BrickCourseArt />}
      {variant === 'arch-field' && <ArchFieldArt />}
      {variant === 'villa-elevation' && <VillaElevationArt />}
      {variant === 'blueprint-grid' && <BlueprintGridArt />}
      {variant === 'lattice' && <LatticeArt />}
      {variant === 'plan' && <PlanArt />}
    </div>
  );
}

function BrickCourseArt() {
  const rows = 10;
  const cols = 6;
  const bw = 92;
  const bh = 38;
  const gap = 8;

  return (
    <svg viewBox="0 0 600 480" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="480" fill="#1F1A16" />
      <g opacity="0.92">
        {Array.from({ length: rows }).map((_, r) => {
          const offset = r % 2 === 1 ? -(bw + gap) / 2 : 0;
          return Array.from({ length: cols + 1 }).map((__, c) => {
            const x = offset + c * (bw + gap);
            const y = r * (bh + gap) + 12;
            const tone =
              (r + c) % 5 === 0
                ? '#C2491D'
                : (r * 3 + c) % 7 === 0
                ? '#8E3315'
                : (r + c * 2) % 4 === 0
                ? '#2B241E'
                : '#3D332B';
            return (
              <rect
                key={`${r}-${c}`}
                x={x}
                y={y}
                width={bw}
                height={bh}
                rx="3"
                fill={tone}
                stroke="rgba(243,234,221,0.08)"
                strokeWidth="1"
              />
            );
          });
        })}
      </g>
    </svg>
  );
}

function ArchFieldArt() {
  return (
    <svg viewBox="0 0 600 480" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="480" fill="#1F1A16" />
      <path d="M90 480V220a210 210 0 0 1 420 0v260" fill="none" stroke="rgba(243,234,221,0.12)" strokeWidth="1.5" />
      <path d="M140 480V235a160 160 0 0 1 320 0v245" fill="none" stroke="rgba(232,132,92,0.35)" strokeWidth="1.5" />
      <path d="M190 480V250a110 110 0 0 1 220 0v230" fill="#2B241E" stroke="rgba(243,234,221,0.16)" strokeWidth="1.5" />
      <path d="M235 480V270a65 65 0 0 1 130 0v210" fill="#C2491D" opacity="0.88" />
      <line x1="0" y1="360" x2="600" y2="360" stroke="rgba(243,234,221,0.12)" strokeWidth="1" />
      <line x1="300" y1="0" x2="300" y2="480" stroke="rgba(243,234,221,0.08)" strokeWidth="1" strokeDasharray="4 6" />
    </svg>
  );
}

function VillaElevationArt() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="400" fill="#1F1A16" />
      <g stroke="rgba(243,234,221,0.14)" strokeWidth="1">
        <line x1="40" y1="320" x2="600" y2="320" />
        <line x1="40" y1="220" x2="600" y2="220" strokeDasharray="3 5" />
        <line x1="40" y1="120" x2="600" y2="120" strokeDasharray="3 5" />
      </g>
      <rect x="96" y="130" width="290" height="190" fill="#2B241E" stroke="rgba(243,234,221,0.45)" strokeWidth="1.5" />
      <rect x="136" y="96" width="210" height="34" fill="none" stroke="rgba(232,132,92,0.7)" strokeWidth="1.5" />
      <path d="M160 320v-76a32 32 0 0 1 64 0v76" fill="#C2491D" opacity="0.9" />
      <rect x="260" y="160" width="90" height="44" fill="none" stroke="#F3EADD" strokeWidth="1.2" opacity="0.6" />
      <rect x="386" y="200" width="154" height="120" fill="#2B241E" stroke="rgba(243,234,221,0.4)" strokeWidth="1.5" />
      <rect x="420" y="232" width="84" height="52" fill="none" stroke="#E8845C" strokeWidth="1.2" opacity="0.8" />
      <line x1="60" y1="320" x2="580" y2="320" stroke="#E8845C" strokeWidth="2" />
      <rect x="84" y="64" width="6" height="6" fill="#C2491D" />
    </svg>
  );
}

function BlueprintGridArt() {
  return (
    <svg viewBox="0 0 600 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="bpGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(243,234,221,0.09)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="600" height="450" fill="#1F1A16" />
      <rect width="600" height="450" fill="url(#bpGrid)" />
      <rect x="80" y="80" width="440" height="290" fill="none" stroke="rgba(243,234,221,0.45)" strokeWidth="1.5" />
      <rect x="120" y="120" width="180" height="210" fill="none" stroke="#E8845C" strokeWidth="1.5" />
      <circle cx="380" cy="225" r="76" fill="none" stroke="rgba(243,234,221,0.35)" strokeWidth="1.5" />
      <path d="M380 149 v152 M304 225 h152" stroke="rgba(232,132,92,0.45)" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="40" y1="80" x2="560" y2="80" stroke="rgba(243,234,221,0.16)" strokeWidth="1" />
      <rect x="514" y="364" width="12" height="12" fill="#C2491D" />
    </svg>
  );
}

function LatticeArt() {
  return (
    <svg viewBox="0 0 600 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="mashrabiya" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="rgba(232,132,92,0.28)" strokeWidth="1.2" />
          <circle cx="30" cy="30" r="9" fill="none" stroke="rgba(243,234,221,0.18)" strokeWidth="1" />
          <circle cx="30" cy="30" r="2.2" fill="#C2491D" />
        </pattern>
      </defs>
      <rect width="600" height="450" fill="#1F1A16" />
      <rect width="600" height="450" fill="url(#mashrabiya)" />
      <rect x="1" y="1" width="598" height="448" fill="none" stroke="rgba(243,234,221,0.12)" strokeWidth="2" />
    </svg>
  );
}

function PlanArt() {
  return (
    <svg viewBox="0 0 600 450" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="450" fill="#1F1A16" />
      <g fill="none" strokeWidth="1.5">
        <rect x="70" y="65" width="460" height="320" stroke="rgba(243,234,221,0.48)" />
        <line x1="250" y1="65" x2="250" y2="250" stroke="rgba(243,234,221,0.42)" />
        <line x1="250" y1="250" x2="530" y2="250" stroke="rgba(243,234,221,0.42)" />
        <line x1="390" y1="65" x2="390" y2="250" stroke="rgba(243,234,221,0.3)" strokeDasharray="5 5" />
        <path d="M250 180 a52 52 0 0 1 52 -52" stroke="#E8845C" />
        <line x1="250" y1="180" x2="250" y2="128" stroke="#E8845C" />
        <rect x="92" y="88" width="136" height="140" stroke="rgba(232,132,92,0.55)" fill="#2B241E" />
        <rect x="92" y="270" width="210" height="92" stroke="rgba(243,234,221,0.28)" />
        <rect x="328" y="270" width="180" height="92" stroke="rgba(243,234,221,0.28)" />
      </g>
      <rect x="110" y="106" width="10" height="10" fill="#C2491D" />
    </svg>
  );
}
