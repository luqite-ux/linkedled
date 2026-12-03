'use client'

import { useEffect, useRef } from 'react'

/**
 * Subtle architectural micro-LED starfield inspired by LinkedLED P4-P60 transparent optoelectronic glass.
 * Renders orderly pinpoint diodes + soft ambient optical halos on dark obsidian ground.
 * Automatically renders static under prefers-reduced-motion: reduce.
 */
export function OpticalStarfieldBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let width = 0
    let height = 0
    let mouseX = 0.5
    let mouseY = 0.5

    interface StarNode {
      x: number
      y: number
      r: number
      baseAlpha: number
      speed: number
      phase: number
      hue: 'emerald' | 'warm' | 'ice'
      isGrid: boolean
    }

    let nodes: StarNode[] = []

    const buildNodes = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      nodes = []
      // 1. Orderly faint P60-inspired architectural matrix points
      const step = width < 768 ? 84 : 96
      for (let gx = step * 0.5; gx < width; gx += step) {
        for (let gy = step * 0.5; gy < height; gy += step) {
          const seed = Math.sin(gx * 12.9898 + gy * 78.233) * 43758.5453
          const frac = seed - Math.floor(seed)
          if (frac > 0.42) continue
          const hue: StarNode['hue'] = frac < 0.16 ? 'emerald' : frac < 0.30 ? 'warm' : 'ice'
          nodes.push({
            x: gx,
            y: gy,
            r: frac < 0.08 ? 1.55 : 1.05,
            baseAlpha: frac < 0.08 ? 0.42 : 0.2,
            speed: 0.45 + (frac * 1.4),
            phase: frac * Math.PI * 12,
            hue,
            isGrid: true,
          })
        }
      }

      // 2. Subtle floating micro-star accents for optical depth
      const accentCount = width < 768 ? 22 : 42
      for (let i = 0; i < accentCount; i += 1) {
        const s1 = Math.sin(i * 91.7 + 1.3) * 43758.5453
        const s2 = Math.sin(i * 47.3 + 5.7) * 28461.1234
        const fx = s1 - Math.floor(s1)
        const fy = s2 - Math.floor(s2)
        const hue: StarNode['hue'] = i % 3 === 0 ? 'emerald' : i % 3 === 1 ? 'warm' : 'ice'
        nodes.push({
          x: fx * width,
          y: fy * height,
          r: i % 5 === 0 ? 1.9 : 1.15,
          baseAlpha: i % 5 === 0 ? 0.55 : 0.28,
          speed: 0.6 + (i % 7) * 0.18,
          phase: i * 1.37,
          hue,
          isGrid: false,
        })
      }
    }

    const palette = {
      emerald: [52, 211, 153],
      warm: [253, 212, 138],
      ice: [186, 230, 253],
    } as const

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height)
      const t = timeMs * 0.001
      const offsetX = reducedMotion ? 0 : (mouseX - 0.5) * 14
      const offsetY = reducedMotion ? 0 : (mouseY - 0.5) * 14

      for (const n of nodes) {
        const pulse = reducedMotion ? 0.78 : 0.48 + 0.52 * Math.sin(t * n.speed + n.phase)
        const alpha = n.baseAlpha * pulse
        const [r, g, b] = palette[n.hue]
        const px = n.x + (n.isGrid ? offsetX * 0.35 : offsetX)
        const py = n.y + (n.isGrid ? offsetY * 0.35 : offsetY)

        if (n.r >= 1.5) {
          const halo = ctx.createRadialGradient(px, py, 0, px, py, n.r * 5.2)
          halo.addColorStop(0, `rgba(${r},${g},${b},${(alpha * 0.65).toFixed(3)})`)
          halo.addColorStop(1, `rgba(${r},${g},${b},0)`)
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(px, py, n.r * 5.2, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(px, py, n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      if (width > 0 && height > 0) {
        mouseX = e.clientX / width
        mouseY = e.clientY / height
      }
    }

    buildNodes()
    renderFrame(0)
    window.addEventListener('resize', buildNodes, { passive: true })
    if (!reducedMotion) {
      window.addEventListener('mousemove', onMouseMove, { passive: true })
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', buildNodes)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  )
}
