import { useEffect, useRef, useState } from 'react'
import { Minus, Play, Search, Square, X } from 'lucide-react'
import { SHOWREEL_PROMPTS } from '../data/interactupData'

export default function PixelShowreelSection({ filmOpen, onToggleFilm }) {
  const canvasRef = useRef(null)
  const sectionRef = useRef(null)
  const [pixelMode, setPixelMode] = useState('auto') // 'auto' | 'mouse'
  const mouseRef = useRef({ x: -1000, y: -1000, active: false })
  const modeRef = useRef('auto')

  // Typing search bar state
  const [promptIndex, setPromptIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    modeRef.current = pixelMode
  }, [pixelMode])

  // Auto-typing prompt loop
  useEffect(() => {
    const full = SHOWREEL_PROMPTS[promptIndex]
    const delay = isDeleting ? 28 : typedText === full ? 1600 : 52

    const timer = setTimeout(() => {
      if (!isDeleting && typedText !== full) {
        setTypedText(full.slice(0, typedText.length + 1))
      } else if (!isDeleting && typedText === full) {
        setIsDeleting(true)
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(full.slice(0, typedText.length - 1))
      } else {
        setIsDeleting(false)
        setPromptIndex((prev) => (prev + 1) % SHOWREEL_PROMPTS.length)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, promptIndex])

  // Interactive Pixel-Matrix Canvas
  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')

    const cellSize = 30
    let cols = 0
    let rows = 0
    let gridGlow = []
    let rafId

    const resize = () => {
      const rect = section.getBoundingClientRect()
      canvas.width = Math.max(rect.width, 320)
      canvas.height = Math.max(rect.height, 420)
      cols = Math.ceil(canvas.width / cellSize)
      rows = Math.ceil(canvas.height / cellSize)
      gridGlow = new Float32Array(cols * rows)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      }
    }
    const onLeave = () => {
      mouseRef.current.active = false
    }

    section.addEventListener('mousemove', onMove, { passive: true })
    section.addEventListener('mouseleave', onLeave)

    let time = 0
    const render = () => {
      rafId = requestAnimationFrame(render)
      time += 0.025

      // Deep obsidian base
      ctx.fillStyle = '#1b0509'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const bandTop = rows * 0.34
      const bandBottom = rows * 0.56

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c
          const px = c * cellSize
          const py = r * cellSize

          // Decay interactive glow
          gridGlow[idx] *= 0.92

          // Mouse ripple trail (always active when hovering)
          if (mouseRef.current.active) {
            const dx = px + cellSize / 2 - mouseRef.current.x
            const dy = py + cellSize / 2 - mouseRef.current.y
            const dist = Math.hypot(dx, dy)
            if (dist < 130) {
              const boost = (1 - dist / 130) * 1.15
              if (boost > gridGlow[idx]) gridGlow[idx] = boost
            }
          }

          // Jagged wave edge for the central black band (like screenshot 3)
          const wave = Math.sin(c * 0.55 + (modeRef.current === 'auto' ? time * 1.8 : 0)) * 0.85
          const inDarkBand = r > bandTop + wave && r < bandBottom - wave

          const glow = Math.min(gridGlow[idx], 1)

          if (inDarkBand && glow < 0.15) {
            // Subtle drifting auto-pixel flecks inside the black band
            if (modeRef.current === 'auto') {
              const pulse = Math.sin(c * 1.7 + r * 2.3 + time * 2.6)
              if (pulse > 0.93) {
                ctx.fillStyle = '#5d0d18'
                ctx.fillRect(px + 2, py + 2, cellSize - 4, cellSize - 4)
              }
            }
            continue
          }

          // Crimson halftone outer matrix blocks
          const baseRed = glow > 0.1 ? `rgba(${Math.round(93 + glow * 66)}, ${Math.round(13 + glow * 165)}, ${Math.round(24 + glow * 148)}, ${0.95})` : '#6b121e'

          ctx.fillStyle = baseRed
          ctx.fillRect(px + 1, py + 1, cellSize - 2, cellSize - 2)

          // Inner dark pixel square (signature mosaic look from screenshot 3)
          if (glow < 0.55) {
            const innerRatio = modeRef.current === 'auto' ? 0.34 + Math.max(0, Math.sin(c * 0.4 + r * 0.4 + time * 1.5)) * 0.12 : 0.36
            const pad = Math.round(cellSize * innerRatio)
            ctx.fillStyle = '#1a0508'
            ctx.fillRect(px + pad, py + pad, cellSize - pad * 2, cellSize - pad * 2)
          }
        }
      }
    }
    render()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      section.removeEventListener('mousemove', onMove)
      section.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative z-20 w-full min-h-[92vh] bg-[#1b0509] flex flex-col items-center justify-center py-20 sm:py-28 px-4 sm:px-8 border-t-4 border-[#1f060a] overflow-hidden"
    >
      {/* Interactive Pixel Matrix Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Top right interactive mode badge */}
      <div className="relative z-10 max-w-[1040px] w-full flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] sm:text-xs tracking-widest uppercase bg-[#1f060a] text-[#fff9eb] border border-[#9fb2ac] px-2.5 py-1">
          §00 // INTERACTIVE PIXEL MATRIX
        </span>
        <button
          type="button"
          onClick={() => setPixelMode((m) => (m === 'auto' ? 'mouse' : 'auto'))}
          className="font-mono text-[10px] sm:text-xs tracking-wider uppercase bg-[#fff9eb] text-[#1f060a] border-2 border-[#1f060a] px-3 py-1 brutal-shadow-sm hover:bg-[#9fb2ac] transition-colors cursor-pointer"
        >
          GRID: {pixelMode === 'auto' ? 'AUTO + MOUSE' : 'MOUSE ONLY'}
        </button>
      </div>

      {/* Retro OS Window Frame */}
      <div className="relative z-10 max-w-[1040px] w-full bg-[#fff9eb] border-[3px] border-[#1f060a] brutal-shadow-lg">
        {/* Orange Title Bar */}
        <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-[#9fb2ac] border-b-[3px] border-[#1f060a]">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-[#5d0d18] border border-[#1f060a]" />
            <span className="w-3.5 h-3.5 rounded-sm bg-[#fff9eb] border border-[#1f060a]" />
            <span className="w-3.5 h-3.5 rounded-sm bg-[#16c96c] border border-[#1f060a]" />
            <span className="ml-2 font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#1f060a]">
              INTERACTUP™ SHOWREEL.MOV
            </span>
          </div>
          <div className="flex items-center gap-2 text-[#1f060a]">
            <Minus className="w-3.5 h-3.5" />
            <Square className="w-3 h-3" />
            <X className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Window Screen Body */}
        <div className="relative aspect-[16/9] w-full bg-[#5d0d18] flex flex-col items-center justify-center p-6 sm:p-12 overflow-hidden">
          {filmOpen ? (
            <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#1f060a] border-2 border-[#fff9eb] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=80"
                alt="InteractUp stage showcase"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              />
              <div className="relative z-10 text-center px-6">
                <div className="font-mono text-xs tracking-widest uppercase text-[#9fb2ac] mb-2">
                  ● NOW PLAYING — INTERACTUP 2026 REEL
                </div>
                <h3 className="font-display text-3xl sm:text-5xl text-[#fff9eb] tracking-wide mb-4">
                  6,000+ VOICES. ZERO STAGE FEAR.
                </h3>
                <button
                  type="button"
                  onClick={() => onToggleFilm(false)}
                  className="font-mono text-xs font-bold uppercase px-4 py-2 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#1f060a] hover:bg-[#fff9eb] transition-colors cursor-pointer"
                >
                  ← BACK TO PROMPT BAR
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Massive centered pill search bar (just like screenshot 3!) */}
              <div className="w-full max-w-2xl bg-[#160407] rounded-full px-5 sm:px-8 py-4 sm:py-6 flex items-center gap-3 sm:gap-5 border-2 border-[#1f060a] shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
                <Search className="w-6 h-6 sm:w-9 sm:h-9 text-[#fff9eb] shrink-0" />
                <div className="font-grotesk text-lg sm:text-2xl lg:text-3xl font-medium text-[#9fb2ac] truncate">
                  {typedText}
                  <span className="inline-block w-[3px] h-5 sm:h-7 bg-[#9fb2ac] ml-1 align-middle animate-blink" />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleFilm(true)}
                className="mt-8 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3 bg-[#1f060a] text-[#fff9eb] border-2 border-[#fff9eb] brutal-shadow-sm hover:bg-[#9fb2ac] hover:text-[#1f060a] hover:border-[#1f060a] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                [ WATCH FILM ]
              </button>
            </>
          )}
        </div>
      </div>

      {/* Hint text */}
      <div className="relative z-10 mt-5 font-mono text-[10px] tracking-widest uppercase text-[#fff9eb]/75">
        MOVE YOUR CURSOR ACROSS THE PIXEL MATRIX • SCROLL TO PEEL OPEN THE MANIFESTO ↓
      </div>
    </section>
  )
}
