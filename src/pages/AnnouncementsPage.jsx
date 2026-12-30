import { useState } from 'react'
import { ArrowUpRight, Bell, Calendar } from 'lucide-react'
import PageShell from '../components/PageShell'
import { ANNOUNCEMENTS_LIST } from '../data/pagesData'

const TYPES = ['All', 'Active Slots', 'Community Update', 'Global Achievement']

const WEEKLY_SCHEDULE = [
  { day: 'MON / WED', session: "Mrs. Shukla's Fluency Chapters", note: 'Capped at 4 people per batch' },
  { day: 'FRIDAY', session: 'Mind Nutrients Peer Micro-Sessions', note: '6–7 builders, 10-min briefings' },
  { day: 'SATURDAY', session: 'Turncoat Debates & Extempore Arena', note: 'Open to all disciplines' },
  { day: 'SUNDAY', session: 'Connect Circle Wellness & Startup Check-In', note: '10–12 peers per circle' },
]

export default function AnnouncementsPage({ currentPath, onNavigate, onOpenPortal }) {
  const [filter, setFilter] = useState('All')
  const list =
    filter === 'All'
      ? ANNOUNCEMENTS_LIST
      : ANNOUNCEMENTS_LIST.filter((a) => a.type === filter)

  return (
    <PageShell
      kicker="LIVE HUB CONSOLE // /ANNOUNCEMENTS"
      title="ANNOUNCEMENTS & NEWSLETTERS"
      subtitle="Stay updated with live community milestones, debate schedules, open workshop slots, and city chapter meetups."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="SUBSCRIBE ON WHATSAPP"
      ctaPortalTitle="INTERACTUP WHATSAPP OFFICIAL"
    >
      <section className="max-w-[1180px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap gap-2 mb-8">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`font-mono text-[11px] font-bold uppercase tracking-wider px-4 py-2 border-2 border-[#1f060a] cursor-pointer transition-all ${
                filter === t
                  ? 'bg-[#1f060a] text-[#9fb2ac] brutal-shadow-sm'
                  : 'bg-[#fff9eb] text-[#1f060a] hover:bg-[#9fb2ac]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {list.map((item) => (
            <article
              key={item.id}
              className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 sm:p-8 brutal-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-mono text-[10px] font-bold uppercase px-2.5 py-1 bg-[#5d0d18] text-[#fff9eb]">
                    <Bell className="w-3 h-3 inline mr-1" />
                    {item.type}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#7c1523]">
                    {item.date}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl text-[#1f060a] leading-tight mb-3">
                  {item.title}
                </h2>
                <p className="font-serif text-lg text-[#343d3a] leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenPortal(item.portal)}
                className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#1f060a] brutal-shadow-sm hover:bg-[#1f060a] hover:text-[#fff9eb] transition-colors inline-flex items-center gap-2 cursor-pointer w-fit"
              >
                {item.cta}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Weekly Recurring Schedule */}
      <section className="w-full bg-[#e9efed] py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-t-2 border-[#1f060a]">
        <div className="max-w-[1180px] mx-auto">
          <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
              RECURRING RHYTHM
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1f060a] mt-1">
              WEEKLY COMMUNITY SCHEDULE
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WEEKLY_SCHEDULE.map((s) => (
              <div key={s.day} className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 brutal-shadow">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase px-2.5 py-1 bg-[#1f060a] text-[#9fb2ac] mb-3">
                  <Calendar className="w-3 h-3" /> {s.day}
                </div>
                <div className="font-grotesk font-bold text-lg text-[#1f060a]">{s.session}</div>
                <p className="font-serif text-sm text-[#414f4b] mt-2">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
