import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, LayoutGrid, List, X } from 'lucide-react'
import { PORTAL_CARDS } from '../data/interactupData'
import DecryptText from './DecryptText'

const PORTAL_FILTERS = ['ALL', 'FREE', 'COHORT', 'PRO']

function classifyCard(tag = '') {
  const t = tag.toUpperCase()
  if (t.includes('FREE') || t.includes('WELLNESS') || t.includes('THEATRE')) return 'FREE'
  if (t.includes('COACHING') || t.includes('INVITE') || t.includes('STARTUPS')) return 'COHORT'
  return 'PRO'
}

export default function ApplicationPortal({ onOpenPortal }) {
  const [filter, setFilter] = useState('ALL')
  const [view, setView] = useState('grid') // 'grid' | 'stack'
  const [hoveredId, setHoveredId] = useState(null)

  const cards =
    filter === 'ALL' ? PORTAL_CARDS : PORTAL_CARDS.filter((c) => classifyCard(c.tag) === filter)

  return (
    <section
      id="portal"
      className="relative z-30 w-full bg-[#23070c] text-[#fff9eb] py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t-4 border-[#9fb2ac] overflow-hidden"
    >
      {/* Architectural pixel grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(159,178,172,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(159,178,172,0.14) 1px, transparent 1px), radial-gradient(rgba(255,249,235,0.22) 1.5px, transparent 1.5px)',
          backgroundSize: '44px 44px, 44px 44px, 22px 22px',
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto">
        <div className="pb-6 border-b border-[#fff9eb]/20 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#9fb2ac]">
              §06 — CENTRALIZED APPLICATION PORTAL
            </span>
            <h2
              className="font-display uppercase tracking-tight text-[#fff9eb] mt-1 leading-none"
              style={{ fontSize: 'clamp(2.6rem, 5.4vw, 4.6rem)' }}
            >
              PICK YOUR ARENA. APPLY NOW.
            </h2>
            <p className="font-serif text-lg text-[#fff9eb]/75 mt-2 max-w-xl">
              Direct access to all 9 InteractUp cohorts, clubs, and professional chapters.
            </p>
          </div>

          {/* Filter + View Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {PORTAL_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-2 border transition-colors cursor-pointer ${
                  filter === f
                    ? 'bg-[#9fb2ac] text-[#1f060a] border-[#9fb2ac]'
                    : 'bg-[#310b12]/80 text-[#fff9eb] border-[#fff9eb]/30 hover:border-[#9fb2ac]'
                }`}
              >
                {f}
              </button>
            ))}

            <div className="flex items-center border border-[#fff9eb]/30 ml-1">
              <button
                type="button"
                onClick={() => setView('grid')}
                aria-label="Grid view"
                className={`p-2 transition-colors cursor-pointer ${
                  view === 'grid' ? 'bg-[#fff9eb] text-[#1f060a]' : 'text-[#fff9eb]/70 hover:text-[#9fb2ac]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setView('stack')}
                aria-label="Stacked list view"
                className={`p-2 transition-colors cursor-pointer ${
                  view === 'stack' ? 'bg-[#fff9eb] text-[#1f060a]' : 'text-[#fff9eb]/70 hover:text-[#9fb2ac]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Portal Cards */}
        <div
          className={
            view === 'grid'
              ? 'mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
              : 'mt-10 flex flex-col gap-3'
          }
        >
          {cards.map((card, idx) => {
            const isHovered = hoveredId === card.id
            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredId(card.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group relative overflow-hidden border-2 transition-all duration-300 ${
                  isHovered
                    ? 'border-[#9fb2ac] bg-[#5d0d18] -translate-y-1 shadow-[6px_6px_0px_#9fb2ac]'
                    : 'border-[#fff9eb]/25 bg-[#2d0a10]/88 backdrop-blur-sm'
                } ${
                  view === 'grid'
                    ? 'p-6 flex flex-col justify-between min-h-[230px]'
                    : 'p-5 flex flex-col md:flex-row md:items-center justify-between gap-4'
                }`}
              >
                {/* Pixel corner sparks on hover */}
                <span
                  className={`pointer-events-none absolute top-0 right-0 w-3 h-3 bg-[#9fb2ac] transition-transform duration-200 ${
                    isHovered ? 'scale-100' : 'scale-0'
                  }`}
                />
                <span
                  className={`pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 bg-[#fff9eb] transition-transform duration-200 ${
                    isHovered ? 'scale-100' : 'scale-0'
                  }`}
                />

                <div className={view === 'stack' ? 'max-w-2xl' : ''}>
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <span className="font-mono text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 border border-[#9fb2ac]/60 text-[#9fb2ac]">
                      {card.tag}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#fff9eb]/45">
                      [{String(idx + 1).padStart(2, '0')}]
                    </span>
                  </div>
                  <h3 className="font-grotesk font-bold text-lg uppercase tracking-tight text-[#fff9eb] pb-2 border-b border-[#fff9eb]/15">
                    {card.title}
                  </h3>
                  <p className="font-serif text-[15px] leading-relaxed text-[#fff9eb]/78 mt-2.5">
                    {card.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenPortal(card.title)}
                  className={`font-mono text-[11px] font-bold tracking-wider uppercase py-2.5 px-4 border-2 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 ${
                    view === 'grid' ? 'mt-6 w-full' : 'w-full md:w-auto'
                  } ${
                    isHovered
                      ? 'bg-[#9fb2ac] text-[#1f060a] border-[#1f060a]'
                      : 'bg-transparent text-[#fff9eb] border-[#fff9eb]/50 hover:bg-[#9fb2ac] hover:text-[#1f060a]'
                  }`}
                >
                  <DecryptText
                    text="APPLY / OPEN FORM"
                    triggerKey={isHovered ? 1 : 0}
                    speed={20}
                  />
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function PortalModal({ portalTitle, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [track, setTrack] = useState('Student (All Disciplines)')
  const [submitted, setSubmitted] = useState(false)

  if (!portalTitle) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setSubmitted(false)
          onClose()
        }
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#1f060a]/78 backdrop-blur-md"
    >
      <div className="w-full max-w-lg bg-[#fff9eb] border-[3px] border-[#1f060a] brutal-shadow-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#9fb2ac] border-b-[3px] border-[#1f060a]">
          <span className="font-mono text-xs font-bold tracking-wider uppercase text-[#1f060a] truncate pr-2">
            APPLICATION // {portalTitle}
          </span>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              onClose()
            }}
            aria-label="Close modal"
            className="w-7 h-7 bg-[#1f060a] text-[#fff9eb] flex items-center justify-center hover:bg-[#5d0d18] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-12 h-12 text-[#5d0d18] mx-auto mb-3" />
              <h4 className="font-display text-3xl uppercase text-[#1f060a] mb-2">
                YOU&apos;RE ON THE LIST!
              </h4>
              <p className="font-serif text-base text-[#414f4b] mb-6">
                We&apos;ve saved your interest for <strong>{portalTitle}</strong>. A National Committee lead will reach out with the next cohort link.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setName('')
                  setEmail('')
                  onClose()
                }}
                className="font-mono text-xs font-bold uppercase px-6 py-2.5 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#9fb2ac] hover:text-[#1f060a] transition-colors cursor-pointer"
              >
                BACK TO INTERACTUP
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="font-serif text-base text-[#414f4b]">
                Drop your details to unlock the official registration link for <strong>{portalTitle}</strong>.
              </p>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#1f060a] mb-1">
                  FULL NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Verma"
                  className="w-full px-3.5 py-2.5 border-2 border-[#1f060a] bg-[#fff9eb] font-grotesk text-sm focus:outline-none focus:bg-[#e9efed]"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#1f060a] mb-1">
                  EMAIL OR WHATSAPP
                </label>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@college.edu"
                  className="w-full px-3.5 py-2.5 border-2 border-[#1f060a] bg-[#fff9eb] font-grotesk text-sm focus:outline-none focus:bg-[#e9efed]"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#1f060a] mb-1">
                  YOUR TRACK
                </label>
                <select
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full px-3.5 py-2.5 border-2 border-[#1f060a] bg-[#fff9eb] font-grotesk text-sm focus:outline-none focus:bg-[#e9efed]"
                >
                  <option>Student (All Disciplines)</option>
                  <option>Working Professional</option>
                  <option>Startup / Builder</option>
                  <option>College / Brand Partner</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full font-mono text-xs font-bold uppercase tracking-wider py-3 bg-[#5d0d18] text-[#fff9eb] border-2 border-[#1f060a] brutal-shadow-sm hover:bg-[#1f060a] transition-colors cursor-pointer"
              >
                SUBMIT &amp; UNLOCK ACCESS ↗
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
