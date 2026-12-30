import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { CHAPTER_BENEFITS, PATHWAYS } from '../data/interactupData'

const PIXEL_COLORS = ['#1f060a', '#5d0d18', '#9fb2ac', '#1f060a', '#7c1523', '#9fb2ac']

export default function PathwaysSection({ onOpenPortal }) {
  const [slide, setSlide] = useState(0)
  const [bursting, setBursting] = useState(false)
  const total = CHAPTER_BENEFITS.length

  const triggerPixelBurst = (nextIndex) => {
    if (bursting) return
    setBursting(true)
    // Midway through the pixel burst swap content
    setTimeout(() => {
      setSlide(nextIndex)
    }, 170)
    // Clear burst pixels
    setTimeout(() => {
      setBursting(false)
    }, 460)
  }

  const prev = () => triggerPixelBurst((slide - 1 + total) % total)
  const next = () => triggerPixelBurst((slide + 1) % total)

  const visible = [
    CHAPTER_BENEFITS[slide],
    CHAPTER_BENEFITS[(slide + 1) % total],
    CHAPTER_BENEFITS[(slide + 2) % total],
  ]

  return (
    <section
      id="pathways"
      className="relative z-30 w-full bg-[#fff9eb] py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-t-2 border-[#1f060a]"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Our Work Promise: 3 Pathways */}
        <div className="pb-6 border-b-2 border-[#1f060a] flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#7c1523]">
              §04 — OUR WORK PROMISE
            </span>
            <h2
              className="font-display uppercase tracking-tight text-[#1f060a] mt-1 leading-[0.95]"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)' }}
            >
              DEVELOPMENT &amp; HAPPINESS
            </h2>
          </div>
          <p className="font-serif text-lg text-[#52625e] max-w-sm">
            Dedicated pathways built to accelerate career readiness, execution, and authentic growth.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {PATHWAYS.map((p, idx) => (
            <div
              key={p.id}
              className={`border-2 border-[#1f060a] p-6 sm:p-7 brutal-shadow flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                idx === 1 ? 'bg-[#e9efed]' : idx === 2 ? 'bg-[#9fb2ac]' : 'bg-[#fff9eb]'
              }`}
            >
              <div>
                <span className="font-mono text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 bg-[#1f060a] text-[#fff9eb]">
                  {p.tag}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl tracking-tight text-[#1f060a] mt-4 mb-3 leading-tight">
                  {p.title}
                </h3>
                <p className="font-serif text-base leading-relaxed text-[#262f2c]">
                  {p.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenPortal(`${p.tag} PATHWAY`)}
                className="mt-6 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1f060a] inline-flex items-center gap-1 hover:underline cursor-pointer w-fit"
              >
                EXPLORE PATHWAY <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* College & University Chapter Carousel with Pixel-Burst Transition */}
        <div className="mt-16 border-2 border-[#1f060a] bg-[#e9efed] brutal-shadow-lg p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b-2 border-[#1f060a]">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-bold tracking-widest uppercase text-[#7c1523] mb-2">
                COLLEGE &amp; UNIVERSITY PARTNERSHIPS
              </div>
              <h3 className="font-display text-3xl sm:text-5xl text-[#1f060a] leading-[0.98]">
                LAUNCH AN OFFICIAL INTERACTUP CHAPTER ON YOUR CAMPUS
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenPortal('OPEN A COLLEGE COLLAB')}
                className="font-mono text-xs font-bold uppercase px-4 py-3 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#5d0d18] transition-colors cursor-pointer"
              >
                OPEN A COLLEGE COLLAB
              </button>
              <button
                type="button"
                onClick={() => onOpenPortal('BRAND & AUDIT PARTNERSHIPS')}
                className="font-mono text-xs font-bold uppercase px-4 py-3 bg-[#fff9eb] text-[#1f060a] border-2 border-[#1f060a] hover:bg-[#9fb2ac] transition-colors cursor-pointer"
              >
                BRAND &amp; AUDIT PARTNERSHIPS
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between py-5">
            <span className="font-grotesk font-bold text-sm sm:text-base uppercase tracking-wide text-[#1f060a]">
              Benefits That You Cannot Ignore
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous benefit"
                className="w-9 h-9 border-2 border-[#1f060a] bg-[#fff9eb] text-[#1f060a] flex items-center justify-center hover:bg-[#9fb2ac] active:scale-95 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs font-bold px-2 tabular-nums">
                {String(slide + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next benefit"
                className="w-9 h-9 border-2 border-[#1f060a] bg-[#fff9eb] text-[#1f060a] flex items-center justify-center hover:bg-[#9fb2ac] active:scale-95 transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visible.map((b, i) => (
              <div
                key={`${b.num}-${i}`}
                className={`relative overflow-hidden border-2 border-[#1f060a] p-5 bg-[#fff9eb] min-h-[178px] ${
                  i === 0 ? 'border-t-4 border-t-[#5d0d18]' : ''
                }`}
              >
                {/* Actual Card Content */}
                <div
                  className={`transition-all duration-200 ${
                    bursting ? 'opacity-20 scale-[0.96] blur-[1px]' : 'opacity-100 scale-100 blur-0'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-[#7c1523] mb-2">
                    <span>{b.tag}</span>
                    <span>[{b.num}]</span>
                  </div>
                  <h4 className="font-grotesk font-bold text-lg text-[#1f060a] mb-2">{b.title}</h4>
                  <p className="font-serif text-[15px] leading-relaxed text-[#414f4b]">{b.desc}</p>
                </div>

                {/* Pixel-Burst Dissolve Overlay Grid */}
                <div className="pointer-events-none absolute inset-0 grid grid-cols-6 grid-rows-4">
                  {Array.from({ length: 24 }).map((_, pIdx) => {
                    const delay = ((pIdx * 19 + i * 31) % 9) * 18
                    const bg = PIXEL_COLORS[(pIdx + i) % PIXEL_COLORS.length]
                    return (
                      <span
                        key={pIdx}
                        style={{
                          backgroundColor: bg,
                          transitionDelay: `${delay}ms`,
                        }}
                        className={`transition-all duration-200 ${
                          bursting ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
