import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function createScreenTexture() {
  const w = 512
  const h = 320
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#1b0509'
  ctx.fillRect(0, 0, w, h)

  // Subtle pixel grid
  ctx.fillStyle = 'rgba(159, 178, 172, 0.14)'
  for (let y = 8; y < h; y += 16) {
    for (let x = 8; x < w; x += 16) {
      ctx.fillRect(x, y, 2, 2)
    }
  }

  // Retro orange title bar
  ctx.fillStyle = '#9fb2ac'
  ctx.fillRect(0, 0, w, 34)
  ctx.fillStyle = '#5d0d18'
  ctx.fillRect(12, 9, 16, 16)
  ctx.fillStyle = '#fff9eb'
  ctx.fillRect(36, 9, 16, 16)
  ctx.fillStyle = '#16c96c'
  ctx.fillRect(60, 9, 16, 16)
  ctx.fillStyle = '#1f060a'
  ctx.font = 'bold 16px "IBM Plex Mono", monospace'
  ctx.textAlign = 'left'
  ctx.fillText('INTERACTUP™ // EXPLODED VIEW', 90, 22)

  // Speech bubble emblem
  ctx.strokeStyle = '#9fb2ac'
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.ellipse(w / 2 + 24, 130, 56, 40, 0, 0, Math.PI * 2)
  ctx.stroke()

  ctx.fillStyle = '#fff9eb'
  ctx.strokeStyle = '#1f060a'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.ellipse(w / 2 - 20, 118, 62, 44, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()

  // 3 pixel dots
  ctx.fillStyle = '#1f060a'
  ctx.fillRect(w / 2 - 48, 111, 13, 13)
  ctx.fillStyle = '#5d0d18'
  ctx.fillRect(w / 2 - 26, 111, 13, 13)
  ctx.fillStyle = '#1f060a'
  ctx.fillRect(w / 2 - 4, 111, 13, 13)

  ctx.fillStyle = '#fff9eb'
  ctx.font = 'bold 40px "Space Grotesk", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('InteractUP™', w / 2, 232)

  ctx.fillStyle = '#9fb2ac'
  ctx.font = 'bold 16px "IBM Plex Mono", monospace'
  ctx.fillText('CPU • FAN • PCB • SPEAKERS • KEYS', w / 2, 268)

  ctx.strokeStyle = '#fff9eb'
  ctx.lineWidth = 6
  ctx.strokeRect(3, 3, w - 6, h - 6)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createPCBTexture() {
  const s = 512
  const canvas = document.createElement('canvas')
  canvas.width = s
  canvas.height = s
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#26080d'
  ctx.fillRect(0, 0, s, s)

  // Orange & cream circuit trace lines
  ctx.strokeStyle = 'rgba(159, 178, 172, 0.55)'
  ctx.lineWidth = 3
  for (let i = 32; i < s; i += 32) {
    ctx.beginPath()
    ctx.moveTo(i, 20)
    ctx.lineTo(i, s - 20)
    ctx.stroke()
    if (i % 64 === 0) {
      ctx.beginPath()
      ctx.moveTo(20, i)
      ctx.lineTo(s - 20, i)
      ctx.stroke()
    }
  }

  // Pixel solder pads
  ctx.fillStyle = '#fff9eb'
  for (let y = 32; y < s; y += 64) {
    for (let x = 32; x < s; x += 64) {
      ctx.fillRect(x - 4, y - 4, 8, 8)
    }
  }

  ctx.strokeStyle = '#9fb2ac'
  ctx.lineWidth = 8
  ctx.strokeRect(4, 4, s - 8, s - 8)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function addWireOutline(mesh, color = 0xfff9eb) {
  const wire = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry),
    new THREE.LineBasicMaterial({ color }),
  )
  mesh.add(wire)
}

export default function HeroLaptop({ compact = false, forceAutoExplode = false }) {
  const containerRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [lockedOpen, setLockedOpen] = useState(false)
  const [isAutoOpen, setIsAutoOpen] = useState(false)

  const stateRef = useRef({
    hovered: false,
    lockedOpen: false,
    dragging: false,
    dragDistance: 0,
    lastX: 0,
    lastY: 0,
    targetRotX: compact ? 0.38 : 0.42,
    targetRotY: compact ? -0.58 : -0.55,
    mouseX: 0,
    mouseY: 0,
  })

  useEffect(() => {
    stateRef.current.hovered = hovered
  }, [hovered])

  useEffect(() => {
    stateRef.current.lockedOpen = lockedOpen
  }, [lockedOpen])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const width = container.clientWidth || (compact ? 420 : 680)
    const height = container.clientHeight || (compact ? 310 : 480)

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
    camera.position.set(0, 1.35, compact ? 9.8 : 9.4)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0xffffff, 1.1)
    scene.add(ambient)
    const dir1 = new THREE.DirectionalLight(0xfff9eb, 0.9)
    dir1.position.set(5, 8, 6)
    scene.add(dir1)
    const dir2 = new THREE.DirectionalLight(0x9fb2ac, 0.65)
    dir2.position.set(-5, -2, 5)
    scene.add(dir2)

    const root = new THREE.Group()
    scene.add(root)

    // Store layers that explode vertically & outward along offset vectors
    const explodingParts = []
    const registerPart = (obj, explodeVec) => {
      obj.userData.basePos = obj.position.clone()
      obj.userData.explodeVec = new THREE.Vector3(...explodeVec)
      root.add(obj)
      explodingParts.push(obj)
    }

    // ─── 1. BOTTOM CHASSIS SHELL (Skeleton Frame) ───
    const chassis = new THREE.Group()
    const chassisMesh = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.14, 2.3),
      new THREE.MeshBasicMaterial({ color: 0x1f060a, transparent: true, opacity: 0.72 }),
    )
    addWireOutline(chassisMesh, 0xfff9eb)
    chassis.add(chassisMesh)
    // Corner pixel feet
    for (const fx of [-1.45, 1.45]) {
      for (const fz of [-0.95, 0.95]) {
        const foot = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.08, 0.24),
          new THREE.MeshBasicMaterial({ color: 0x9fb2ac }),
        )
        foot.position.set(fx, -0.1, fz)
        chassis.add(foot)
      }
    }
    chassis.position.set(0, -0.45, 0)
    registerPart(chassis, [0, -1.05, 0])

    // ─── 2. BATTERY PACK (Segmented Voxel Cells) ───
    const battery = new THREE.Group()
    for (let i = 0; i < 3; i++) {
      const cell = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.1, 0.62),
        new THREE.MeshBasicMaterial({ color: i === 1 ? 0x9fb2ac : 0x5d0d18 }),
      )
      cell.position.set((i - 1) * 0.84, 0, 0)
      addWireOutline(cell, 0xfff9eb)
      battery.add(cell)
    }
    battery.position.set(0, -0.32, 0.66)
    registerPart(battery, [0, -0.58, 0.82])

    // ─── 3. MOTHERBOARD / PCB ───
    const pcbTex = createPCBTexture()
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.06, 1.25),
      new THREE.MeshBasicMaterial({ map: pcbTex }),
    )
    addWireOutline(pcb, 0x9fb2ac)
    pcb.position.set(0, -0.25, -0.38)
    registerPart(pcb, [0, -0.15, -0.4])

    // ─── 4. PROCESSOR / CPU CHIP (Glowing Orange Core + Pins) ───
    const cpu = new THREE.Group()
    const cpuBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.12, 0.62),
      new THREE.MeshBasicMaterial({ color: 0x1f060a }),
    )
    addWireOutline(cpuBody, 0x9fb2ac)
    cpu.add(cpuBody)
    const cpuDie = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.05, 0.32),
      new THREE.MeshBasicMaterial({ color: 0x9fb2ac }),
    )
    cpuDie.position.y = 0.08
    addWireOutline(cpuDie, 0xfff9eb)
    cpu.add(cpuDie)
    // Corner gold pins
    for (const px of [-0.28, 0, 0.28]) {
      for (const pz of [-0.28, 0.28]) {
        const pin = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.08, 0.06),
          new THREE.MeshBasicMaterial({ color: 0xfff9eb }),
        )
        pin.position.set(px, -0.07, pz)
        cpu.add(pin)
      }
    }
    cpu.position.set(-0.22, -0.15, -0.42)
    registerPart(cpu, [-0.55, 0.45, -0.5])

    // ─── 5. SPINNING COOLING FAN ───
    const fanGroup = new THREE.Group()
    const shroud = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.1, 0.76),
      new THREE.MeshBasicMaterial({ color: 0x1f060a, transparent: true, opacity: 0.75 }),
    )
    addWireOutline(shroud, 0xfff9eb)
    fanGroup.add(shroud)
    const rotor = new THREE.Group()
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.14, 8),
      new THREE.MeshBasicMaterial({ color: 0x9fb2ac }),
    )
    rotor.add(hub)
    for (let b = 0; b < 6; b++) {
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.04, 0.1),
        new THREE.MeshBasicMaterial({ color: b % 2 === 0 ? 0xfff9eb : 0x7c1523 }),
      )
      const angle = (b / 6) * Math.PI * 2
      blade.position.set(Math.cos(angle) * 0.18, 0.03, Math.sin(angle) * 0.18)
      blade.rotation.y = -angle + 0.45
      rotor.add(blade)
    }
    fanGroup.add(rotor)
    fanGroup.position.set(0.86, -0.14, -0.45)
    registerPart(fanGroup, [0.92, 0.32, -0.68])

    // ─── 6. TWIN RAM STICKS ───
    const ram = new THREE.Group()
    for (let r = 0; r < 2; r++) {
      const stick = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.08, 0.16),
        new THREE.MeshBasicMaterial({ color: r === 0 ? 0x5d0d18 : 0x9fb2ac }),
      )
      stick.position.set(0, 0, r * 0.24)
      addWireOutline(stick, 0xfff9eb)
      ram.add(stick)
    }
    ram.position.set(-0.98, -0.14, -0.25)
    registerPart(ram, [-1.1, 0.2, -0.15])

    // ─── 7. LEFT & RIGHT SPEAKERS ───
    const makeSpeaker = () => {
      const sp = new THREE.Group()
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.18, 0.88),
        new THREE.MeshBasicMaterial({ color: 0x1f060a }),
      )
      addWireOutline(box, 0x9fb2ac)
      sp.add(box)
      for (let k = -1; k <= 1; k++) {
        const cone = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.06, 0.14),
          new THREE.MeshBasicMaterial({ color: 0xfff9eb }),
        )
        cone.position.set(0, 0.1, k * 0.26)
        sp.add(cone)
      }
      return sp
    }
    const speakerL = makeSpeaker()
    speakerL.position.set(-1.55, -0.15, 0.45)
    registerPart(speakerL, [-0.95, 0.12, 0.45])

    const speakerR = makeSpeaker()
    speakerR.position.set(1.55, -0.15, 0.45)
    registerPart(speakerR, [0.95, 0.12, 0.45])

    // ─── 8. KEYBOARD DECK (Pixel Keycaps + Trackpad) ───
    const keyboard = new THREE.Group()
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(3.32, 0.07, 2.2),
      new THREE.MeshBasicMaterial({ color: 0x2b090f, transparent: true, opacity: 0.78 }),
    )
    addWireOutline(deck, 0xfff9eb)
    keyboard.add(deck)
    // Pixel keycap grid (4 rows x 10 cols)
    const keyGeo = new THREE.BoxGeometry(0.22, 0.06, 0.18)
    for (let kr = 0; kr < 4; kr++) {
      for (let kc = 0; kc < 10; kc++) {
        const keyMat = new THREE.MeshBasicMaterial({
          color: (kr === 2 && kc === 4) || (kr === 1 && kc === 8) ? 0x9fb2ac : 0xfff9eb,
        })
        const key = new THREE.Mesh(keyGeo, keyMat)
        key.position.set(-1.18 + kc * 0.262, 0.06, -0.68 + kr * 0.25)
        keyboard.add(key)
      }
    }
    // Trackpad outline
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.04, 0.56),
      new THREE.MeshBasicMaterial({ color: 0x5d0d18, transparent: true, opacity: 0.65 }),
    )
    pad.position.set(0, 0.045, 0.58)
    addWireOutline(pad, 0xfff9eb)
    keyboard.add(pad)
    keyboard.position.set(0, -0.02, 0)
    registerPart(keyboard, [0, 0.68, 0.25])

    // ─── 9. SCREEN LID + BEZEL FRAME ───
    const screenTex = createScreenTexture()
    const lidPivot = new THREE.Group()
    lidPivot.position.set(0, 0.05, -1.12)
    lidPivot.rotation.x = -0.34

    const lidBack = new THREE.Mesh(
      new THREE.BoxGeometry(3.38, 2.08, 0.09),
      new THREE.MeshBasicMaterial({ color: 0x1f060a, transparent: true, opacity: 0.85 }),
    )
    lidBack.position.set(0, 1.04, 0)
    addWireOutline(lidBack, 0xfff9eb)
    lidPivot.add(lidBack)

    const displayPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.1, 1.84),
      new THREE.MeshBasicMaterial({ map: screenTex }),
    )
    displayPlane.position.set(0, 1.04, 0.055)
    lidPivot.add(displayPlane)

    registerPart(lidPivot, [0, 0.52, -0.78])

    // ─── 10. FLOATING SCREEN OUTLINE FRAME (Explodes Forward) ───
    const screenOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(3.38, 2.08, 0.04)),
      new THREE.LineBasicMaterial({ color: 0x9fb2ac }),
    )
    screenOutline.position.set(0, 1.04, -0.96)
    screenOutline.rotation.x = -0.34
    registerPart(screenOutline, [0, 0.72, -0.18])

    // Global mouse listeners
    const onMove = (e) => {
      stateRef.current.mouseX = (e.clientX / window.innerWidth) * 2 - 1
      stateRef.current.mouseY = (e.clientY / window.innerHeight) * 2 - 1
      if (stateRef.current.dragging) {
        const dx = e.clientX - stateRef.current.lastX
        const dy = e.clientY - stateRef.current.lastY
        stateRef.current.dragDistance += Math.abs(dx) + Math.abs(dy)
        stateRef.current.targetRotY += dx * 0.0085
        stateRef.current.targetRotX += dy * 0.0085
        stateRef.current.lastX = e.clientX
        stateRef.current.lastY = e.clientY
      }
    }
    const onUp = () => {
      stateRef.current.dragging = false
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseup', onUp)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || (compact ? 260 : 480)
      const h = container.clientHeight || (compact ? 210 : 380)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId
    const clock = new THREE.Clock()
    let explode = 0
    let lastAuto = false

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Cooling fan spins continuously!
      rotor.rotation.y = t * 9.5

      // Auto breathing explode cycle
      const wave = Math.sin(t * 0.95)
      const autoOpen = wave > 0.15 ? Math.min(1, (wave - 0.15) / 0.45) : 0
      const nowAuto = autoOpen > 0.35
      if (nowAuto !== lastAuto) {
        lastAuto = nowAuto
        setIsAutoOpen(nowAuto)
      }

      const target =
        stateRef.current.hovered || stateRef.current.lockedOpen
          ? 1
          : forceAutoExplode
            ? 0.4 + autoOpen * 0.58
            : autoOpen * 0.92
      explode += (target - explode) * 0.07

      for (const part of explodingParts) {
        part.position.copy(part.userData.basePos).addScaledVector(part.userData.explodeVec, explode)
      }

      root.position.y = Math.sin(t * 1.25) * 0.08 + 0.16
      const autoYaw = Math.sin(t * 0.42) * 0.36
      const wantX = stateRef.current.targetRotX + stateRef.current.mouseY * 0.2
      const wantY = stateRef.current.targetRotY + stateRef.current.mouseX * 0.35 + autoYaw

      root.rotation.x += (wantX - root.rotation.x) * 0.055
      root.rotation.y += (wantY - root.rotation.y) * 0.055

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('resize', onResize)
      screenTex.dispose()
      pcbTex.dispose()
      keyGeo.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [compact, forceAutoExplode])

  const label = lockedOpen
    ? 'PARTS LOCKED OPEN • CLICK TO ASSEMBLE'
    : hovered || isAutoOpen
      ? 'EXPLODED: FAN • CPU • PCB • KEYS • SPEAKERS'
      : 'INTERACTIVE 3D PIXEL LAPTOP • DRAG / CLICK'

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseDown={(e) => {
        e.stopPropagation()
        stateRef.current.dragging = true
        stateRef.current.dragDistance = 0
        stateRef.current.lastX = e.clientX
        stateRef.current.lastY = e.clientY
      }}
      onClick={(e) => {
        e.stopPropagation()
        // Only toggle lock if this was a real click, not a drag-to-spin
        if (stateRef.current.dragDistance < 8) {
          setLockedOpen((v) => !v)
        }
      }}
      title="Interactive 3D Exploding Pixel Laptop — hover, drag, or click"
      className={
        compact
          ? 'relative w-[300px] h-[220px] sm:w-[420px] sm:h-[300px] md:w-[480px] md:h-[330px] cursor-grab active:cursor-grabbing select-none'
          : 'relative w-[300px] h-[230px] sm:w-[440px] sm:h-[310px] lg:w-[540px] lg:h-[340px] xl:w-[620px] xl:h-[390px] max-h-[44vh] cursor-grab active:cursor-grabbing select-none'
      }
    >
      {!compact && (
        <div className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest uppercase text-[#1f060a] bg-[#fff9eb]/92 px-3 py-0.5 border border-[#1f060a] brutal-shadow-sm whitespace-nowrap">
          {label}
        </div>
      )}
    </div>
  )
}
