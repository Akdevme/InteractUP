import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import { GALLERY_ITEMS } from '../data/pagesData'

const CATEGORIES = ['All Archive', 'Leader Talks', 'Debates & Battles', 'Reels & Clips', 'Workshops & Meetups']

export default function GalleryPage({ currentPath, onNavigate, onOpenPortal }) {
  const [filter, setFilter] = useState('All Archive')
  const items =
    filter === 'All Archive'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter)

  return (
    <PageShell
      kicker="COMMUNITY LIVE ARCHIVE // /GALLERY"
      title="THE LIVE EXPERIENCE GALLERY"
      subtitle="Real-life glimpses of our masterclasses, mock presses, debate battles, and offline networking chapters across 45+ campuses."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="JOIN NEXT EVENT"
      ctaPortalTitle="INTERACTUP WHATSAPP OFFICIAL"
    >
      {/* Archive Metrics Strip */}
      <section className="max-w-[1380px] mx-auto pt-12 px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-2 border-[#1f060a] bg-[#e9efed] brutal-shadow">
          {[
            { val: '45+', label: 'CAMPUS CHAPTERS' },
            { val: '400+', label: 'CASES & BATTLES' },
            { val: '300+', label: 'STAGE FEAR GRADUATES' },
            { val: '6,000+', label: 'COMMUNITY MEMBERS' },
          ].map((s, idx) => (
            <div
              key={s.label}
              className={`p-5 sm:p-6 ${idx % 2 === 0 ? 'border-r-2 border-[#1f060a]' : ''} ${
                idx < 2 ? 'border-b-2 lg:border-b-0 border-[#1f060a]' : ''
              } ${idx === 1 ? 'lg:border-r-2 lg:border-[#1f060a]' : ''}`}
            >
              <div className="font-display text-3xl sm:text-4xl text-[#1f060a]">{s.val}</div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#5d0d18] mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filterable Archive Grid */}
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`font-mono text-[11px] font-bold uppercase tracking-wider px-4 py-2 border-2 border-[#1f060a] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1f060a] text-[#9fb2ac] brutal-shadow-sm'
                    : 'bg-[#fff9eb] text-[#1f060a] hover:bg-[#9fb2ac] hover:-translate-y-0.5'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="group border-2 border-[#1f060a] bg-[#fff9eb] brutal-shadow overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#1f060a] bg-[#1f060a]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <span className="absolute top-3 left-3 font-mono text-[10px] font-bold uppercase px-2.5 py-1 bg-[#1f060a] text-[#9fb2ac] border border-[#fff9eb]">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#7c1523] mb-2">
                    {item.date} • {item.location}
                  </div>
                  <h3 className="font-display text-2xl text-[#1f060a] leading-tight">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="px-6 pb-5">
                <button
                  type="button"
                  onClick={() => onOpenPortal(`EVENT ARCHIVE: ${item.title}`)}
                  className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1f060a] hover:text-[#5d0d18] inline-flex items-center gap-1 cursor-pointer"
                >
                  ATTEND NEXT EDITION <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
