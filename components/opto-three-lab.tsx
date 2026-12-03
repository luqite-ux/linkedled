'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ArrowRight, Layers, Pause, Play, RotateCcw, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  LAB_EXTRUSION_MODELS,
  LAB_EXTRUSION_STEPS,
  LAB_GLASS_MODELS,
  LAB_GLASS_STEPS,
  LAB_SPECTRUMS,
} from '@/lib/site-data'
import { prefillQuote } from '@/lib/quote-bus'

type LabMode = 'extrusion' | 'glass'

export function OptoThreeLab({ compact = false }: { compact?: boolean }) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [mode, setMode] = useState<LabMode>('extrusion')
  const [extrusionId, setExtrusionId] = useState<string>(LAB_EXTRUSION_MODELS[0].id)
  const [glassId, setGlassId] = useState<string>(LAB_GLASS_MODELS[1].id)
  const [spectrumId, setSpectrumId] = useState<string>(LAB_SPECTRUMS[1].id)
  const [stepIndex, setStepIndex] = useState(1)
  const [playing, setPlaying] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [webglReady, setWebglReady] = useState(true)
  const [schematicMode, setSchematicMode] = useState(false)

  const stateRef = useRef({
    mode: 'extrusion' as LabMode,
    extrusionId: LAB_EXTRUSION_MODELS[0].id as string,
    glassId: LAB_GLASS_MODELS[1].id as string,
    spectrumId: LAB_SPECTRUMS[1].id as string,
    stepIndex: 1,
    playing: true,
    pointerX: 0,
    pointerY: 0,
    dragRotY: 0,
  })

  stateRef.current.mode = mode
  stateRef.current.extrusionId = extrusionId
  stateRef.current.glassId = glassId
  stateRef.current.spectrumId = spectrumId
  stateRef.current.stepIndex = stepIndex
  stateRef.current.playing = playing

  const selectedExtrusion = LAB_EXTRUSION_MODELS.find((m) => m.id === extrusionId) ?? LAB_EXTRUSION_MODELS[0]
  const selectedGlass = LAB_GLASS_MODELS.find((m) => m.id === glassId) ?? LAB_GLASS_MODELS[1]
  const selectedSpectrum = LAB_SPECTRUMS.find((c) => c.id === spectrumId) ?? LAB_SPECTRUMS[1]
  const steps = mode === 'extrusion' ? LAB_EXTRUSION_STEPS : LAB_GLASS_STEPS

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    if (mq.matches) {
      setPlaying(false)
      setSchematicMode(true)
    }
    const onChange = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) {
        setPlaying(false)
        setSchematicMode(true)
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Detect WebGL capability safely & check URL diagnostic toggle
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      if (params.get('webglFallback') === '1') {
        setWebglReady(false)
        setSchematicMode(true)
        return
      }
      const probe = document.createElement('canvas')
      const ctx = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl')
      if (!ctx) {
        setWebglReady(false)
        setSchematicMode(true)
      }
    } catch {
      setWebglReady(false)
      setSchematicMode(true)
    }
  }, [])

  // Auto-advance 4-step manufacturing sequence when playing
  useEffect(() => {
    if (!playing || reducedMotion || schematicMode) return
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % 4)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [playing, reducedMotion, schematicMode])

  // Pure procedural Three.js studio scene (light background + soft floor shadow + zero external assets)
  useEffect(() => {
    const container = hostRef.current
    if (!container || !webglReady || schematicMode) return

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setWebglReady(false)
      setSchematicMode(true)
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 420)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    const canvasEl = renderer.domElement
    container.appendChild(canvasEl)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      34,
      (container.clientWidth || 640) / Math.max(1, container.clientHeight || 420),
      0.1,
      100,
    )
    camera.position.set(4.1, 2.85, 5.1)
    camera.lookAt(0, 0.2, 0)

    // Light studio rig matching #ffffff surroundings
    const ambient = new THREE.AmbientLight(0xffffff, 1.35)
    scene.add(ambient)

    const hemi = new THREE.HemisphereLight(0xffffff, 0xe5e7eb, 1.05)
    hemi.position.set(0, 6, 0)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85)
    keyLight.position.set(4.8, 7.2, 4.4)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 22
    const sc = 4.2
    keyLight.shadow.camera.left = -sc
    keyLight.shadow.camera.right = sc
    keyLight.shadow.camera.top = sc
    keyLight.shadow.camera.bottom = -sc
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xd1fae5, 0.7)
    fillLight.position.set(-4.5, 2.8, -3.5)
    scene.add(fillLight)

    // Soft studio contact shadow plane (renders pure shadow onto transparent/#ffffff stage)
    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({ opacity: 0.085, color: 0x0f172a }),
    )
    shadowFloor.rotation.x = -Math.PI / 2
    shadowFloor.position.y = -0.78
    shadowFloor.receiveShadow = true
    scene.add(shadowFloor)

    // Root turntable group
    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    // --- Group A: Silicone Neon / Rigid Luminaire Co-Extrusion Assembly ---
    const extrusionGroup = new THREE.Group()
    rootGroup.add(extrusionGroup)

    const shellMat = new THREE.MeshStandardMaterial({
      color: 0xe6e8eb,
      roughness: 0.38,
      metalness: 0.08,
    })
    const shellMesh = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.56, 0.85), shellMat)
    shellMesh.position.set(0, 0.05, 0)
    shellMesh.castShadow = true
    shellMesh.receiveShadow = true
    extrusionGroup.add(shellMesh)

    // Exposed cutaway copper FPC strip core protruding slightly on left
    const fpcMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.72 })
    const fpcMesh = new THREE.Mesh(new THREE.BoxGeometry(3.62, 0.06, 0.56), fpcMat)
    fpcMesh.position.set(-0.08, 0.04, 0)
    fpcMesh.castShadow = true
    extrusionGroup.add(fpcMesh)

    // 14 SMD/COB emitter LED chips seated on FPC
    const ledDieMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: new THREE.Color(0xfff2dc),
      emissiveIntensity: 2.1,
      roughness: 0.15,
    })
    const dieMeshes: THREE.Mesh[] = []
    for (let i = 0; i < 14; i++) {
      const die = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.24), ledDieMat)
      die.position.set(-1.52 + i * 0.23, 0.11, 0)
      extrusionGroup.add(die)
      dieMeshes.push(die)
    }

    // Optical diffuser silicone jacket wrapping upper face
    const diffuserMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0xfff2dc),
      emissiveIntensity: 0.85,
      roughness: 0.18,
      metalness: 0.0,
      transparent: true,
      opacity: 0.76,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    })
    const diffuserMesh = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.34, 0.78), diffuserMat)
    diffuserMesh.position.set(0.14, 0.28, 0)
    diffuserMesh.castShadow = true
    extrusionGroup.add(diffuserMesh)

    // IP67 Molded Silicone End-Cap & gland on right end
    const capMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.35, metalness: 0.12 })
    const endCap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.72, 0.96), capMat)
    endCap.position.set(1.78, 0.14, 0)
    endCap.castShadow = true
    extrusionGroup.add(endCap)

    const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.38, 20), shellMat)
    gland.rotation.z = Math.PI / 2
    gland.position.set(2.04, 0.14, 0)
    gland.castShadow = true
    extrusionGroup.add(gland)

    // Animated extrusion calibration ring gliding across the 4 process zones
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x059669,
      roughness: 0.25,
      metalness: 0.78,
    })
    const processRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.045, 16, 48), ringMat)
    processRing.rotation.y = Math.PI / 2
    processRing.position.set(-0.6, 0.15, 0)
    processRing.castShadow = true
    extrusionGroup.add(processRing)

    // --- Group B: Smart Optoelectronic Glass Laminated Stack ---
    const glassGroup = new THREE.Group()
    rootGroup.add(glassGroup)

    const glassFrameMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.82 })
    const paneMat = new THREE.MeshPhysicalMaterial({
      color: 0xecfdf5,
      roughness: 0.08,
      metalness: 0.02,
      transparent: true,
      opacity: 0.42,
      clearcoat: 1.0,
    })
    const frontPane = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.9, 0.08), paneMat)
    frontPane.castShadow = true
    glassGroup.add(frontPane)

    const rearPane = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.9, 0.08), paneMat)
    rearPane.castShadow = true
    glassGroup.add(rearPane)

    const interlayerMat = new THREE.MeshStandardMaterial({
      color: 0xd1fae5,
      transparent: true,
      opacity: 0.26,
      roughness: 0.2,
    })
    const interlayer = new THREE.Mesh(new THREE.BoxGeometry(3.12, 1.82, 0.03), interlayerMat)
    glassGroup.add(interlayer)

    // Outer architectural aluminum mullion bars (top/bottom)
    const mullionTop = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.1, 0.28), glassFrameMat)
    mullionTop.position.set(0, 0.98, 0)
    mullionTop.castShadow = true
    glassGroup.add(mullionTop)

    const mullionBottom = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.1, 0.28), glassFrameMat)
    mullionBottom.position.set(0, -0.98, 0)
    mullionBottom.castShadow = true
    glassGroup.add(mullionBottom)

    // Dynamic micro-mesh & pixel grid container (regenerated cleanly on pitch change)
    const pixelContainer = new THREE.Group()
    glassGroup.add(pixelContainer)
    const pixelMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0x059669),
      emissiveIntensity: 2.0,
      roughness: 0.2,
    })
    const pixelGeos: THREE.BufferGeometry[] = []
    let lastBuiltPitch = -1

    function rebuildGlassMatrix(pitch: number) {
      if (pitch === lastBuiltPitch) return
      lastBuiltPitch = pitch
      while (pixelContainer.children.length > 0) {
        const ch = pixelContainer.children.pop()
        if (ch && ch instanceof THREE.Mesh) ch.geometry.dispose()
      }
      const cols = pitch <= 4 ? 10 : pitch <= 10 ? 8 : pitch <= 25 ? 6 : 4
      const rows = pitch <= 4 ? 6 : pitch <= 10 ? 5 : pitch <= 25 ? 4 : 3
      const spanX = 2.7
      const spanY = 1.45
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const pxGeo = new THREE.BoxGeometry(0.055, 0.055, 0.025)
          pixelGeos.push(pxGeo)
          const dot = new THREE.Mesh(pxGeo, pixelMat)
          dot.position.set(
            cols > 1 ? -spanX / 2 + (c / (cols - 1)) * spanX : 0,
            rows > 1 ? -spanY / 2 + (r / (rows - 1)) * spanY : 0,
            0.01,
          )
          dot.userData = { c, r }
          pixelContainer.add(dot)
        }
      }
    }

    // Pointer interaction handlers
    let dragging = false
    let prevX = 0
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      stateRef.current.pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2
      stateRef.current.pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2
      if (dragging) {
        stateRef.current.dragRotY += (e.clientX - prevX) * 0.008
        prevX = e.clientX
      }
    }
    const onPointerDown = (e: PointerEvent) => {
      dragging = true
      prevX = e.clientX
    }
    const onPointerUp = () => {
      dragging = false
    }
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp)

    const ro = new ResizeObserver(() => {
      if (!renderer || !container) return
      const w = container.clientWidth || 640
      const h = container.clientHeight || 420
      camera.aspect = w / Math.max(1, h)
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    ro.observe(container)

    let visible = true
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    io.observe(container)

    let rafId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!visible || !renderer) return

      const st = stateRef.current
      const t = clock.getElapsedTime()
      const spec = LAB_SPECTRUMS.find((s) => s.id === st.spectrumId) ?? LAB_SPECTRUMS[1]
      const modEx = LAB_EXTRUSION_MODELS.find((m) => m.id === st.extrusionId) ?? LAB_EXTRUSION_MODELS[0]
      const modGl = LAB_GLASS_MODELS.find((m) => m.id === st.glassId) ?? LAB_GLASS_MODELS[1]

      const rgbCycle = new THREE.Color().setHSL((t * 0.14) % 1, 0.72, 0.55)
      const activeColor = st.spectrumId === 'RGB' ? rgbCycle : new THREE.Color(spec.hex)

      extrusionGroup.visible = st.mode === 'extrusion'
      glassGroup.visible = st.mode === 'glass'

      if (st.mode === 'extrusion') {
        const wScale = THREE.MathUtils.clamp(modEx.w / 16, 0.72, 1.95)
        const hScale = THREE.MathUtils.clamp(modEx.h / 16, 0.45, 2.15)
        shellMesh.scale.set(1, hScale * 0.75, wScale)
        diffuserMesh.scale.set(1, hScale * 0.65, wScale * 0.96)
        diffuserMesh.position.y = 0.22 * hScale + 0.08
        endCap.scale.set(1, hScale * 0.88, wScale * 1.04)

        shellMat.color.setHex(modEx.id === '802845' ? 0xd4d8dd : 0xe6e8eb)
        ledDieMat.emissive.copy(activeColor)
        diffuserMat.emissive.copy(activeColor)
        diffuserMat.emissiveIntensity = st.stepIndex === 3 ? 1.15 : 0.78

        const targetX = [-1.15, -0.35, 0.55, 1.38][st.stepIndex] ?? 0
        processRing.position.x = THREE.MathUtils.lerp(processRing.position.x, targetX, 0.1)
        const ringScale = Math.max(wScale, hScale) * 0.85
        processRing.scale.set(1, ringScale, ringScale)

        dieMeshes.forEach((die, idx) => {
          die.visible = st.stepIndex >= 0
          die.position.y = 0.1 + Math.sin(t * 2.2 + idx * 0.35) * 0.008
        })
      } else {
        rebuildGlassMatrix(modGl.pitch)
        pixelMat.emissive.copy(activeColor)
        const explode = [0.06, 0.24, 0.38, 0.16][st.stepIndex] ?? 0.2
        frontPane.position.z = THREE.MathUtils.lerp(frontPane.position.z, explode, 0.1)
        rearPane.position.z = THREE.MathUtils.lerp(rearPane.position.z, -explode, 0.1)
        mullionTop.scale.z = 1 + explode * 1.8
        mullionBottom.scale.z = 1 + explode * 1.8
        paneMat.opacity = THREE.MathUtils.clamp(1.25 - modGl.transparency / 100, 0.22, 0.55)
      }

      const idleRot = st.playing ? Math.sin(t * 0.36) * 0.22 : 0
      const targetRotY = st.dragRotY + idleRot + st.pointerX * 0.18
      const targetRotX = -st.pointerY * 0.08
      rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.08)
      rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.08)

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      shellMesh.geometry.dispose()
      fpcMesh.geometry.dispose()
      diffuserMesh.geometry.dispose()
      endCap.geometry.dispose()
      gland.geometry.dispose()
      processRing.geometry.dispose()
      frontPane.geometry.dispose()
      rearPane.geometry.dispose()
      interlayer.geometry.dispose()
      mullionTop.geometry.dispose()
      mullionBottom.geometry.dispose()
      pixelGeos.forEach((g) => g.dispose())
      shellMat.dispose()
      fpcMat.dispose()
      ledDieMat.dispose()
      diffuserMat.dispose()
      capMat.dispose()
      ringMat.dispose()
      glassFrameMat.dispose()
      paneMat.dispose()
      interlayerMat.dispose()
      pixelMat.dispose()
      shadowFloor.geometry.dispose()
      ;(shadowFloor.material as THREE.Material).dispose()
      renderer?.dispose()
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl)
      }
    }
  }, [webglReady, schematicMode])

  const handleQuoteConfiguration = () => {
    const configSummary =
      mode === 'extrusion'
        ? `${selectedExtrusion.label} (${selectedExtrusion.dims}, ${selectedExtrusion.ip}, ${selectedExtrusion.watts}) · Spectrum: ${selectedSpectrum.label} · Target Length: 100m+ OEM`
        : `Optoelectronic Glass ${selectedGlass.label} (Pitch ${selectedGlass.pitch}mm, ${selectedGlass.transparency}% Transparency, ${selectedGlass.brightness}) · Spectrum: ${selectedSpectrum.label}`
    prefillQuote(configSummary)
  }

  return (
    <div className={cn('rounded-lg border border-neutral-200 bg-white', compact ? 'p-5 md:p-7' : 'p-6 md:p-10')}>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Interactive 3D Engineering Lab</p>
          <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
            {mode === 'extrusion'
              ? 'Co-Extrusion Cross-Section & IP67 Sealing Line'
              : 'Laminated Optoelectronic Glass & Micro-Mesh Stack'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="3D assembly mode" className="inline-flex rounded-md border border-neutral-200 bg-white p-1">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'extrusion'}
              onClick={() => setMode('extrusion')}
              className={cn(
                'rounded px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap',
                mode === 'extrusion' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              Silicone Extrusion 3D
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'glass'}
              onClick={() => setMode('glass')}
              className={cn(
                'rounded px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap',
                mode === 'glass' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              Smart Glass Stack 3D
            </button>
          </div>

          {webglReady ? (
            <button
              type="button"
              onClick={() => setSchematicMode((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Layers className="size-3.5" aria-hidden="true" />
              {schematicMode ? 'Switch to WebGL 3D' : 'CAD Schematic'}
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
        {/* Left: Procedural 3D Viewport / Edge-Feathered Light Stage or Reduced-Motion/WebGL Fallback */}
        <div className="lg:col-span-7">
          <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden bg-white md:h-[410px]">
            {webglReady && !schematicMode ? (
              <div
                key="three-canvas-host"
                ref={hostRef}
                data-testid="opto-three-canvas-host"
                aria-label="Interactive 3D lighting and optoelectronic glass cross-section viewer"
                className="lab-stage h-full w-full cursor-grab active:cursor-grabbing"
              />
            ) : (
              <div
                key="three-fallback-panel"
                data-testid="opto-three-fallback"
                className="flex h-full w-full flex-col items-center justify-center rounded-md border border-neutral-200 bg-white p-4 text-center"
              >
                <svg
                  viewBox="0 0 420 210"
                  className="h-56 w-full max-w-lg"
                  role="img"
                  aria-label="Technical cross-section diagram of selected LinkedLED configuration"
                >
                  {mode === 'extrusion' ? (
                    <g>
                      <rect x="40" y="55" width="340" height="96" rx="16" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
                      <rect x="58" y="68" width="304" height="38" rx="10" fill={selectedSpectrum.hex} fillOpacity="0.45" stroke="#d1d5db" />
                      <rect x="52" y="114" width="316" height="12" fill="#d97706" />
                      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                        <rect key={i} x={72 + i * 38} y="104" width="16" height="10" rx="2" fill="#0f172a" />
                      ))}
                      <text x="210" y="182" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="600">
                        {selectedExtrusion.label} · {selectedExtrusion.dims} · {selectedExtrusion.ip} · {selectedSpectrum.label}
                      </text>
                    </g>
                  ) : (
                    <g>
                      <rect x="45" y="34" width="330" height="22" rx="4" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
                      <rect x="45" y="76" width="330" height="44" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeDasharray="5 4" />
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <circle key={i} cx={82 + i * 52} cy="98" r="6" fill={selectedSpectrum.hex === '#fff2dc' ? '#059669' : selectedSpectrum.hex} />
                      ))}
                      <rect x="45" y="138" width="330" height="22" rx="4" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
                      <text x="210" y="188" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="600">
                        {selectedGlass.label} · Pitch {selectedGlass.pitch} mm · {selectedGlass.transparency}% Transparency · {selectedSpectrum.label}
                      </text>
                    </g>
                  )}
                </svg>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {!webglReady ? 'Static Engineering Diagram (WebGL Fallback)' : 'Static Engineering Schematic View'}
                </p>
              </div>
            )}

            {/* Playback & reset controls */}
            {webglReady && !schematicMode ? (
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause 3D process simulation' : 'Play 3D process simulation'}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 text-xs font-medium text-foreground hover:border-primary hover:text-primary"
                >
                  {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                  {playing ? 'Pause' : 'Animate'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStepIndex(0)
                    stateRef.current.dragRotY = 0
                  }}
                  aria-label="Reset 3D orientation"
                  className="inline-flex size-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-foreground hover:border-primary hover:text-primary"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            ) : null}
          </div>

          {/* 4-Step Manufacturing Progress Bar */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="4-step process sequence">
            {steps.map((st, idx) => {
              const active = idx === stepIndex
              return (
                <button
                  key={st.n}
                  type="button"
                  onClick={() => {
                    setStepIndex(idx)
                    setPlaying(false)
                  }}
                  className={cn(
                    'rounded-md border p-2.5 text-left transition-colors',
                    active ? 'border-primary bg-white' : 'border-neutral-200 bg-white hover:border-neutral-300',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className={cn('font-mono text-[11px] font-semibold', active ? 'text-primary' : 'text-muted-foreground')}>
                      STEP {st.n}
                    </span>
                    <span className={cn('h-1.5 w-6 rounded-full', active ? 'bg-primary' : 'bg-neutral-200')} />
                  </div>
                  <p className="mt-1 text-xs font-semibold text-foreground">{st.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-muted-foreground">{st.detail}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Procurement Controls + Real-Time Compatibility Readout + Linked RFQ Button */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {mode === 'extrusion' ? '1. Select Profile Geometry' : '1. Select Pixel Pitch & Clarity'}
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {mode === 'extrusion'
                ? LAB_EXTRUSION_MODELS.map((m) => {
                    const active = m.id === selectedExtrusion.id
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setExtrusionId(m.id)}
                        className={cn(
                          'rounded-md border px-3 py-2.5 text-left transition-colors',
                          active ? 'border-primary bg-white ring-1 ring-primary' : 'border-neutral-200 bg-white hover:border-neutral-300',
                        )}
                      >
                        <div className="text-sm font-semibold text-foreground">{m.label}</div>
                        <div className="mt-0.5 font-mono text-xs text-muted-foreground">{m.dims}</div>
                      </button>
                    )
                  })
                : LAB_GLASS_MODELS.map((m) => {
                    const active = m.id === selectedGlass.id
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setGlassId(m.id)}
                        className={cn(
                          'rounded-md border px-3 py-2.5 text-left transition-colors',
                          active ? 'border-primary bg-white ring-1 ring-primary' : 'border-neutral-200 bg-white hover:border-neutral-300',
                        )}
                      >
                        <div className="text-sm font-semibold text-foreground">{m.label}</div>
                        <div className="mt-0.5 font-mono text-xs text-muted-foreground">{m.transparency}% Clear</div>
                      </button>
                    )
                  })}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              2. Select Spectrum / Wavelength
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
              {LAB_SPECTRUMS.map((sp) => {
                const active = sp.id === selectedSpectrum.id
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSpectrumId(sp.id)}
                    className={cn(
                      'flex min-w-0 items-center gap-2 rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors',
                      active ? 'border-primary bg-white ring-1 ring-primary text-foreground' : 'border-neutral-200 bg-white text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span
                      className="size-3.5 shrink-0 rounded-full border border-neutral-300"
                      style={{ backgroundColor: sp.hex }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{sp.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Live Readout Panel */}
          <div className="rounded-md border border-neutral-200 bg-white p-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Configuration Fit & Telemetry
            </div>
            {mode === 'extrusion' ? (
              <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-muted-foreground">Cross-Section</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-foreground">{selectedExtrusion.dims}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Rating & Power</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-foreground">{selectedExtrusion.ip} · {selectedExtrusion.watts}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">Recommended Deployment</dt>
                  <dd className="mt-1 leading-relaxed text-foreground">{selectedExtrusion.app}</dd>
                </div>
              </dl>
            ) : (
              <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-muted-foreground">Pitch / Clarity</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-foreground">{selectedGlass.pitch} mm · {selectedGlass.transparency}%</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Brightness / Substrate</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-foreground">{selectedGlass.brightness}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">Architectural Application</dt>
                  <dd className="mt-1 leading-relaxed text-foreground">{selectedGlass.app}</dd>
                </div>
              </dl>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuoteConfiguration}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Quote This Configuration
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
