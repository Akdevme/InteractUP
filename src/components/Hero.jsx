import { ArrowDown, ArrowUpRight, FileText, Play } from 'lucide-react'
import HeroLaptop from './HeroLaptop'
import PixelRain from './PixelRain'

export default function Hero({ onNavigate, onOpenPortal, onWatchFilm }) {
  return (
    <section
      id="hero"
      className="hero-gradient relative min-h-[100dvh] w-full overflow-x-clip flex flex-col justify-between pt-16 sm:pt-20 pb-5 sm:pb-7 px-5 sm:px-8 lg:px-12 z-10 sticky top-0"
    >
      {/* Subtle halftone dot matrix overlay */}
      <div className="halftone-overlay pointer-events-none absolute inset-0" />

      {/* Live interactive Pixel Rain across the hero */}
      <PixelRain className="absolute inset-0 w-full h-full z-[5]" density={52} opacity={0.5} />

      {/* Top Display Wordmark */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto pt-2 sm:pt-4">
        <div className="flex items-start justify-center lg:justify-between">
          <div className="w-full text-center lg:text-left select-none leading-none">
            <h1 className="inline-flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2">
              <span
                className="font-grotesk font-bold text-[#fff9eb] tracking-[-0.055em]"
                style={{
                  fontSize: 'clamp(2.85rem, 8.6vw, 7.6rem)',
                  lineHeight: 0.88,
                  textShadow: '0 3px 0 rgba(13,13,13,0.14)',
                }}
              >
                interact
              </span>
              <span
                className="font-script text-[#fff9eb] tracking-tight"
                style={{
                  fontSize: 'clamp(2.55rem, 7.6vw, 6.6rem)',
                  lineHeight: 0.9,
                  transform: 'translateY(4%)',
                }}
              >
                &amp;up
              </span>
              <sup className="font-mono font-bold text-[#fff9eb] text-xs sm:text-base lg:text-xl -ml-1 sm:-ml-1.5 -translate-y-6 sm:-translate-y-12 lg:-translate-y-16">
                TM
              </sup>
            </h1>
          </div>
        </div>

        {/* Left sub-headline under hero display */}
        <div className="mt-3 sm:mt-4 max-w-md mx-auto lg:mx-0 text-center lg:text-left font-mono text-[10px] sm:text-xs tracking-wider uppercase text-[#fff9eb] leading-relaxed">
          <p className="inline-flex items-center justify-center lg:justify-start gap-2">
            <span className="w-2 h-2 rounded-full bg-[#9fb2ac] animate-ping shrink-0" />
            <span>A 100% FREE GLOBAL PUBLIC SPEAKING &amp; LEADERSHIP ECOSYSTEM.</span>
          </p>
          <p className="opacity-90 mt-1">6,000+ MEMBERS • 45+ CAMPUSES • PAN-INDIA &amp; GLOBAL.</p>
        </div>
      </div>

      {/* Center Interactive Three.js Exploding Pixel Laptop */}
      <div className="relative z-20 flex items-center justify-center my-1 sm:my-2 lg:-mt-4">
        <HeroLaptop />
      </div>

      {/* Bottom 3-Column Action Strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <div className="text-[#1f060a]">
          <p className="font-serif text-base sm:text-lg leading-snug font-medium max-w-xs">
            You don&apos;t have to be great to start,
            <br />
            but you have to start to be great.
          </p>
          <p className="font-mono text-[10px] tracking-widest uppercase mt-2 opacity-85">
            NO STAGE FEAR. NO BARRIERS.
          </p>
          <div className="flex items-center gap-1.5 mt-4">
            {[1, 1, 1, 1, 0, 0, 0, 0].map((filled, idx) => (
              <span
                key={idx}
                className={`w-2.5 h-2.5 border border-[#1f060a] transition-transform duration-300 hover:scale-125 ${
                  filled ? 'bg-[#1f060a]' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="hidden md:flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('#showreel')}
            aria-label="Scroll to next section"
            className="w-11 h-11 border-2 border-[#1f060a] bg-[#9fb2ac] text-[#1f060a] flex items-center justify-center brutal-shadow-sm hover:translate-y-0.5 hover:bg-[#1f060a] hover:text-[#fff9eb] transition-all cursor-pointer animate-bounce"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('/matchmaker')}
              className="font-mono text-[11px] font-bold tracking-wider uppercase px-4 py-2.5 bg-[#5d0d18] text-[#fff9eb] border-2 border-[#1f060a] brutal-shadow-sm hover:bg-[#1f060a] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              FIND YOUR CIRCLE
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onWatchFilm}
              className="font-mono text-[11px] font-bold tracking-wider uppercase px-4 py-2.5 bg-[#fff9eb] text-[#1f060a] border-2 border-[#1f060a] brutal-shadow-sm hover:bg-[#9fb2ac] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              WATCH FILM
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenPortal('COLLEGE CHAPTER & PARTNERSHIP PROSPECTUS')}
            className="group flex items-center gap-2 text-left md:text-right border-l-2 border-[#1f060a] pl-2.5 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#1f060a] shrink-0" />
            <div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-[#1f060a]/80">
                BUILDING A CHAPTER?
              </div>
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1f060a] group-hover:underline">
                DOWNLOAD 2026 PROSPECTUS <span className="opacity-60 font-normal">PDF</span>
              </div>
            </div>
          </button>

          <div className="font-mono text-[10px] tracking-widest text-[#1f060a]/75">
            28.6139° N, 77.2090° E
          </div>
        </div>
      </div>
    </section>
  )
}
