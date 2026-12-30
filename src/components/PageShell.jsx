import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import DecryptText from './DecryptText'

const QUICK_ROUTES = [
  { label: 'HOME', path: '/' },
  { label: 'SPEAK BOOTH', path: '/booth' },
  { label: 'IMMERSION', path: '/immersion' },
  { label: 'GALLERY', path: '/gallery' },
  { label: 'COMMITTEE', path: '/committee' },
  { label: 'BENEFITS', path: '/committee-benefits' },
  { label: 'MATCHMAKER', path: '/matchmaker' },
  { label: 'STREAK ARENA', path: '/streak' },
  { label: 'ANNOUNCEMENTS', path: '/announcements' },
  { label: 'STARTUP', path: '/startup' },
  { label: 'MIND NUTRIENTS', path: '/nutrients' },
  { label: 'IMPACT', path: '/impact' },
]

export default function PageShell({
  kicker,
  title,
  subtitle,
  currentPath,
  onNavigate,
  onOpenPortal,
  ctaLabel = 'JOIN ECOSYSTEM',
  ctaPortalTitle,
  children,
}) {
  return (
    <div className="min-h-screen w-full bg-[#fff9eb] text-[#1f060a]">
      {/* Editorial Bloodstone Header Banner */}
      <section className="hero-gradient relative pt-24 sm:pt-28 pb-12 sm:pb-16 px-5 sm:px-8 lg:px-12 border-b-4 border-[#1f060a] overflow-hidden">
        <div className="halftone-overlay pointer-events-none absolute inset-0" />

        <div className="relative z-10 max-w-[1380px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-mono text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 bg-[#1f060a] text-[#fff9eb] border-2 border-[#fff9eb] hover:bg-[#9fb2ac] hover:text-[#1f060a] hover:border-[#1f060a] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              BACK TO HOME LOUNGE
            </button>

            <span className="font-mono text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 bg-[#fff9eb]/90 text-[#1f060a] border-2 border-[#1f060a] brutal-shadow-sm">
              {kicker}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-4xl">
              <h1
                className="font-display uppercase tracking-tight text-[#fff9eb] leading-[0.94]"
                style={{
                  fontSize: 'clamp(2.6rem, 6.5vw, 5.5rem)',
                  textShadow: '0 3px 0 rgba(13,13,13,0.18)',
                }}
              >
                <DecryptText text={title} triggerKey={1} speed={14} />
              </h1>
              {subtitle && (
                <p className="font-serif text-lg sm:text-xl text-[#fff9eb]/90 mt-4 max-w-2xl leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>

            {onOpenPortal && (
              <button
                type="button"
                onClick={() => onOpenPortal(ctaPortalTitle || title)}
                className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#1f060a] brutal-shadow-sm hover:bg-[#fff9eb] transition-colors inline-flex items-center gap-2 cursor-pointer w-fit"
              >
                {ctaLabel}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Route Switcher Strip */}
          <div className="mt-8 pt-5 border-t border-[#fff9eb]/25 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {QUICK_ROUTES.map((r) => {
              const active = currentPath === r.path
              return (
                <button
                  key={r.path}
                  type="button"
                  onClick={() => onNavigate(r.path)}
                  className={`shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 border-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1f060a] text-[#9fb2ac] border-[#fff9eb]'
                      : 'bg-[#fff9eb]/85 text-[#1f060a] border-[#1f060a] hover:bg-[#9fb2ac]'
                  }`}
                >
                  {r.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Page Body */}
      <div className="relative z-20">{children}</div>
    </div>
  )
}
