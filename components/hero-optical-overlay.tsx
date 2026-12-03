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

// Micro-LED starlight matrix aligned precisely to Slide 3's vertical optoelectronic glass panel
const GLASS_PIXELS: Array<{ cx: number; cy: number; fill: string; dur: string; delay: string }> = []
for (let r = 0; r < 11; r += 1) {
  for (let c = 0; c < 4; c += 1) {
    const cx = 924 + c * 10
    const cy = 196 + r * 17.5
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
    // Slide 1: Photo-aligned DMX512 linear LED light packets traveling along the Kunshan building facade
    return (
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
      >
        <defs>
          <filter id="ledBloom1" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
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
          {/* 1. Roof Parapet Linear LED Strip */}
          <path
            d="M 565 138 L 1112 2 L 1200 48"
            stroke="url(#archBeamEmerald)"
            strokeWidth="3.2"
            strokeDasharray="115 900"
            className="led-packet"
            style={packetStyle('4.8s', '0s', 760, -160)}
          />
          {/* 2. Mid-Floor Architectural Cornice LED */}
          <path
            d="M 776 129 L 1114 50 L 1200 96"
            stroke="url(#archBeamEmerald)"
            strokeWidth="2.8"
            strokeDasharray="90 700"
            className="led-packet"
            style={packetStyle('4.2s', '1.1s', 560, -140)}
          />
          {/* 3. Entrance Canopy Linear Perimeter */}
          <path
            d="M 622 304 L 748 286 L 1126 225 L 1200 245"
            stroke="url(#archBeamEmerald)"
            strokeWidth="3.2"
            strokeDasharray="125 850"
            className="led-packet"
            style={packetStyle('5.0s', '0.5s', 720, -160)}
          />
          {/* 4. Glowing Emerald Facade Vertical Columns */}
          <path
            d="M 1048 250 L 1048 434"
            stroke="url(#archBeamVert)"
            strokeWidth="3.4"
            strokeDasharray="55 320"
            className="led-packet"
            style={packetStyle('3.2s', '0.8s', 240, -90)}
          />
          <path
            d="M 1098 242 L 1098 438"
            stroke="url(#archBeamVert)"
            strokeWidth="3.6"
            strokeDasharray="62 320"
            className="led-packet"
            style={packetStyle('3.6s', '1.7s', 250, -90)}
          />
          {/* 5. Driveway Linear Ground Light Trace */}
          <path
            d="M 665 436 Q 860 448 1200 472"
            stroke="url(#archBeamEmerald)"
            strokeWidth="2.6"
            strokeDasharray="105 760"
            className="led-packet"
            style={packetStyle('4.6s', '2.0s', 640, -150)}
          />
        </g>
      </svg>
    )
  }

  if (slideIndex === 1) {
    // Slide 2: Luminous extrusion flow pulses gliding along the actual Kunshan automated production lines
    return (
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
      >
        <defs>
          <filter id="ledBloom2" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="linePulse" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="50%" stopColor="#6ee7b7" stopOpacity="0.95" />
            <stop offset="78%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g fill="none" strokeLinecap="round" filter="url(#ledBloom2)">
          {/* Foreground automated extrusion conveyor rail */}
          <path
            d="M 42 500 L 560 232"
            stroke="url(#linePulse)"
            strokeWidth="3.2"
            strokeDasharray="110 820"
            className="led-packet"
            style={packetStyle('3.8s', '0s', 660, -150)}
          />
          <path
            d="M 105 500 L 575 246"
            stroke="url(#linePulse)"
            strokeWidth="2.2"
            strokeDasharray="85 780"
            className="led-packet"
            style={packetStyle('4.1s', '1.4s', 620, -130)}
          />
          {/* Parallel left silicone curing track */}
          <path
            d="M 0 392 L 435 256"
            stroke="url(#linePulse)"
            strokeWidth="2.8"
            strokeDasharray="92 680"
            className="led-packet"
            style={packetStyle('4.4s', '0.7s', 540, -130)}
          />
          {/* Upper strip feeding conveyor */}
          <path
            d="M 0 322 L 295 262"
            stroke="url(#linePulse)"
            strokeWidth="2.2"
            strokeDasharray="68 500"
            className="led-packet"
            style={packetStyle('3.6s', '1.9s', 380, -110)}
          />
        </g>
      </svg>
    )
  }

  // Slide 3: Real neon tube light-packets chasing along the RGB frame, emerald arch, S-wave neon + twinkling glass matrix
  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
    >
      <defs>
        <filter id="ledBloom3" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.4" result="blur" />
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
        <linearGradient id="neonWarmWave" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
          <stop offset="45%" stopColor="#fde047" stopOpacity="1" />
          <stop offset="75%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g fill="none" strokeLinecap="round" filter="url(#ledBloom3)">
        {/* 1. Outer Rectangular Neon Frame (Top + Right Edge) */}
        <path
          d="M 710 368 L 710 120 L 1082 74 L 1082 408"
          stroke="url(#neonFrameRgb)"
          strokeWidth="3.6"
          strokeDasharray="135 1200"
          className="led-packet"
          style={packetStyle('5.2s', '0.2s', 1050, -180)}
        />
        {/* 2. Emerald Curved Silicone Neon Arch */}
        <path
          d="M 782 376 Q 828 178 956 124"
          stroke="url(#neonEmerald)"
          strokeWidth="4.2"
          strokeDasharray="88 520"
          className="led-packet"
          style={packetStyle('3.4s', '0.6s', 420, -120)}
        />
        {/* 3. Warm Amber-Red S-Wave Flexible Neon */}
        <path
          d="M 616 368 C 675 232 765 218 840 344 C 905 420 995 230 1082 260 C 1135 278 1170 350 1200 385"
          stroke="url(#neonWarmWave)"
          strokeWidth="3.8"
          strokeDasharray="120 1000"
          className="led-packet"
          style={packetStyle('4.8s', '1.2s', 820, -160)}
        />
      </g>

      {/* 4. Twinkling Micro-LED Starlight Dots inside the Center Optoelectronic Glass Panel */}
      <g filter="url(#ledBloom3)">
        {GLASS_PIXELS.map((px, idx) => (
          <circle
            key={idx}
            cx={px.cx}
            cy={px.cy}
            r="1.9"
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
