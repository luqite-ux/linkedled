import type { CSSProperties } from 'react'

interface HeroOpticalOverlayProps {
  slideIndex: number
}

function packetStyle(dur: string, delay: string, start: number, end: number): CSSProperties {
  return {
    ['--dur' as string]: dur,
    ['--delay' as string]: delay,
    ['--dash-start' as string]: String(start),
    ['--dash-end' as string]: String(end),
  }
}

// Micro-LED starlight matrix aligned pixel-accurately inside Banner 3's vertical optoelectronic glass panel (x: 918..954, y: 192..374)
const GLASS_PIXELS: Array<{ cx: number; cy: number; fill: string; dur: string; delay: string }> = []
for (let r = 0; r < 11; r += 1) {
  for (let c = 0; c < 4; c += 1) {
    const cx = 920 + c * 10.5
    const cy = 194 + r * 17.6
    const palette = ['#fef3c7', '#6ee7b7', '#e0f2fe', '#fcd34d']
    GLASS_PIXELS.push({
      cx,
      cy,
      fill: palette[(r * 3 + c) % palette.length],
      dur: `${2.1 + ((r + c * 2) % 5) * 0.45}s`,
      delay: `${((r * 0.27 + c * 0.51) % 2.4).toFixed(2)}s`,
    })
  }
}

export function HeroOpticalOverlay({ slideIndex }: HeroOpticalOverlayProps) {
  if (slideIndex === 0) {
    // Banner 1 (3840x1600 -> 1200x500): Pixel-verified architectural LED strips on the Kunshan plant facade
    return (
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
      >
        <defs>
          <filter id="ledBloom1" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="archBeamEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="45%" stopColor="#6ee7b7" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="archBeamVert" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="50%" stopColor="#a7f3d0" stopOpacity="1" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g fill="none" strokeLinecap="round" filter="url(#ledBloom1)">
          {/* 1. Main Mid-Floor Glowing Architectural Cornice (pixel-verified: (773,195) -> (1119,44) -> (1200,85)) */}
          <path
            d="M 773 195 L 1119 44 L 1200 85"
            stroke="url(#archBeamEmerald)"
            strokeWidth="2.8"
            strokeDasharray="96 760"
            className="led-packet"
            style={packetStyle('4.4s', '0s', 600, -140)}
          />
          {/* 2. Entrance Canopy Linear Perimeter (pixel-verified: (740,289) -> (1120,200) -> (1200,220)) */}
          <path
            d="M 740 289 L 1120 200 L 1200 220"
            stroke="url(#archBeamEmerald)"
            strokeWidth="2.8"
            strokeDasharray="108 780"
            className="led-packet"
            style={packetStyle('4.8s', '0.8s', 620, -150)}
          />
          {/* 3. Glowing Emerald Facade Vertical Columns (strictly bounded between canopy & ground) */}
          <path
            d="M 1041 245 L 1041 412"
            stroke="url(#archBeamVert)"
            strokeWidth="3.0"
            strokeDasharray="48 280"
            className="led-packet"
            style={packetStyle('3.2s', '0.5s', 210, -80)}
          />
          <path
            d="M 1096 234 L 1096 415"
            stroke="url(#archBeamVert)"
            strokeWidth="3.2"
            strokeDasharray="52 280"
            className="led-packet"
            style={packetStyle('3.6s', '1.6s', 220, -80)}
          />
        </g>
      </svg>
    )
  }

  if (slideIndex === 2) {
    // Banner 3 (3840x1600 -> 1200x500): Pixel-verified RGB neon frame, emerald arch & optoelectronic glass pixels
    return (
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
      >
        <defs>
          <filter id="ledBloom3" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="neonEmerald" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="50%" stopColor="#6ee7b7" stopOpacity="1" />
            <stop offset="75%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="neonFrameRgb" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="45%" stopColor="#e879f9" stopOpacity="1" />
            <stop offset="75%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g fill="none" strokeLinecap="round" filter="url(#ledBloom3)">
          {/* 1. Outer Rectangular Neon Frame (pixel-verified: (712,352) -> (712,117) -> (1076,76) -> (1076,386)) */}
          <path
            d="M 712 352 L 712 117 L 1076 76 L 1076 386"
            stroke="url(#neonFrameRgb)"
            strokeWidth="3.4"
            strokeDasharray="125 1150"
            className="led-packet"
            style={packetStyle('5.2s', '0.2s', 980, -170)}
          />
          {/* 2. Emerald Curved Silicone Neon Arch (pixel-verified smooth curve) */}
          <path
            d="M 780 346 C 798 242 854 142 952 124"
            stroke="url(#neonEmerald)"
            strokeWidth="3.8"
            strokeDasharray="78 480"
            className="led-packet"
            style={packetStyle('3.4s', '0.6s', 380, -110)}
          />
        </g>

        {/* 3. Twinkling Micro-LED Starlight Dots strictly inside the Optoelectronic Glass Panel */}
        <g filter="url(#ledBloom3)">
          {GLASS_PIXELS.map((px, idx) => (
            <circle
              key={idx}
              cx={px.cx}
              cy={px.cy}
              r="1.8"
              fill={px.fill}
              className="led-pixel-node"
              style={{
                ['--dur' as string]: px.dur,
                ['--delay' as string]: px.delay,
              }}
            />
          ))}
        </g>
      </svg>
    )
  }

  // Banner 2 (Factory workshop interior): Keep crisp & natural without synthetic overlay lines
  return null
}
