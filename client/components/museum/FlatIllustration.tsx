import type { CSSProperties } from "react";
import type { ArtifactKind } from "@/data/artifacts";

const stroke = "hsl(158 64% 52%)";
const accent = "hsl(213 94% 68%)";
const muted = "hsl(240 5% 65%)";

const drawings: Record<ArtifactKind, JSX.Element> = {
  sailboat: (
    <>
      <path d="M120 190 H290 L265 225 H148 Z" fill="none" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      <line x1="200" y1="190" x2="200" y2="70" stroke={muted} strokeWidth="4" />
      <path d="M205 80 L205 180 L265 180 Z" fill="hsl(0 0% 100% / 0.12)" stroke={accent} strokeWidth="3" />
      <path d="M190 80 L190 180 L128 180 Z" fill="hsl(0 0% 100% / 0.06)" stroke={accent} strokeWidth="3" />
      <path d="M60 240 Q100 228 140 240 T220 240 T300 240 T380 240" fill="none" stroke={accent} strokeWidth="2" opacity="0.6" />
    </>
  ),
  compass: (
    <>
      <circle cx="200" cy="150" r="100" fill="none" stroke={stroke} strokeWidth="4" />
      <circle cx="200" cy="150" r="78" fill="none" stroke={muted} strokeWidth="2" />
      {Array.from({ length: 16 }, (_, i) => {
        const angle = (i * Math.PI) / 8;
        const inner = i % 4 === 0 ? 62 : 84;
        return (
          <line
            key={i}
            x1={200 + Math.cos(angle) * 100}
            y1={150 + Math.sin(angle) * 100}
            x2={200 + Math.cos(angle) * inner}
            y2={150 + Math.sin(angle) * inner}
            stroke={muted}
            strokeWidth="2"
          />
        );
      })}
      <polygon points="200,70 210,150 200,230 190,150" fill={accent} />
      <polygon points="130,150 200,140 270,150 200,160" fill="hsl(0 0% 100% / 0.25)" />
    </>
  ),
  sextant: (
    <>
      <path d="M110 230 A130 130 0 0 1 290 230" fill="none" stroke={stroke} strokeWidth="6" />
      <line x1="200" y1="230" x2="250" y2="120" stroke={muted} strokeWidth="5" />
      <circle cx="200" cy="230" r="10" fill={accent} />
      <line x1="200" y1="230" x2="90" y2="150" stroke={accent} strokeWidth="2" strokeDasharray="6 6" />
      <rect x="250" y="112" width="26" height="16" fill="none" stroke={muted} strokeWidth="2" transform="rotate(20 263 120)" />
    </>
  ),
  marker: (
    <>
      <rect x="130" y="235" width="140" height="22" fill="hsl(240 6% 15%)" stroke={muted} strokeWidth="2" />
      <polygon points="165,235 235,235 255,70 145,70" fill="hsl(240 6% 22%)" stroke={stroke} strokeWidth="3" />
      <rect x="150" y="150" width="100" height="18" fill={accent} />
      <path d="M60 255 Q100 245 140 255 T220 255 T300 255 T380 255" fill="none" stroke={accent} strokeWidth="2" opacity="0.6" />
    </>
  ),
  chart: (
    <>
      {Array.from({ length: 7 }, (_, i) => (
        <line key={`v${i}`} x1={60 + i * 50} y1="50" x2={60 + i * 50} y2="250" stroke={muted} strokeOpacity="0.25" />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <line key={`h${i}`} x1="60" y1={50 + i * 50} x2="340" y2={50 + i * 50} stroke={muted} strokeOpacity="0.25" />
      ))}
      <path d="M60 200 C110 170 130 120 180 130 S260 190 340 90" fill="none" stroke={stroke} strokeWidth="4" />
      <path d="M60 240 C120 230 200 240 340 215" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="8 6" />
      <circle cx="310" cy="70" r="16" fill="none" stroke={muted} strokeWidth="2" />
      <polygon points="310,50 314,70 310,90 306,70" fill={accent} />
    </>
  ),
  document: (
    <>
      <rect x="110" y="40" width="180" height="220" rx="6" fill="hsl(240 6% 15%)" stroke={muted} strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1="135" y1={80 + i * 20} x2={i % 3 === 2 ? 220 : 265} y2={80 + i * 20} stroke={muted} strokeWidth="3" strokeLinecap="round" />
      ))}
      <circle cx="265" cy="225" r="16" fill="none" stroke={stroke} strokeWidth="3" />
    </>
  ),
};

export default function FlatIllustration({
  kind,
  className = "",
  style,
}: {
  kind: ArtifactKind;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 400 300" className={className} style={style} role="img" aria-label="Minh họa 2D của hiện vật">
      <rect width="400" height="300" fill="hsl(215 28% 17%)" />
      <rect width="400" height="300" fill="url(#dots)" />
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="hsl(240 5% 65% / 0.25)" />
        </pattern>
      </defs>
      {drawings[kind]}
    </svg>
  );
}
