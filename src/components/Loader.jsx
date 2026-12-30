import { useEffect, useRef, useState } from 'react'
import HeroLaptop from './HeroLaptop'

const BOOT_LINES = [
  'INITIALIZING 3D STAGE CUBE...',
  'SYNCING PIXEL MATRIX RAIN...',
  'LOADING 45+ CAMPUS CHAPTERS...',
  'READY — 6,000+ VOICES LIVE.',
]

export default function Loader({ onComplete }) {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000, active: false })
  const [progress, setProgress] = useState(0)
  const [autoMode, setAutoMode] = useState(true)
  const [exiting, setExiting] = useState(false)
  const autoModeRef = useRef(true)

  useEffect(() => {
    autoModeRef.current = autoMode
  }, [autoMode])

  // Progress counter 0 -> 100
  useEffect(() => {
    const start = performance.now()
    const duration = 2200
    let rafId

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (pct < 100) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setExiting(true)
          setTimeout(() => onComplete?.(), 650)
        }, 240)
      }
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete])

  // Interactive Pixel Rain Canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const size = 22
    let cols = 0
    let rows = 0
    let drops = []
    let trail = []
    let rafId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      cols = Math.ceil(canvas.width / size)
      rows = Math.ceil(canvas.height / size)
      drops = Array.from({ length: cols }, () => ({
        y: Math.random() * -rows,
        speed: 0.14 + Math.random() * 0.28,
        len: 4 + Math.floor(Math.random() * 8),
        color: Math.random() > 0.3 ? '#9fb2ac' : '#7c1523',
      }))
      trail = new Float32Array(cols * rows)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true }
    }
    const onTouch = (e) => {
      if (e.touches[0]) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, active: true }
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })

    const draw = () => {
      rafId = requestAnimationFrame(draw)
      ctx.fillStyle = 'rgba(27, 5, 9, 0.34)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Faint grid skeleton
      ctx.fillStyle = 'rgba(124, 21, 35, 0.08)'
      for (let r = 0; r < rows; r += 2) {
        for (let c = 0; c < cols; c += 2) {
          ctx.fillRect(c * size + 6, r * size + 6, size - 12, size - 12)
        }
      }

      // Mouse trail ignition
      if (mouseRef.current.active) {
        const mc = Math.floor(mouseRef.current.x / size)
        const mr = Math.floor(mouseRef.current.y / size)
        for (let dy = -3; dy <= 3; dy++) {
          for (let dx = -3; dx <= 3; dx++) {
            const c = mc + dx
            const r = mr + dy
            if (c >= 0 && c < cols && r >= 0 && r < rows) {
              const dist = Math.hypot(dx, dy)
              if (dist <= 3.2) {
                const idx = r * cols + c
                trail[idx] = Math.max(trail[idx], 1 - dist / 3.5)
              }
            }
          }
        }
      }

      // Render mouse interactive pixels
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c
          if (trail[idx] > 0.04) {
            const g = trail[idx]
            ctx.fillStyle =
              g > 0.65
                ? `rgba(255, 249, 235, ${g})`
                : `rgba(159, 178, 172, ${g * 0.9})`
            ctx.fillRect(c * size + 2, r * size + 2, size - 4, size - 4)
            trail[idx] *= 0.91
          }
        }
      }

      // Auto pixel rain drops
      if (autoModeRef.current) {
        for (let c = 0; c < cols; c++) {
          const d = drops[c]
          d.y += d.speed
          const headRow = Math.floor(d.y)
          for (let k = 0; k < d.len; k++) {
            const r = headRow - k
            if (r >= 0 && r < rows) {
              const alpha = (1 - k / d.len) * (k === 0 ? 0.95 : 0.45)
              ctx.fillStyle =
                k === 0
                  ? `rgba(255, 249, 235, ${alpha})`
                  : d.color === '#9fb2ac'
                    ? `rgba(159, 178, 172, ${alpha})`
                    : `rgba(124, 21, 35, ${alpha})`
              ctx.fillRect(c * size + 3, r * size + 3, size - 6, size - 6)
            }
          }
          if (headRow - d.len > rows) {
            d.y = -Math.random() * 14
            d.speed = 0.14 + Math.random() * 0.28
          }
        }
      }
    }
    draw()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('touchmove', onTouch)
    }
  }, [])

  const bootIdx = Math.min(BOOT_LINES.length - 1, Math.floor((progress / 100) * BOOT_LINES.length))

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1b0509] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Center Boot Card with Unified 3D Exploding Pixel Laptop */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-xl w-full">
        <div className="mb-1 flex items-center justify-center">
          <HeroLaptop compact forceAutoExplode />
        </div>

        <div className="flex items-baseline gap-0.5 mb-2">
          <span className="font-grotesk font-bold text-3xl sm:text-4xl text-[#fff9eb] tracking-tight">
            interact
          </span>
          <span className="font-script text-3xl sm:text-4xl text-[#9fb2ac]">&amp;up</span>
          <sup className="font-mono text-xs text-[#fff9eb]/70 ml-1">TM</sup>
        </div>

        <div className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#9fb2ac] mb-5 h-4">
          {BOOT_LINES[bootIdx]}
        </div>

        {/* Brutalist Pixel Progress Bar */}
        <div className="w-full h-6 border-2 border-[#fff9eb] bg-[#1f060a]/90 p-1 flex items-center gap-[3px]">
          {Array.from({ length: 20 }).map((_, idx) => {
            const filled = progress >= (idx + 1) * 5
            return (
              <span
                key={idx}
                className={`flex-1 h-full transition-colors duration-150 ${
                  filled ? (idx > 14 ? 'bg-[#9fb2ac]' : 'bg-[#fff9eb]') : 'bg-[#fff9eb]/12'
                }`}
              />
            )
          })}
        </div>

        <div className="w-full flex items-center justify-between mt-3 font-mono text-xs text-[#fff9eb]">
          <button
            type="button"
            onClick={() => setAutoMode((v) => !v)}
            className="text-[10px] tracking-wider uppercase px-2.5 py-1 border border-[#fff9eb]/45 hover:border-[#9fb2ac] hover:text-[#9fb2ac] transition-colors cursor-pointer"
          >
            PIXELS: {autoMode ? 'AUTO + MOUSE' : 'MOUSE ONLY'}
          </button>
          <span className="font-bold text-[#9fb2ac] tabular-nums">{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={() => {
          setExiting(true)
          setTimeout(() => onComplete?.(), 500)
        }}
        className="relative z-10 mt-10 font-mono text-[10px] uppercase tracking-widest text-[#fff9eb]/60 hover:text-[#9fb2ac] underline underline-offset-4 cursor-pointer"
      >
        MOVE MOUSE TO PLAY • [ SKIP LOADER ]
      </button>
    </div>
  )
}
