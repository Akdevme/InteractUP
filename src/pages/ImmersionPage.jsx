import { useState } from 'react'
import { ArrowUpRight, Calendar, Check, MapPin } from 'lucide-react'
import PageShell from '../components/PageShell'
import {
  IMMERSION_ARENAS,
  IMMERSION_COMPETENCIES,
  IMMERSION_COVERAGE,
  IMMERSION_CYCLE,
  IMMERSION_SCHEDULE,
} from '../data/pagesData'

export default function ImmersionPage({ currentPath, onNavigate, onOpenPortal }) {
  const [cohortSize, setCohortSize] = useState(20)
  const [days, setDays] = useState(2)
  const perStudent = days * 3000
  const totalEstimate = cohortSize * perStudent

  return (
    <PageShell
      kicker="INSTITUTIONAL EXPERIENTIAL LEARNING // /IMMERSION"
      title="UNIVERSITY IMMERSION PROGRAM"
      subtitle="New Delhi Edition — Where academic theory meets real-world execution. Customizable multi-day immersion programmes combining live market challenges, strategic mind games, and structured behavioural observation."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="REQUEST PROPOSAL"
      ctaPortalTitle="UNIVERSITY IMMERSION PROGRAM — NEW DELHI"
    >
      {/* Key Stats Strip */}
      <section className="max-w-[1380px] mx-auto pt-12 sm:pt-16 px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-2 border-[#1f060a] bg-[#e9efed] brutal-shadow">
          {[
            { label: 'DURATION', val: '2–7 Days', sub: 'Flexible per department' },
            { label: 'COHORT SIZE', val: '20+ Students', sub: 'Deans, IQAC & Placement Cells' },
            { label: 'LOCATION', val: 'New Delhi', sub: 'Heritage & commercial hubs' },
            { label: 'STARTING FROM', val: '₹3,000', sub: 'Per student / day' },
          ].map((s, idx) => (
            <div
              key={s.label}
              className={`p-5 sm:p-6 ${idx % 2 === 0 ? 'border-r-2 border-[#1f060a]' : ''} ${
                idx < 2 ? 'border-b-2 lg:border-b-0 border-[#1f060a]' : ''
              } ${idx === 1 ? 'lg:border-r-2 lg:border-[#1f060a]' : ''}`}
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#7c1523]">
                {s.label}
              </div>
              <div className="font-display text-2xl sm:text-4xl text-[#1f060a] mt-1">{s.val}</div>
              <div className="font-serif text-sm text-[#414f4b] mt-1">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 01 — Pedagogical Architecture */}
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
          <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#7c1523]">
            01 — PEDAGOGICAL ARCHITECTURE
          </span>
          <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#1f060a] mt-1">
            FOUR-STAGE EXPERIENTIAL LEARNING CYCLE
          </h2>
          <p className="font-serif text-lg text-[#343d3a] mt-2 max-w-2xl">
            Designed for Deans, IQAC &amp; Placement Cells so students do not merely participate in activities, but internalize habits of leadership and rigour.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IMMERSION_CYCLE.map((step) => (
            <div
              key={step.num}
              className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 brutal-shadow hover:-translate-y-1 transition-transform"
            >
              <div className="font-mono text-xs font-bold text-[#7c1523] mb-3">[{step.num}]</div>
              <h3 className="font-display text-2xl text-[#1f060a] mb-2">{step.title}</h3>
              <p className="font-serif text-base text-[#343d3a] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 border-2 border-[#1f060a] bg-[#e9efed] p-6 sm:p-8 brutal-shadow">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#5d0d18] mb-2">
            CORE COMPETENCIES &amp; TECHNICAL CAPABILITIES
          </div>
          <p className="font-serif text-base text-[#343d3a] mb-5">
            Calibrated for Management, Engineering, Law &amp; Liberal Arts cohorts:
          </p>
          <div className="flex flex-wrap gap-2">
            {IMMERSION_COMPETENCIES.map((c) => (
              <span
                key={c}
                className="font-mono text-[11px] font-bold uppercase px-3 py-1.5 bg-[#fff9eb] text-[#1f060a] border-2 border-[#1f060a]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Workshops & Performance Arenas */}
      <section className="w-full bg-[#1f060a] text-[#fff9eb] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 border-y-4 border-[#9fb2ac]">
        <div className="max-w-[1380px] mx-auto">
          <div className="pb-5 border-b border-[#fff9eb]/20 mb-8">
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#9fb2ac]">
              02 — WORKSHOPS &amp; PERFORMANCE ARENAS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl uppercase mt-1">
              HIGH-ACCOUNTABILITY STAGES
            </h2>
            <p className="font-serif text-lg text-[#fff9eb]/80 mt-2 max-w-2xl">
              Participants earn <strong>InteractUp Credits</strong>—our exclusive fictional currency driving strategic resource allocation, accountability, and final honours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {IMMERSION_ARENAS.map((a) => (
              <div
                key={a.title}
                className="border-2 border-[#9fb2ac] bg-[#2e0a10] p-6 sm:p-7 hover:bg-[#5d0d18] transition-colors"
              >
                <span className="font-mono text-[10px] font-bold uppercase px-2.5 py-1 bg-[#9fb2ac] text-[#1f060a]">
                  {a.tag}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#fff9eb] mt-4 mb-2">
                  {a.title}
                </h3>
                <p className="font-serif text-base text-[#fff9eb]/85 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Flagship Field Simulation + Cultural Exposure */}
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 border-2 border-[#1f060a] bg-[#9fb2ac] p-6 sm:p-8 brutal-shadow">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#1f060a]">
              03 — FLAGSHIP FIELD SIMULATION
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1f060a] mt-1 mb-3">
              THE REAL DELHI MARKET CHALLENGE
            </h2>
            <p className="font-serif text-lg text-[#1f060a]/85 leading-relaxed mb-5">
              Teams receive a starting seed amount and are challenged to multiply its value through real-world tasks in a live market environment—applying unit economics, customer discovery, technical problem-solving, and live negotiation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Entrepreneurial Opportunity Spotting',
                'Quantitative Pricing & Margins',
                'Live Stakeholder Negotiation',
                'Resource & Capital Optimisation',
                'Customer & Market Discovery',
                'Digital & Pitch Analytics',
              ].map((skill) => (
                <div
                  key={skill}
                  className="bg-[#fff9eb] border-2 border-[#1f060a] px-3 py-2 font-mono text-[11px] font-bold uppercase text-[#1f060a]"
                >
                  ✓ {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 border-2 border-[#1f060a] bg-[#fff9eb] p-6 sm:p-8 brutal-shadow flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
                04 — EVENINGS &amp; BEYOND
              </span>
              <h2 className="font-display text-3xl text-[#1f060a] mt-1 mb-3">
                DELHI SIGHTSEEING, JAM NIGHT &amp; SUMMIT
              </h2>
              <ul className="space-y-2.5 font-serif text-base text-[#343d3a]">
                <li>• <strong>Curated Landmarks:</strong> Heritage, governance &amp; commercial New Delhi circuits (+7 destinations).</li>
                <li>• <strong>Live Singer &amp; Jamming:</strong> Invited artist performance followed by interactive student sing-along.</li>
                <li>• <strong>Grand Finale &amp; Awards:</strong> Recognition of standout performers and InteractUp Credit honours.</li>
                <li>• <strong>International Youth Summit (Dec Edition):</strong> Global themes &amp; cross-university collaboration.</li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#1f060a]/20 font-mono text-[11px] font-bold uppercase text-[#5d0d18] flex items-center gap-2">
              <MapPin className="w-4 h-4" /> NEW DELHI &amp; NCR CIRCUITS
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Modular Schedule */}
      <section className="w-full bg-[#e9efed] py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-t-2 border-[#1f060a]">
        <div className="max-w-[1380px] mx-auto">
          <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
              05 — MODULAR SCHEDULE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#1f060a] mt-1">
              FLEXIBLE 2 TO 7+ DAY STRUCTURE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {IMMERSION_SCHEDULE.map((d) => (
              <div
                key={d.day}
                className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 brutal-shadow flex flex-col"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase px-2.5 py-1 bg-[#5d0d18] text-[#fff9eb] w-fit mb-3">
                  <Calendar className="w-3.5 h-3.5" /> {d.day}
                </div>
                <h3 className="font-grotesk font-bold text-lg text-[#1f060a] mb-3">{d.title}</h3>
                <ul className="space-y-2 font-serif text-sm text-[#343d3a]">
                  {d.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — Cohort Budget Estimator */}
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="border-[3px] border-[#1f060a] bg-[#5d0d18] text-[#fff9eb] p-6 sm:p-10 brutal-shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9fb2ac]">
              06 — INSTITUTIONAL INVESTMENT
            </span>
            <h2 className="font-display text-3xl sm:text-5xl uppercase mt-1 mb-3">
              COHORT BUDGET ESTIMATOR
            </h2>
            <p className="font-serif text-base text-[#fff9eb]/85 mb-6">
              All-inclusive programmes starting from <strong>₹3,000 per student per day</strong>. Final institutional quotes scale with accommodation tier, custom technical workshops, and extended industry visits.
            </p>

            <div className="mb-6">
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase mb-2">
                <span>COHORT SIZE</span>
                <span className="text-[#9fb2ac]">{cohortSize} STUDENTS</span>
              </div>
              <input
                type="range"
                min={20}
                max={120}
                step={5}
                value={cohortSize}
                onChange={(e) => setCohortSize(Number(e.target.value))}
                className="w-full accent-[#9fb2ac] cursor-pointer"
              />
            </div>

            <div className="mb-6">
              <div className="font-mono text-xs font-bold uppercase mb-2">
                IMMERSION DURATION (EXTENDABLE)
              </div>
              <div className="flex flex-wrap gap-2">
                {[2, 4, 7].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDays(d)}
                    className={`font-mono text-xs font-bold uppercase px-4 py-2 border-2 transition-colors cursor-pointer ${
                      days === d
                        ? 'bg-[#9fb2ac] text-[#1f060a] border-[#fff9eb]'
                        : 'bg-[#1f060a] text-[#fff9eb] border-[#fff9eb]/40 hover:border-[#9fb2ac]'
                    }`}
                  >
                    {d} DAYS
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {IMMERSION_COVERAGE.map((c) => (
                <div key={c} className="flex items-center gap-2 font-mono text-[11px] text-[#fff9eb]/90">
                  <Check className="w-4 h-4 text-[#9fb2ac] shrink-0" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1f060a] border-2 border-[#fff9eb] p-6 sm:p-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#9fb2ac]">
              STARTING RATE PER STUDENT
            </div>
            <div className="font-display text-4xl text-[#fff9eb] mt-1 mb-6 tabular-nums">
              ₹{perStudent.toLocaleString('en-IN')}
            </div>

            <div className="font-mono text-[11px] uppercase tracking-widest text-[#9fb2ac]">
              ESTIMATED COHORT TOTAL ({cohortSize} × {days} DAYS)
            </div>
            <div className="font-display text-5xl sm:text-6xl text-[#9fb2ac] mt-1 mb-7 tabular-nums">
              ₹{totalEstimate.toLocaleString('en-IN')}
            </div>

            <button
              type="button"
              onClick={() => onOpenPortal('UNIVERSITY IMMERSION PROGRAM — NEW DELHI')}
              className="w-full font-mono text-xs font-bold uppercase tracking-wider py-3.5 px-5 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] hover:bg-[#fff9eb] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              REQUEST TAILORED PROPOSAL
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
