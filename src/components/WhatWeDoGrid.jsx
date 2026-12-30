import { useEffect, useRef, useState } from 'react'
import { Brain, Briefcase, Layers, MessageSquare, Mic, Sparkles } from 'lucide-react'
import { ECOSYSTEM_CARDS, ECOSYSTEM_FILTERS } from '../data/interactupData'

const ICONS = { MessageSquare, Mic, Briefcase, Brain, Layers, Sparkles }

function EcosystemCard({ card, index, onOpenPortal }) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [touchVisible, setTouchVisible] = useState(false)
  const Icon = ICONS[card.icon] || MessageSquare

  // On mobile/tablet (no hover mouse), alternate fade/slide in from left/right & auto-reveal
  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTouchVisible(true)
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const fromLeft = index % 2 === 0

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative bg-[#fff9eb] hover:bg-[#f4eee0] border-b-2 border-r-2 border-[#1f060a] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
        touchVisible
          ? 'opacity-100 translate-x-0'
          : fromLeft
            ? 'opacity-0 -translate-x-8 lg:opacity-100 lg:translate-x-0'
            : 'opacity-0 translate-x-8 lg:opacity-100 lg:translate-x-0'
      }`}
    >
      <div>
        {/* Monospace ref tag */}
        <div className="font-mono text-[10px] tracking-widest uppercase text-[#52625e] mb-5">
          {card.ref}
        </div>

        {/* Image frame: Duotone halftone tint -> crisp full color on mouse hover (or auto on mobile) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-[#1f060a] bg-[#2b090f] mb-6">
          <img
            src={card.image}
            alt={card.title}
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-500 ${
              hovered
                ? 'scale-105 grayscale-0 contrast-105'
                : 'scale-100 grayscale contrast-125 lg:grayscale max-lg:grayscale-0'
            }`}
          />

          {/* Crimson-orange duotone multiply tint */}
          <div
            className={`card-duotone-tint pointer-events-none absolute inset-0 transition-opacity duration-500 ${
              hovered ? 'opacity-0' : 'opacity-100 max-lg:opacity-25'
            }`}
          />

          {/* Halftone dot matrix */}
          <div
            className={`card-halftone-dots pointer-events-none absolute inset-0 transition-opacity duration-500 ${
              hovered ? 'opacity-0' : 'opacity-65 max-lg:opacity-20'
            }`}
          />

          {/* Interactive sliding action pill */}
          <button
            type="button"
            onClick={() => onOpenPortal(card.title)}
            className={`absolute bottom-3 right-3 font-mono text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 bg-[#1f060a] text-[#fff9eb] border border-[#9fb2ac] brutal-shadow-sm transition-all duration-300 cursor-pointer hover:bg-[#9fb2ac] hover:text-[#1f060a] ${
              hovered
                ? 'translate-y-0 opacity-100'
                : 'translate-y-3 opacity-0 max-lg:translate-y-0 max-lg:opacity-100'
            }`}
          >
            {card.cta}
          </button>
        </div>
      </div>

      {/* Bottom text + square icon box */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="font-grotesk font-bold text-xl tracking-tight text-[#1f060a]">
              {card.title}
            </h3>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7c1523]">
              {card.badge}
            </span>
          </div>
          <p className="font-serif text-[15px] leading-relaxed text-[#343d3a] mt-2">
            {card.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenPortal(card.title)}
          aria-label={`Open ${card.title}`}
          className="shrink-0 w-10 h-10 border-2 border-[#1f060a] bg-[#fff9eb] text-[#1f060a] flex items-center justify-center group-hover:bg-[#9fb2ac] transition-colors cursor-pointer"
        >
          <Icon className="w-4 h-4" />
        </button>
      </div>
    </article>
  )
}

export default function WhatWeDoGrid({ onOpenPortal }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered =
    activeFilter === 'all'
      ? ECOSYSTEM_CARDS
      : ECOSYSTEM_CARDS.filter((c) => c.category === activeFilter)

  return (
    <section id="what-we-do" className="relative z-30 w-full bg-[#fff9eb] py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-t-2 border-[#1f060a]">
      <div className="max-w-[1380px] mx-auto">
        {/* Header Row (Exact Screenshot 5 style) */}
        <div className="pb-6 border-b-2 border-[#1f060a] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#7c1523]">
              §02 — WHAT WE ACTUALLY DO
            </span>
            <h2
              className="font-display uppercase tracking-tight text-[#1f060a] mt-1 leading-[0.95]"
              style={{ fontSize: 'clamp(2.8rem, 6.2vw, 5.2rem)' }}
            >
              WHAT WE ACTUALLY DO
            </h2>
          </div>

          <div className="font-serif text-lg sm:text-xl text-[#343d3a] lg:text-right">
            Everything under one roof. Hover to reveal.
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 py-5">
          {ECOSYSTEM_FILTERS.map((filter) => {
            const active = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`font-mono text-[11px] font-bold tracking-wider uppercase px-3.5 py-2 border-2 border-[#1f060a] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1f060a] text-[#9fb2ac] brutal-shadow-sm'
                    : 'bg-[#fff9eb] text-[#1f060a] hover:bg-[#9fb2ac] hover:-translate-y-0.5'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* Brutalist Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t-2 border-l-2 border-[#1f060a] bg-[#fff9eb]">
          {filtered.map((card, idx) => (
            <EcosystemCard
              key={card.id}
              card={card}
              index={idx}
              onOpenPortal={onOpenPortal}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
