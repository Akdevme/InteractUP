import { useEffect, useRef } from 'react'
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react'
import InteractUpMark from './InteractUpMark'

export default function Footer({ onNavigate, onOpenPortal }) {
  const canvasRef = useRef(null)
  const footerRef = useRef(null)

  // Autonomous moving pixel-wave matrix background across the entire footer
  useEffect(() => {
    const canvas = canvasRef.current
    const footer = footerRef.current
    if (!canvas || !footer) return
    const ctx = canvas.getContext('2d')

    const size = 28
    let cols = 0
    let rows = 0
    let rafId

    const resize = () => {
      const rect = footer.getBoundingClientRect()
      canvas.width = Math.max(rect.width, 320)
      canvas.height = Math.max(rect.height, 260)
      cols = Math.ceil(canvas.width / size)
      rows = Math.ceil(canvas.height / size)
    }
    resize()
    window.addEventListener('resize', resize)

    let t = 0
    const render = () => {
      rafId = requestAnimationFrame(render)
      t += 0.02

      ctx.fillStyle = '#1b0509'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const wave =
            Math.sin(c * 0.28 + t * 1.6) * Math.cos(r * 0.35 - t * 1.1) +
            Math.sin((c + r) * 0.22 - t) * 0.45

          if (wave > 0.35) {
            const intensity = Math.min(1, (wave - 0.35) / 1.1)
            ctx.fillStyle =
              wave > 0.92
                ? `rgba(159, 178, 172, ${intensity * 0.38})`
                : `rgba(93, 13, 24, ${intensity * 0.45})`
            ctx.fillRect(c * size + 2, r * size + 2, size - 4, size - 4)
          } else {
            ctx.fillStyle = 'rgba(255, 249, 235, 0.03)'
            ctx.fillRect(c * size + 9, r * size + 9, size - 18, size - 18)
          }
        }
      }
    }
    render()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <footer
      ref={footerRef}
      className="relative z-40 w-full bg-[#1b0509] text-[#fff9eb] border-t-4 border-[#9fb2ac] pt-16 pb-10 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Autonomous Animated Pixel Matrix Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 w-full h-full" />

      <div className="relative z-10 max-w-[1380px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#fff9eb]/20">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3 select-none">
              <div className="w-12 h-12 border-2 border-[#9fb2ac] bg-[#5d0d18]/75 backdrop-blur-sm flex items-center justify-center shrink-0">
                <InteractUpMark className="w-9 h-9 text-[#fff9eb]" />
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="font-grotesk font-bold text-4xl sm:text-5xl tracking-tight text-[#fff9eb]">
                  interact
                </span>
                <span className="font-script text-4xl sm:text-5xl text-[#9fb2ac] -ml-0.5">
                  &amp;up
                </span>
                <sup className="font-mono text-xs text-[#fff9eb]/70 ml-1">TM</sup>
              </div>
            </div>
            <p className="font-serif text-lg text-[#fff9eb]/80 mt-4 max-w-md leading-relaxed">
              A global community of student builders, speakers, and creative minds—upskilling, executing live projects, and conquering stage fear beyond limits.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://www.linkedin.com/company/interactup/"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] font-bold uppercase px-3 py-2 border border-[#fff9eb]/35 bg-[#1f060a]/50 backdrop-blur-sm hover:border-[#9fb2ac] hover:text-[#9fb2ac] transition-colors inline-flex items-center gap-1.5"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LINKEDIN
              </a>
              <a
                href="https://www.instagram.com/interactup/"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] font-bold uppercase px-3 py-2 border border-[#fff9eb]/35 bg-[#1f060a]/50 backdrop-blur-sm hover:border-[#9fb2ac] hover:text-[#9fb2ac] transition-colors inline-flex items-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5" />
                INSTAGRAM
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] font-bold tracking-widest uppercase text-[#9fb2ac] mb-4">
              QUICK NAVIGATION
            </div>
            <ul className="space-y-2.5 font-mono text-xs uppercase tracking-wider">
              {[
                { label: 'HOME LOUNGE', href: '/' },
                { label: '30S SPEAK BOOTH', href: '/booth' },
                { label: 'UNIVERSITY IMMERSION', href: '/immersion' },
                { label: 'EXPERIENCE GALLERY', href: '/gallery' },
                { label: 'CORE COMMITTEE', href: '/committee' },
                { label: 'COMMITTEE BENEFITS', href: '/committee-benefits' },
                { label: 'CIRCLE MATCHMAKER', href: '/matchmaker' },
                { label: 'STREAK ARENA', href: '/streak' },
                { label: 'ANNOUNCEMENTS', href: '/announcements' },
                { label: 'STARTUP LAUNCH', href: '/startup' },
                { label: 'MIND NUTRIENTS', href: '/nutrients' },
                { label: 'IMPACT & BRAND', href: '/impact' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.href)}
                    className="text-[#fff9eb]/85 hover:text-[#9fb2ac] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] font-bold tracking-widest uppercase text-[#9fb2ac] mb-4">
              JOIN ECOSYSTEM
            </div>
            <p className="font-serif text-base text-[#fff9eb]/80 mb-5">
              Have partnership queries or want to launch a chapter? Reach our team directly.
            </p>
            <button
              type="button"
              onClick={() => onOpenPortal('INTERACTUP WHATSAPP OFFICIAL')}
              className="w-full font-mono text-xs font-bold uppercase tracking-wider py-3 px-4 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] hover:bg-[#fff9eb] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              CHAT ON WHATSAPP
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-widest text-[#fff9eb]/60">
          <span>© 2026 INTERACTUP COMMUNITY. ALL RIGHTS RESERVED.</span>
          <span>28.6139° N, 77.2090° E • BUILT FOR SPEAKERS &amp; BUILDERS</span>
        </div>
      </div>
    </footer>
  )
}
