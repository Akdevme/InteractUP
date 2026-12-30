import { ArrowUpRight, Rocket, Users } from 'lucide-react'
import PageShell from '../components/PageShell'

const GUIDELINES = [
  {
    num: '01',
    title: 'MVP Testing',
    desc: 'Launch a functional, simple mockup of your business to the community and collect honest early user feedback.',
  },
  {
    num: '02',
    title: 'Co-Founder Matchmaking',
    desc: 'Interconnect with peers across engineering, medicine, law, design, and business who complement your operating qualities.',
  },
  {
    num: '03',
    title: 'Venture Pitching',
    desc: 'Share outlines and pitch files inside safe weekend showcases in front of builders, operators, and early-stage mentors.',
  },
]

export default function StartupPage({ currentPath, onNavigate, onOpenPortal }) {
  return (
    <PageShell
      kicker="BUILDERS LAUNCHPAD // /STARTUP"
      title="STARTUP LAUNCHPAD"
      subtitle="Accelerating Potential — Turn theories into real execution. Co-create early-stage products, match with co-founders, and track operational checklists."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="SUBMIT PITCH DECK"
      ctaPortalTitle="BLUEPRINT SYNDICATE PARTNERS"
    >
      {/* Startup Check-in Guidelines */}
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
            01 — STARTUP CHECK-IN GUIDELINES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#1f060a] mt-1">
            ZERO TRANSACTIONAL CARD-SWAPPING. JUST PEER OWNERSHIP.
          </h2>
          <p className="font-serif text-lg text-[#343d3a] mt-2 max-w-2xl">
            Our weekly peer checking session focuses on getting early feedback, resolving launch roadblocks, and building minimum viable products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GUIDELINES.map((g, idx) => (
            <div
              key={g.num}
              className={`border-2 border-[#1f060a] p-7 brutal-shadow flex flex-col justify-between ${
                idx === 1 ? 'bg-[#9fb2ac]' : idx === 2 ? 'bg-[#e9efed]' : 'bg-[#fff9eb]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs font-bold uppercase text-[#5d0d18] mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Rocket className="w-3.5 h-3.5" /> CHECK-IN PILLAR
                  </span>
                  <span>[{g.num}]</span>
                </div>
                <h3 className="font-display text-3xl text-[#1f060a] mb-3">{g.title}</h3>
                <p className="font-serif text-base text-[#262f2c] leading-relaxed">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Co-Founder Matching Portal */}
      <section className="w-full bg-[#1f060a] text-[#fff9eb] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 border-y-4 border-[#9fb2ac]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#9fb2ac] mb-2">
              <Users className="w-4 h-4" /> 02 — CO-FOUNDER MATCHING PORTAL
            </div>
            <h2 className="font-display text-3xl sm:text-5xl uppercase mb-4">
              FIND COMPATIBLE BUILDER PROFILES
            </h2>
            <p className="font-serif text-lg text-[#fff9eb]/85 leading-relaxed max-w-2xl">
              Submit your startup idea outline and list what operational skills you are seeking. Our system matches you directly with compatible builder profiles across 45+ campuses.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onOpenPortal('BLUEPRINT SYNDICATE PARTNERS')}
              className="w-full font-mono text-xs font-bold uppercase tracking-wider py-4 px-6 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] hover:bg-[#fff9eb] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              SUBMIT PITCH DECK <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/matchmaker')}
              className="w-full font-mono text-xs font-bold uppercase tracking-wider py-4 px-6 bg-transparent text-[#fff9eb] border-2 border-[#fff9eb] hover:bg-[#5d0d18] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              TAKE CIRCLE MATCHMAKER QUIZ
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
