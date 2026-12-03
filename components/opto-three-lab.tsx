'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { ArrowRight, Layers, Pause, Play, RotateCcw, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

type LabMode = 'extrusion' | 'glass'

interface ProfileOption {
  id: string
  label: string
  dims: string
  kind: 'silicone' | 'aluminum'
  widthMm: number
  heightMm: number
  power: string
  ip: string
  recommendation: string
}

interface GlassPitchOption {
  id: string
  label: string
  pitchMm: number
  cols: number
  rows: number
  transparency: string
  brightness: string
  recommendation: string
}

interface SpectrumOption {
  id: string
  label: string
  hex: string
  isRgb?: boolean
}

const PROFILES: ProfileOption[] = [
  {
    id: 'nfl13',
    label: 'NFL13',
    dims: '16 × 16 mm',
    kind: 'silicone',
    widthMm: 16,
    heightMm: 16,
    power: '10–15 W/m',
    ip: 'IP67',
    recommendation: 'Top-bending dual-color extruded silicone neon for architectural coves and curved signage.',
  },
  {
    id: 'tfl01',
    label: 'TFL01',
    dims: '10 × 5 mm',
    kind: 'silicone',
    widthMm: 10,
    heightMm: 5,
    power: '10 W/m',
    ip: 'IP67',
    recommendation: 'Ultra-slim high-efficacy transparent silicone strip for elevator trims and appliance accents.',
  },
  {
    id: 'fww3d',
    label: 'FWW3D',
    dims: '35 × 30 mm',
    kind: 'silicone',
    widthMm: 35,
    heightMm: 30,
    power: '18–24 W/m',
    ip: 'IP67',
    recommendation: '3D bendable flexible silicone wall washer engineered for curved facades and monuments.',
  },
  {
    id: '802845',
    label: '802845 Bar',
    dims: '28 × 45 mm',
    kind: 'aluminum',
    widthMm: 28,
    heightMm: 45,
    power: '18–24 W/m',
    ip: 'IP66/67',
    recommendation: 'Anodized 6063 aluminum rigid architectural bar with machined cooling fins and DMX512 optics.',
  },
]

const GLASS_PITCHES: GlassPitchOption[] = [
  {
    id: 'p4',
    label: 'P4 Fine Pitch',
    pitchMm: 4,
    cols: 18,
    rows: 11,
    transparency: '85%',
    brightness: '1,200–2,000 nits',
    recommendation: 'High-density micro-LED glass matrix for luxury flagship storefronts and showrooms.',
  },
  {
    id: 'p10',
    label: 'P10 Commercial',
    pitchMm: 10,
    cols: 13,
    rows: 8,
    transparency: '92%',
    brightness: '2,500–3,500 nits',
    recommendation: 'Balanced transparency and luminous starlight clarity for commercial atriums and elevators.',
  },
  {
    id: 'p25',
    label: 'P25 Facade',
    pitchMm: 25,
    cols: 9,
    rows: 6,
    transparency: '98%',
    brightness: '4,000 nits',
    recommendation: 'High-transparency exterior curtain wall glazing for skylines and media canopies.',
  },
  {
    id: 'p60',
    label: 'P60 Landscape',
    pitchMm: 60,
    cols: 6,
    rows: 4,
    transparency: '99%',
    brightness: '4,500 nits',
    recommendation: 'Ultra-clear architectural starfield glass for waterfront bridges and glass balustrades.',
  },
]

const SPECTRUMS: SpectrumOption[] = [
  { id: '2700k', label: '2700K Warm', hex: '#ffae42' },
  { id: '4000k', label: '4000K Neutral', hex: '#fff0d4' },
  { id: '6000k', label: '6000K Daylight', hex: '#bfe3ff' },
  { id: 'rgb', label: 'RGB Pixel', hex: '#10b981', isRgb: true },
]

const SILICONE_STEPS = [
  { step: '01', title: 'SMT PCB Mounting', detail: 'High-density copper FPC & SMD/COB array assembly' },
  { step: '02', title: 'Dual Co-Extrusion', detail: 'Opaque structural base & optical silicone fused in one pass' },
  { step: '03', title: 'IP67 Sealing', detail: 'Precision molded end-caps & thermal curing validation' },
  { step: '04', title: 'EVERFINE QC', detail: '2m integrating sphere < 5 SDCM & luminous flux check' },
]

const ALUMINUM_STEPS = [
  { step: '01', title: '6063 Extrusion', detail: 'Anodized aluminum heatsink chassis with machined fins' },
  { step: '02', title: 'MCPCB & Optics', detail: 'High-power LED emitters paired with secondary lenses' },
  { step: '03', title: 'IP66/67 Potting', detail: 'PU optical resin sealing & stainless mounting brackets' },
  { step: '04', title: 'EVERFINE QC', detail: 'DMX512 addressing, burn-in aging & photometric test' },
]

const GLASS_STEPS = [
  { step: '01', title: 'Low-Iron Tempering', detail: 'Ultra-clear tempered glass panes with polished edges' },
  { step: '02', title: 'Micro-LED Matrix', detail: 'Invisible conductive mesh bonded with star-point LEDs' },
  { step: '03', title: 'EVA/PVB Lamination', detail: 'Vacuum autoclave bonding for architectural safety' },
  { step: '04', title: 'Optical Calibration', detail: 'Pixel uniformity, transmittance & thermal aging verify' },
]

function createGlowTexture(): THREE.CanvasTexture {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.24, 'rgba(255,255,255,0.62)')
    grad.addColorStop(0.55, 'rgba(255,255,255,0.16)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

export function OptoThreeLab() {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [mode, setMode] = useState<LabMode>('extrusion')
  const [profileId, setProfileId] = useState<string>('nfl13')
  const [pitchId, setPitchId] = useState<string>('p10')
  const [spectrumId, setSpectrumId] = useState<string>('2700k')
  const [paused, setPaused] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const [webglReady, setWebglReady] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const resetRotationRef = useRef<(() => void) | null>(null)

  const profile = useMemo(() => PROFILES.find((p) => p.id === profileId) ?? PROFILES[0], [profileId])
  const glassPitch = useMemo(() => GLASS_PITCHES.find((g) => g.id === pitchId) ?? GLASS_PITCHES[1], [pitchId])
  const spectrum = useMemo(() => SPECTRUMS.find((s) => s.id === spectrumId) ?? SPECTRUMS[0], [spectrumId])
  const steps = mode === 'glass' ? GLASS_STEPS : profile.kind === 'aluminum' ? ALUMINUM_STEPS : SILICONE_STEPS

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion) return
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion])

  useEffect(() => {
    const container = hostRef.current
    if (!container || reducedMotion) return

    const params = new URLSearchParams(window.location.search)
    if (params.get('webglFallback') === '1') {
      setWebglReady(false)
      return
    }

    let renderer: THREE.WebGLRenderer | null = null
    try {
      const testCanvas = document.createElement('canvas')
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
      if (!gl) {
        setWebglReady(false)
        return
      }
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.18
      setWebglReady(true)
    } catch {
      setWebglReady(false)
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, container.clientWidth / Math.max(container.clientHeight, 1), 0.1, 100)
    camera.position.set(4.5, 2.85, 5.1)
    camera.lookAt(0, 0.25, 0)

    const canvasEl = renderer.domElement
    canvasEl.style.width = '100%'
    canvasEl.style.height = '100%'
    canvasEl.style.display = 'block'
    container.appendChild(canvasEl)

    // Dark optical studio lighting
    const hemi = new THREE.HemisphereLight(0xcbe6ff, 0x0b1220, 0.52)
    scene.add(hemi)
    const keyLight = new THREE.DirectionalLight(0xe2f2ff, 0.85)
    keyLight.position.set(5, 8, 5)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0x64748b, 0.28)
    rimLight.position.set(-5, 3, -4)
    scene.add(rimLight)

    // Dark reflective optical chamber floor + subtle engineering grid
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x070b12,
      roughness: 0.24,
      metalness: 0.62,
    })
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6.5, 48), floorMat)
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -0.92
    floor.receiveShadow = true
    scene.add(floor)

    const gridHelper = new THREE.GridHelper(9, 18, 0x1e3a34, 0x111c2b)
    gridHelper.position.y = -0.91
    const gridMats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material]
    gridMats.forEach((m) => {
      m.transparent = true
      m.opacity = 0.45
    })
    scene.add(gridHelper)

    const root = new THREE.Group()
    root.position.y = 0.15
    scene.add(root)

    const glowTex = createGlowTexture()
    const baseColor = new THREE.Color(spectrum.hex)
    const rgbMaterials: THREE.MeshStandardMaterial[] = []
    const rgbSprites: THREE.Sprite[] = []
    const rgbLights: THREE.PointLight[] = []
    let pixelInstanced: THREE.InstancedMesh | null = null
    let pixelMeta: Array<{ col: number; row: number }> = []

    if (mode === 'extrusion' && profile.kind === 'silicone') {
      // === MODE 1A: CURVED DUAL-COLOR SILICONE NEON FLEX ===
      const scaleW = THREE.MathUtils.clamp(profile.widthMm / 16, 0.62, 1.85)
      const scaleH = THREE.MathUtils.clamp(profile.heightMm / 16, 0.45, 1.55)
      const segs = 28
      const curvePts: THREE.Vector3[] = []
      for (let i = 0; i <= segs; i += 1) {
        const u = i / segs
        const x = (u - 0.5) * 4.4
        const z = Math.sin(u * Math.PI * 1.15 - 0.35) * 0.55
        const y = Math.cos(u * Math.PI * 0.8) * 0.08
        curvePts.push(new THREE.Vector3(x, y, z))
      }
      const curve = new THREE.CatmullRomCurve3(curvePts)

      // 1. Structural opaque white-silver silicone base channel
      const baseGeo = new THREE.TubeGeometry(curve, 64, 0.24 * Math.min(scaleW, 1.35), 16, false)
      baseGeo.scale(1, 0.58 * Math.min(scaleH, 1.25), 1)
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0xdbe4ef,
        roughness: 0.42,
        metalness: 0.08,
      })
      const baseMesh = new THREE.Mesh(baseGeo, baseMat)
      baseMesh.position.y = -0.14
      baseMesh.castShadow = true
      root.add(baseMesh)

      // 2. Luminous diffusing optical silicone top dome (segmented for smooth RGB wave!)
      const domeSegs = 22
      for (let i = 0; i < domeSegs; i += 1) {
        const t0 = i / domeSegs
        const t1 = (i + 1) / domeSegs
        const subCurve = new THREE.CatmullRomCurve3([
          curve.getPoint(t0),
          curve.getPoint((t0 + t1) * 0.5),
          curve.getPoint(t1),
        ])
        const domeGeo = new THREE.TubeGeometry(subCurve, 4, 0.22 * Math.min(scaleW, 1.35), 14, false)
        domeGeo.scale(1, 0.72 * Math.min(scaleH, 1.25), 1)
        const domeMat = new THREE.MeshStandardMaterial({
          color: baseColor.clone().lerp(new THREE.Color(0xffffff), 0.35),
          emissive: baseColor.clone(),
          emissiveIntensity: 2.1,
          roughness: 0.2,
          metalness: 0.02,
        })
        rgbMaterials.push(domeMat)
        const domeMesh = new THREE.Mesh(domeGeo, domeMat)
        domeMesh.position.y = 0.04
        root.add(domeMesh)
      }

      // 3. Soft additive optical bloom halos along the glowing silicone arc
      for (let i = 0; i < 9; i += 1) {
        const pt = curve.getPoint((i + 0.5) / 9)
        const spMat = new THREE.SpriteMaterial({
          map: glowTex,
          color: baseColor.clone(),
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
        const sp = new THREE.Sprite(spMat)
        sp.position.set(pt.x, pt.y + 0.08, pt.z)
        const spScale = 1.15 + 0.25 * Math.min(scaleW, 1.4)
        sp.scale.set(spScale, spScale, 1)
        rgbSprites.push(sp)
        root.add(sp)
      }

      // 4. Precision IP67 molded end-cap + metallic cable gland + slim lead wire
      const startPt = curve.getPoint(0)
      const startTan = curve.getTangent(0).normalize()
      const capGroup = new THREE.Group()
      capGroup.position.copy(startPt)
      capGroup.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), startTan)

      const capBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.36 * Math.min(scaleH, 1.3), 0.44 * Math.min(scaleW, 1.35)),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.45 }),
      )
      capBody.position.set(-0.1, -0.04, 0)
      capGroup.add(capBody)

      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.07, 0.16, 16),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 }),
      )
      collar.rotation.z = Math.PI / 2
      collar.position.set(-0.28, -0.05, 0)
      capGroup.add(collar)

      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.42, 12),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 }),
      )
      cable.rotation.z = Math.PI / 2
      cable.position.set(-0.54, -0.05, 0)
      capGroup.add(cable)
      root.add(capGroup)

      // 5. Dynamic colored LED PointLights illuminating the dark floor
      for (const frac of [0.22, 0.5, 0.78]) {
        const pt = curve.getPoint(frac)
        const pl = new THREE.PointLight(baseColor.getHex(), 2.2, 6.5, 1.6)
        pl.position.set(pt.x, pt.y + 0.35, pt.z)
        rgbLights.push(pl)
        root.add(pl)
      }
    } else if (mode === 'extrusion' && profile.kind === 'aluminum') {
      // === MODE 1B: 802845 RIGID ANODIZED ALUMINUM ARCHITECTURAL BAR ===
      const barLen = 4.4
      const aluMat = new THREE.MeshStandardMaterial({
        color: 0x2a3444,
        roughness: 0.28,
        metalness: 0.82,
      })

      // Main anodized 6063 aluminum extrusion body
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(barLen, 0.58, 0.56), aluMat)
      chassis.position.y = -0.06
      chassis.castShadow = true
      root.add(chassis)

      // Machined horizontal side cooling fins (5 ribs per side)
      for (const side of [-1, 1]) {
        for (let f = 0; f < 5; f += 1) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(barLen - 0.04, 0.04, 0.08), aluMat)
          fin.position.set(0, -0.26 + f * 0.1, side * 0.31)
          root.add(fin)
        }
      }

      // Precision stainless steel mounting L-brackets
      const bracketMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.26, metalness: 0.88 })
      for (const bx of [-1.45, 1.45]) {
        const brBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.78), bracketMat)
        brBase.position.set(bx, -0.44, 0)
        root.add(brBase)
        for (const side of [-1, 1]) {
          const brArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.3, 0.05), bracketMat)
          brArm.position.set(bx, -0.29, side * 0.36)
          root.add(brArm)
        }
      }

      // Machined end plates with hex bolts
      const endMat = new THREE.MeshStandardMaterial({ color: 0x1b2330, roughness: 0.35, metalness: 0.75 })
      for (const ex of [-barLen / 2 - 0.04, barLen / 2 + 0.04]) {
        const endCap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.64, 0.62), endMat)
        endCap.position.set(ex, -0.04, 0)
        root.add(endCap)
      }

      // Individual optical lenses + segmented glowing frosted PMMA diffuser cover
      const optSegs = 16
      const segW = (barLen - 0.16) / optSegs
      for (let i = 0; i < optSegs; i += 1) {
        const x = -barLen / 2 + 0.08 + (i + 0.5) * segW
        const lensMat = new THREE.MeshStandardMaterial({
          color: baseColor.clone().lerp(new THREE.Color(0xffffff), 0.45),
          emissive: baseColor.clone(),
          emissiveIntensity: 2.3,
          roughness: 0.18,
          metalness: 0.05,
        })
        rgbMaterials.push(lensMat)
        const lens = new THREE.Mesh(new THREE.BoxGeometry(segW - 0.015, 0.14, 0.44), lensMat)
        lens.position.set(x, 0.29, 0)
        root.add(lens)

        // Subtle optical emitter bead underneath diffuser
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), lensMat)
        bead.scale.set(1, 0.45, 1)
        bead.position.set(x, 0.35, 0)
        root.add(bead)
      }

      // Luminous additive glow wash along top optical diffuser
      for (let i = 0; i < 8; i += 1) {
        const x = -1.85 + (i / 7) * 3.7
        const spMat = new THREE.SpriteMaterial({
          map: glowTex,
          color: baseColor.clone(),
          transparent: true,
          opacity: 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
        const sp = new THREE.Sprite(spMat)
        sp.position.set(x, 0.38, 0)
        sp.scale.set(1.3, 1.1, 1)
        rgbSprites.push(sp)
        root.add(sp)
      }

      for (const lx of [-1.4, 0, 1.4]) {
        const pl = new THREE.PointLight(baseColor.getHex(), 2.3, 7, 1.6)
        pl.position.set(lx, 0.72, 0.25)
        rgbLights.push(pl)
        root.add(pl)
      }
    } else {
      // === MODE 2: LAMINATED OPTOELECTRONIC GLASS STAR-POINT MATRIX (P4-P60) ===
      const panelW = 3.85
      const panelH = 2.35

      // Architectural dark anodized aluminum mullion frame
      const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.32, metalness: 0.85 })
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(panelW + 0.18, 0.09, 0.18), frameMat)
      topBar.position.set(0, panelH / 2 + 0.04, 0)
      const botBar = topBar.clone()
      botBar.position.y = -panelH / 2 - 0.04
      const leftBar = new THREE.Mesh(new THREE.BoxGeometry(0.09, panelH + 0.16, 0.18), frameMat)
      leftBar.position.set(-panelW / 2 - 0.04, 0, 0)
      const rightBar = leftBar.clone()
      rightBar.position.x = panelW / 2 + 0.04
      root.add(topBar, botBar, leftBar, rightBar)

      // Twin chamfered low-iron tempered glass panes (GPU-light transparent specular glass)
      const paneGeo = new THREE.BoxGeometry(panelW, panelH, 0.045)
      const paneMat = new THREE.MeshStandardMaterial({
        color: 0xb8ece0,
        transparent: true,
        opacity: 0.14,
        roughness: 0.08,
        metalness: 0.22,
        depthWrite: false,
      })
      const frontPane = new THREE.Mesh(paneGeo, paneMat)
      frontPane.position.z = 0.055
      const backPane = new THREE.Mesh(paneGeo, paneMat)
      backPane.position.z = -0.055
      root.add(frontPane, backPane)

      // Luminous glass edge highlight
      const edgeMat = new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.45 })
      const edgeLines = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(panelW, panelH, 0.15)), edgeMat)
      root.add(edgeLines)

      // Star-point LED pixel matrix sandwiched between the laminated glass panes
      const total = glassPitch.cols * glassPitch.rows
      const pixelRadius = glassPitch.pitchMm <= 4 ? 0.028 : glassPitch.pitchMm <= 10 ? 0.036 : 0.046
      const pixelGeo = new THREE.SphereGeometry(pixelRadius, 10, 10)
      const pixelMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
      pixelInstanced = new THREE.InstancedMesh(pixelGeo, pixelMat, total)
      pixelMeta = []
      const dummy = new THREE.Object3D()
      let idx = 0
      const spanX = panelW - 0.42
      const spanY = panelH - 0.38
      for (let r = 0; r < glassPitch.rows; r += 1) {
        for (let c = 0; c < glassPitch.cols; c += 1) {
          const x = -spanX / 2 + (c / Math.max(glassPitch.cols - 1, 1)) * spanX
          const y = -spanY / 2 + (r / Math.max(glassPitch.rows - 1, 1)) * spanY
          dummy.position.set(x, y, 0)
          dummy.updateMatrix()
          pixelInstanced.setMatrixAt(idx, dummy.matrix)
          pixelInstanced.setColorAt(idx, baseColor)
          pixelMeta.push({ col: c, row: r })
          idx += 1
        }
      }
      pixelInstanced.instanceMatrix.needsUpdate = true
      if (pixelInstanced.instanceColor) pixelInstanced.instanceColor.needsUpdate = true
      root.add(pixelInstanced)

      // Sparse soft starlight glow sprites distributed across the glass
      const haloStepC = Math.max(1, Math.floor(glassPitch.cols / 5))
      const haloStepR = Math.max(1, Math.floor(glassPitch.rows / 3))
      for (let r = 0; r < glassPitch.rows; r += haloStepR) {
        for (let c = 0; c < glassPitch.cols; c += haloStepC) {
          const x = -spanX / 2 + (c / Math.max(glassPitch.cols - 1, 1)) * spanX
          const y = -spanY / 2 + (r / Math.max(glassPitch.rows - 1, 1)) * spanY
          const spMat = new THREE.SpriteMaterial({
            map: glowTex,
            color: baseColor.clone(),
            transparent: true,
            opacity: 0.42,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
          const sp = new THREE.Sprite(spMat)
          sp.position.set(x, y, 0.02)
          sp.scale.set(0.65, 0.65, 1)
          rgbSprites.push(sp)
          root.add(sp)
        }
      }

      const centerLight = new THREE.PointLight(baseColor.getHex(), 2.4, 7.5, 1.5)
      centerLight.position.set(0, 0.1, 1.1)
      rgbLights.push(centerLight)
      root.add(centerLight)
    }

    let isDragging = false
    let prevX = 0
    let targetRotY = -0.32
    let targetRotX = 0.06

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true
      prevX = e.clientX
    }
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return
      const dx = e.clientX - prevX
      prevX = e.clientX
      targetRotY += dx * 0.008
    }
    const onPointerUp = () => {
      isDragging = false
    }
    canvasEl.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    resetRotationRef.current = () => {
      targetRotY = -0.32
      targetRotX = 0.06
    }

    const handleResize = () => {
      if (!renderer || !container) return
      const w = container.clientWidth
      const h = Math.max(container.clientHeight, 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    }
    handleResize()
    window.addEventListener('resize', handleResize)

    let rafId = 0
    const clock = new THREE.Clock()
    const tmpColor = new THREE.Color()

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      if (!paused && !isDragging) {
        targetRotY += 0.0032
      }
      root.rotation.y += (targetRotY - root.rotation.y) * 0.08
      root.rotation.x += (targetRotX - root.rotation.x) * 0.08

      if (spectrum.isRgb) {
        rgbMaterials.forEach((mat, i) => {
          const hue = ((t * 0.24 + i * 0.055) % 1 + 1) % 1
          tmpColor.setHSL(hue, 0.92, 0.56)
          mat.emissive.copy(tmpColor)
          mat.color.copy(tmpColor).lerp(new THREE.Color(0xffffff), 0.3)
        })
        rgbSprites.forEach((sp, i) => {
          const hue = ((t * 0.24 + i * 0.09) % 1 + 1) % 1
          sp.material.color.setHSL(hue, 0.92, 0.6)
          sp.material.opacity = 0.45 + 0.16 * Math.sin(t * 2.5 + i)
        })
        rgbLights.forEach((pl, i) => {
          const hue = ((t * 0.24 + i * 0.18) % 1 + 1) % 1
          pl.color.setHSL(hue, 0.9, 0.58)
        })
        if (pixelInstanced) {
          for (let i = 0; i < pixelMeta.length; i += 1) {
            const { col, row } = pixelMeta[i]
            const hue = ((t * 0.22 + col * 0.055 + row * 0.035) % 1 + 1) % 1
            const lum = 0.45 + 0.25 * (0.5 + 0.5 * Math.sin(t * 3.2 - col * 0.6 + row * 0.4))
            tmpColor.setHSL(hue, 0.92, lum)
            pixelInstanced.setColorAt(i, tmpColor)
          }
          if (pixelInstanced.instanceColor) pixelInstanced.instanceColor.needsUpdate = true
        }
      } else {
        // Subtle luminous breathing wave for single-CCT warmth/daylight
        rgbMaterials.forEach((mat, i) => {
          const wave = 1.85 + 0.45 * Math.sin(t * 2.1 - i * 0.32)
          mat.emissiveIntensity = paused ? 2.1 : wave
        })
        rgbSprites.forEach((sp, i) => {
          sp.material.opacity = paused ? 0.5 : 0.42 + 0.14 * Math.sin(t * 2.1 - i * 0.5)
        })
        if (pixelInstanced) {
          for (let i = 0; i < pixelMeta.length; i += 1) {
            const { col, row } = pixelMeta[i]
            const twinkle = paused ? 0.9 : 0.58 + 0.42 * (0.5 + 0.5 * Math.sin(t * 2.6 + col * 0.8 + row * 1.1))
            tmpColor.copy(baseColor).multiplyScalar(twinkle)
            pixelInstanced.setColorAt(i, tmpColor)
          }
          if (pixelInstanced.instanceColor) pixelInstanced.instanceColor.needsUpdate = true
        }
      }

      renderer?.render(scene, camera)
    }
    animate()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      canvasEl.removeEventListener('pointerdown', onPointerDown)
      glowTex.dispose()
      renderer?.dispose()
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl)
      }
    }
  }, [mode, profile, glassPitch, spectrum, paused, reducedMotion])

  const handleQuoteConfig = () => {
    const configSummary =
      mode === 'extrusion'
        ? `${profile.label} (${profile.dims}, ${profile.ip}, ${profile.power}) · Spectrum: ${spectrum.label}`
        : `Optoelectronic Glass ${glassPitch.label} (Pitch ${glassPitch.pitchMm}mm, ${glassPitch.transparency} Transparency, ${glassPitch.brightness}) · Spectrum: ${spectrum.label}`

    window.dispatchEvent(new CustomEvent('linkedled:prefill-quote', { detail: { config: configSummary } }))
    const target = document.getElementById('quote')
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b111c]/90 p-5 shadow-[0_0_60px_rgba(16,185,129,0.06)] backdrop-blur-sm md:p-8">
      {/* Mode Switch Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="inline-flex rounded-lg border border-white/10 bg-[#06090f] p-1" role="tablist" aria-label="3D optical lab product line">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'extrusion'}
            onClick={() => setMode('extrusion')}
            className={cn(
              'rounded-md px-4 py-2 text-xs font-semibold transition-all md:text-sm',
              mode === 'extrusion'
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_16px_rgba(16,185,129,0.35)]'
                : 'text-slate-400 hover:text-white',
            )}
          >
            Silicone Neon &amp; Linear Bars
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'glass'}
            onClick={() => setMode('glass')}
            className={cn(
              'rounded-md px-4 py-2 text-xs font-semibold transition-all md:text-sm',
              mode === 'glass'
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_16px_rgba(16,185,129,0.35)]'
                : 'text-slate-400 hover:text-white',
            )}
          >
            Optoelectronic Glass (P4–P60)
          </button>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
          <Layers className="size-3.5 text-emerald-400" aria-hidden="true" />
          <span>Drag to inspect 3D light optics · Real-time CCT &amp; pitch response</span>
        </div>
      </div>

      {/* Main Split: 3D Optical Chamber + Parameter Controls */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Dark Optical Chamber */}
        <div className="lg:col-span-7">
          <div className="relative h-[320px] w-full overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(ellipse_at_center,#101c2d_0%,#06090f_72%)] md:h-[420px]">
            {webglReady && !reducedMotion ? (
              <div
                key="three-canvas-host"
                ref={hostRef}
                data-testid="opto-three-canvas-host"
                className="lab-stage h-full w-full cursor-grab active:cursor-grabbing"
                aria-label="Interactive 3D optical engineering preview"
              />
            ) : (
              <div
                key="three-fallback-panel"
                data-testid="opto-three-fallback"
                className="flex h-full w-full flex-col items-center justify-center bg-[#06090f] p-6 text-center"
                data-fallback-mode="true"
              >
                <svg viewBox="0 0 420 220" className="h-44 w-full max-w-md" role="img" aria-label="Optical engineering schematic preview">
                  <defs>
                    <filter id="ledGlow">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  {mode === 'extrusion' ? (
                    <g>
                      <rect x="44" y="96" width="332" height="50" rx="10" fill={profile.kind === 'aluminum' ? '#1e293b' : '#cbd5e1'} stroke="#334155" strokeWidth="1.5" />
                      <rect x="52" y="74" width="316" height="28" rx="8" fill={spectrum.hex} filter="url(#ledGlow)" opacity="0.95" />
                      <text x="210" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontFamily="monospace">
                        {profile.label} · {profile.dims} · {spectrum.label}
                      </text>
                    </g>
                  ) : (
                    <g>
                      <rect x="55" y="28" width="310" height="145" rx="8" fill="#0d1726" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.5" />
                      {Array.from({ length: 6 }).map((_, r) =>
                        Array.from({ length: 10 }).map((__, c) => (
                          <circle
                            key={`${r}-${c}`}
                            cx={82 + c * 28}
                            cy={48 + r * 21}
                            r="3.2"
                            fill={spectrum.hex}
                            filter="url(#ledGlow)"
                          />
                        )),
                      )}
                      <text x="210" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontFamily="monospace">
                        {glassPitch.label} · {glassPitch.transparency} Transparency · {spectrum.label}
                      </text>
                    </g>
                  )}
                </svg>
                <p className="mt-2 font-mono text-xs text-slate-400">
                  Optical schematic mode active ({reducedMotion ? 'Reduced Motion' : 'WebGL Fallback'})
                </p>
              </div>
            )}

            {/* Top-left live optical badge */}
            <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#070a0f]/80 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
              <span
                className="size-2 rounded-full"
                style={{
                  backgroundColor: spectrum.hex,
                  boxShadow: `0 0 10px ${spectrum.hex}`,
                }}
              />
              <span>
                {mode === 'extrusion'
                  ? `${profile.label} · ${profile.kind === 'aluminum' ? '6063 Aluminum Bar' : 'Silicone Neon'}`
                  : `Laminated Glass ${glassPitch.label}`}
              </span>
            </div>

            {webglReady && !reducedMotion ? (
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0a0f18]/85 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-emerald-400 hover:text-emerald-300"
                >
                  {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
                  {paused ? 'Resume' : 'Pause'}
                </button>
                <button
                  type="button"
                  onClick={() => resetRotationRef.current?.()}
                  aria-label="Reset 3D view"
                  className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-[#0a0f18]/85 text-slate-200 backdrop-blur-md transition-colors hover:border-emerald-400 hover:text-emerald-300"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            ) : null}
          </div>

          {/* 4-Step Process Bar */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {steps.map((st, idx) => {
              const active = idx === activeStep
              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => {
                    setActiveStep(idx)
                    setPaused(true)
                  }}
                  className={cn(
                    'rounded-lg border p-3 text-left transition-all',
                    active
                      ? 'border-emerald-500/70 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.12)]'
                      : 'border-white/10 bg-[#080d16] hover:border-white/25',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-emerald-400">STEP {st.step}</span>
                    <span className={cn('h-1 w-6 rounded-full', active ? 'bg-emerald-400' : 'bg-slate-700')} />
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-white">{st.title}</div>
                  <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-400">{st.detail}</div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Parameter Controls & RFQ Dispatch */}
        <div className="space-y-5 lg:col-span-5">
          {mode === 'extrusion' ? (
            <div>
              <label className="block font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                1. Select Profile Geometry
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {PROFILES.map((p) => {
                  const active = p.id === profile.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProfileId(p.id)}
                      className={cn(
                        'rounded-lg border px-3 py-2.5 text-left transition-all',
                        active
                          ? 'border-emerald-400 bg-emerald-500/12 text-white shadow-[0_0_16px_rgba(16,185,129,0.16)]'
                          : 'border-white/10 bg-[#080d16] text-slate-300 hover:border-white/25 hover:text-white',
                      )}
                    >
                      <div className="text-xs font-semibold">{p.label}</div>
                      <div className="mt-0.5 font-mono text-[11px] text-slate-400">{p.dims}</div>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div>
              <label className="block font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                1. Select Pixel Pitch &amp; Transparency
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {GLASS_PITCHES.map((g) => {
                  const active = g.id === glassPitch.id
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setPitchId(g.id)}
                      className={cn(
                        'rounded-lg border px-3 py-2.5 text-left transition-all',
                        active
                          ? 'border-emerald-400 bg-emerald-500/12 text-white shadow-[0_0_16px_rgba(16,185,129,0.16)]'
                          : 'border-white/10 bg-[#080d16] text-slate-300 hover:border-white/25 hover:text-white',
                      )}
                    >
                      <div className="text-xs font-semibold">{g.label}</div>
                      <div className="mt-0.5 font-mono text-[11px] text-slate-400">{g.transparency} Openness</div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div>
            <label className="block font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
              2. Select Spectrum / Wavelength
            </label>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {SPECTRUMS.map((sp) => {
                const active = sp.id === spectrum.id
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSpectrumId(sp.id)}
                    className={cn(
                      'flex min-w-0 items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-all',
                      active
                        ? 'border-emerald-400 bg-emerald-500/12 text-white shadow-[0_0_16px_rgba(16,185,129,0.16)]'
                        : 'border-white/10 bg-[#080d16] text-slate-300 hover:border-white/25 hover:text-white',
                    )}
                  >
                    <span
                      className="size-3.5 shrink-0 rounded-full border border-white/25"
                      style={{
                        backgroundColor: sp.hex,
                        boxShadow: active ? `0 0 10px ${sp.hex}` : undefined,
                      }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{sp.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Live Readout Panel */}
          <div className="rounded-lg border border-white/10 bg-[#070c14] p-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-emerald-400">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Configuration Fit &amp; Telemetry
            </div>
            {mode === 'extrusion' ? (
              <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-slate-400">Cross-Section</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-white">{profile.dims}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Rating &amp; Power</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-white">
                    {profile.ip} · {profile.power}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-slate-400">Recommended Deployment</dt>
                  <dd className="mt-0.5 leading-relaxed text-slate-200">{profile.recommendation}</dd>
                </div>
              </dl>
            ) : (
              <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-slate-400">Transparency</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-white">{glassPitch.transparency}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Peak Luminance</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-white">{glassPitch.brightness}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-slate-400">Recommended Deployment</dt>
                  <dd className="mt-0.5 leading-relaxed text-slate-200">{glassPitch.recommendation}</dd>
                </div>
              </dl>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuoteConfig}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.3)] transition-all hover:bg-emerald-400"
          >
            Quote This Configuration
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
