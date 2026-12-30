import { ArrowUpRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import { CHAPTER_BENEFITS, LIVE_PROJECT_TRACKS } from '../data/interactupData'

const METRICS = [
  { val: '6,000+', label: 'COMMUNITY MEMBERS' },
  { val: '45+', label: 'CAMPUS CHAPTERS' },
  { val: '400+', label: 'BUSINESS CASING OUTLINES' },
  { val: '300+', label: 'STUDENTS CONQUERED STAGE FEAR' },
]

export default function ImpactPage({ currentPath, onNavigate, onOpenPortal }) {
  return (
    <PageShell
      kicker="OUR IMPACT & BRAND // /IMPACT"
      title="IMPACT & BRAND PARTNERSHIPS"
      subtitle="Pan-India execution across 45+ campuses—connecting brands, universities, and 6,000+ student builders through live audits, research, and chapters."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="BRAND & AUDIT PARTNERSHIPS"
      ctaPortalTitle="BRAND & AUDIT PARTNERSHIPS"
    >
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-2 border-[#1f060a] bg-[#e9efed] brutal-shadow mb-14">
          {METRICS.map((m, idx) => (
            <div
              key={m.label}
              className={`p-6 sm:p-8 ${idx % 2 === 0 ? 'border-r-2 border-[#1f060a]' : ''} ${
                idx < 2 ? 'border-b-2 lg:border-b-0 border-[#1f060a]' : ''
              } ${idx === 1 ? 'lg:border-r-2 lg:border-[#1f060a]' : ''}`}
            >
              <div className="font-display text-3xl sm:text-5xl text-[#1f060a]">{m.val}</div>
              <div className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#5d0d18] mt-2">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Partnership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="border-2 border-[#1f060a] bg-[#fff9eb] p-7 brutal-shadow">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523] mb-2">
              FOR UNIVERSITIES
            </div>
            <h2 className="font-display text-3xl text-[#1f060a] mb-3">
              LAUNCH AN OFFICIAL COLLEGE CHAPTER
            </h2>
            <p className="font-serif text-base text-[#343d3a] leading-relaxed mb-6">
              Bring structured campus competitions, R&amp;D student-support integration, live corporate projects, curated internships, and international delegations to your students.
            </p>
            <button
              type="button"
              onClick={() => onOpenPortal('OPEN A COLLEGE COLLAB')}
              className="font-mono text-xs font-bold uppercase px-5 py-3 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#9fb2ac] hover:text-[#1f060a] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              OPEN A COLLEGE COLLAB <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-2 border-[#1f060a] bg-[#9fb2ac] p-7 brutal-shadow">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#1f060a] mb-2">
              FOR BRANDS &amp; ENTERPRISES
            </div>
            <h2 className="font-display text-3xl text-[#1f060a] mb-3">
              COMMISSION PAN-INDIA LIVE PROJECTS
            </h2>
            <p className="font-serif text-base text-[#1f060a]/85 leading-relaxed mb-6">
              Deploy vetted multidisciplinary student squads for Mystery Audits, Stock Audits, Fixed Asset Verification, Youth Market Research, and Campus Activations.
            </p>
            <button
              type="button"
              onClick={() => onOpenPortal('BRAND & AUDIT PARTNERSHIPS')}
              className="font-mono text-xs font-bold uppercase px-5 py-3 bg-[#5d0d18] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#1f060a] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              PARTNER WITH US <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Project Tracks */}
        <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
            EXECUTION TRACKS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1f060a] mt-1">
            PAST &amp; ACTIVE LIVE PROJECTS
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {LIVE_PROJECT_TRACKS.map((t) => (
            <div key={t.id} className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 brutal-shadow">
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#5d0d18] text-[#fff9eb]">
                {t.status}
              </span>
              <h3 className="font-display text-2xl text-[#1f060a] mt-3 mb-2">{t.title}</h3>
              <p className="font-serif text-sm text-[#343d3a] leading-relaxed">{t.summary}</p>
            </div>
          ))}
        </div>

        {/* Chapter Benefits */}
        <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
            CAMPUS VALUE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1f060a] mt-1">
            BENEFITS THAT YOU CANNOT IGNORE
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CHAPTER_BENEFITS.map((b) => (
            <div key={b.num} className="border-2 border-[#1f060a] bg-[#e9efed] p-5">
              <div className="font-mono text-[10px] font-bold uppercase text-[#7c1523] mb-1">
                [{b.num}] {b.tag}
              </div>
              <div className="font-grotesk font-bold text-lg text-[#1f060a] mb-1.5">{b.title}</div>
              <p className="font-serif text-sm text-[#343d3a]">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
