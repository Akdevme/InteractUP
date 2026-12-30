import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Play } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO_WORDS =
  "WE'RE A GLOBAL & PAN-INDIA ECOSYSTEM ACROSS 45+ CAMPUSES, AND OUR ANSWER TO STAGE FEAR, RIGID CLASSROOMS, AND PASSIVE NETWORKING. 6,000+ STUDENTS, PROFESSIONALS, AND BUILDERS RUN IT, 100% FREE.".split(
    ' ',
  )

// Tasteful scattered pixel-cluster accents in main theme colors
const PIXEL_CLUSTERS = [
  { pos: 'top-10 right-8 sm:right-14', cells: ['#5d0d18', '#9fb2ac', 'transparent', '#1f060a', '#5d0d18', 'transparent', 'transparent', '#9fb2ac', '#1f060a'] },
  { pos: 'bottom-12 left-6 sm:left-12', cells: ['#9fb2ac', 'transparent', '#5d0d18', '#1f060a', '#9fb2ac', 'transparent', '#5d0d18', 'transparent', '#1f060a'] },
  { pos: 'top-1/2 -translate-y-1/2 left-4 hidden xl:grid', cells: ['#1f060a', 'transparent', '#9fb2ac', 'transparent', '#5d0d18', 'transparent', '#9fb2ac', 'transparent', '#1f060a'] },
]

export default function WhoWeAreManifesto({ onWatchFilm }) {
  const sectionRef = useRef(null)
  const wordsRef = useRef([])
  const [burstIdx, setBurstIdx] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const validWords = wordsRef.current.filter(Boolean)
      if (!validWords.length) return

      gsap.fromTo(
        validWords,
        { color: '#cbd5d2' },
        {
          color: '#1f060a',
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'center 38%',
            scrub: 0.65,
          },
        },
      )

      // Subtle floating pixel burst pulse on scroll
      gsap.to('.manifesto-pixel-dot', {
        y: -8,
        opacity: 0.95,
        stagger: { each: 0.14, repeat: -1, yoyo: true },
        duration: 1.6,
        ease: 'sine.inOut',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="who-we-are" ref={sectionRef} className="relative z-30 w-full -mt-12 sm:-mt-16">
      {/* Peeking floating [WATCH FILM] + orange strip bar above the paper tear */}
      <div className="max-w-[1040px] mx-auto px-4 flex flex-col items-center relative z-10 pointer-events-none">
        <button
          type="button"
          onClick={onWatchFilm}
          className="pointer-events-auto mb-0 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest px-5 py-2 bg-[#1f060a] text-[#fff9eb] border-2 border-[#fff9eb] hover:bg-[#9fb2ac] hover:text-[#1f060a] transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          [ WATCH FILM ]
        </button>
        <div className="w-full max-w-[920px] h-5 bg-[#9fb2ac] border-x-2 border-t-2 border-[#1f060a] flex items-center px-3 gap-1.5 translate-y-2">
          <span className="w-2.5 h-2.5 bg-[#5d0d18] border border-[#1f060a]" />
          <span className="w-2.5 h-2.5 bg-[#fff9eb] border border-[#1f060a]" />
          <span className="w-2.5 h-2.5 bg-[#16c96c] border border-[#1f060a]" />
          <span className="font-mono text-[9px] font-bold tracking-wider text-[#1f060a] ml-1 uppercase">
            INTERACTUP™ MANIFESTO
          </span>
        </div>
      </div>

      {/* Authentic Jagged Paper-Cut SVG Top Edge */}
      <div className="w-full overflow-hidden leading-none relative z-20 -mb-[1px]">
        <svg
          viewBox="0 0 1440 58"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[36px] sm:h-[52px] block"
        >
          <path
            d="M0 32L32 16L68 38L108 18L142 35L188 12L232 34L276 20L322 40L368 15L414 33L462 19L508 38L556 14L604 36L652 21L698 42L748 13L796 34L844 19L892 37L940 16L988 35L1036 22L1084 39L1132 15L1180 34L1228 18L1276 38L1324 14L1372 33L1410 17L1440 28V58H0V32Z"
            fill="#fff9eb"
          />
          <path
            d="M0 32L32 16L68 38L108 18L142 35L188 12L232 34L276 20L322 40L368 15L414 33L462 19L508 38L556 14L604 36L652 21L698 42L748 13L796 34L844 19L892 37L940 16L988 35L1036 22L1084 39L1132 15L1180 34L1228 18L1276 38L1324 14L1372 33L1410 17L1440 28"
            stroke="#1f060a"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>
      </div>

      {/* Cream Editorial Paper Body with Theme Pixel Burst Accents */}
      <div className="relative w-full bg-[#fff9eb] pt-14 sm:pt-20 pb-16 sm:pb-20 px-5 sm:px-8 lg:px-12 z-20 overflow-hidden">
        {/* Scattered animated theme pixel clusters */}
        {PIXEL_CLUSTERS.map((cluster, ci) => (
          <div
            key={ci}
            aria-hidden="true"
            className={`pointer-events-none absolute grid grid-cols-3 gap-1.5 ${cluster.pos}`}
          >
            {cluster.cells.map((color, idx) => (
              <span
                key={idx}
                style={{ backgroundColor: color }}
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                  color !== 'transparent' ? 'manifesto-pixel-dot border border-[#1f060a]/25' : ''
                }`}
              />
            ))}
          </div>
        ))}

        {/* Faint subtle cream-paper dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: 'radial-gradient(#5d0d18 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative z-10 max-w-[1380px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-3 pt-1.5 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#9fb2ac] border border-[#1f060a] inline-block manifesto-pixel-dot" />
              <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#7c1523]">
                §01 — WHO WE ARE
              </span>
            </div>
            <div className="lg:col-span-9">
              <p
                className="font-grotesk font-bold uppercase tracking-[-0.03em] leading-[1.06]"
                style={{ fontSize: 'clamp(1.65rem, 3.8vw, 3.35rem)' }}
              >
                {MANIFESTO_WORDS.map((word, idx) => (
                  <span
                    key={idx}
                    ref={(el) => {
                      wordsRef.current[idx] = el
                    }}
                    className="inline-block mr-[0.26em] transition-colors"
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Compact Brutalist Proof Strip with Hover Pixel Burst */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 border-2 border-[#1f060a] bg-[#e9efed] brutal-shadow overflow-hidden">
            {[
              { value: '6,000+', label: 'COMMUNITY MEMBERS' },
              { value: '45+', label: 'CAMPUS CHAPTERS' },
              { value: '13+', label: 'SPECIALIZED ECOSYSTEMS' },
              { value: '100%', label: 'FREE FOR STUDENTS' },
            ].map((stat, idx) => {
              const active = burstIdx === idx
              return (
                <div
                  key={stat.label}
                  onMouseEnter={() => setBurstIdx(idx)}
                  onMouseLeave={() => setBurstIdx(null)}
                  className={`relative p-5 sm:p-6 overflow-hidden transition-colors duration-200 ${
                    active ? 'bg-[#9fb2ac]' : ''
                  } ${idx % 2 === 0 ? 'border-r-2 border-[#1f060a]' : ''} ${
                    idx < 2 ? 'border-b-2 lg:border-b-0 border-[#1f060a]' : ''
                  } ${idx === 1 ? 'lg:border-r-2 lg:border-[#1f060a]' : ''}`}
                >
                  {/* Pixel corner burst on hover */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-2 right-2 grid grid-cols-2 gap-1 transition-all duration-200 ${
                      active ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    }`}
                  >
                    <span className="w-2 h-2 bg-[#5d0d18]" />
                    <span className="w-2 h-2 bg-[#1f060a]" />
                    <span className="w-2 h-2 bg-[#fff9eb]" />
                    <span className="w-2 h-2 bg-[#5d0d18]" />
                  </div>

                  <div className="relative z-10 font-display text-3xl sm:text-5xl text-[#1f060a] leading-none">
                    {stat.value}
                  </div>
                  <div
                    className={`relative z-10 font-mono text-[10px] sm:text-xs font-semibold tracking-widest uppercase mt-2 transition-colors ${
                      active ? 'text-[#1f060a]' : 'text-[#5d0d18]'
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
