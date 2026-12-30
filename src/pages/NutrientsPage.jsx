import { ArrowUpRight, Brain } from 'lucide-react'
import PageShell from '../components/PageShell'
import { NUTRIENTS_DOMAINS } from '../data/pagesData'

const PILLARS = [
  {
    num: '01',
    title: '6–7 Builder Micro-Batches',
    desc: 'Every week, groups of 6–7 student builders pick complex modern topics (AI workflows, policy & law, healthcare/tech systems, strategy, valuation) to study independently and then teach in 10 minutes.',
  },
  {
    num: '02',
    title: 'Refines Rapid Thought Structuring',
    desc: 'Strict 10-minute teaching timers train you to distill dense frameworks into crisp, persuasive explanations.',
  },
  {
    num: '03',
    title: 'Zero-Jealousy Professional Networks',
    desc: 'Accelerates upskilling by teaching others what you learn while building lasting, high-trust peer networks.',
  },
]

export default function NutrientsPage({ currentPath, onNavigate, onOpenPortal }) {
  return (
    <PageShell
      kicker="PEER INTELLECTUAL HUB // /NUTRIENTS"
      title="MIND NUTRIENTS"
      subtitle="Weekly peer-learning batches where members across every discipline take turns teaching practical modern frameworks in 10 minutes."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="APPLY FOR INVITE ALLOCATION"
      ctaPortalTitle="MIND NUTRIENTS PEER NETWORK"
    >
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
            01 — HOW MIND NUTRIENTS OPERATES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#1f060a] mt-1">
            STUDY INDEPENDENTLY. TEACH IN 10 MINUTES.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {PILLARS.map((p) => (
            <div
              key={p.num}
              className="border-2 border-[#1f060a] bg-[#fff9eb] p-7 brutal-shadow hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center justify-between font-mono text-xs font-bold uppercase text-[#7c1523] mb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Brain className="w-4 h-4" /> PILLAR
                </span>
                <span>[{p.num}]</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#1f060a] mb-3">
                {p.title}
              </h3>
              <p className="font-serif text-base text-[#343d3a] leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Topic Domains */}
        <div className="mb-14 border-2 border-[#1f060a] bg-[#e9efed] p-6 sm:p-8 brutal-shadow">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#5d0d18] mb-2">
            02 — WEEKLY TEACHING DOMAINS
          </div>
          <h3 className="font-display text-3xl text-[#1f060a] mb-6">
            PRACTICAL MODERN FRAMEWORKS COVERED
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NUTRIENTS_DOMAINS.map((d) => (
              <div key={d.title} className="border-2 border-[#1f060a] bg-[#fff9eb] p-5">
                <div className="font-grotesk font-bold text-lg text-[#1f060a] mb-1">{d.title}</div>
                <p className="font-serif text-sm text-[#343d3a]">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-[3px] border-[#1f060a] bg-[#5d0d18] text-[#fff9eb] p-7 sm:p-10 brutal-shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#9fb2ac] mb-2">
              TO PRESERVE HIGH-QUALITY SHARING
            </div>
            <h3 className="font-display text-3xl sm:text-4xl">
              BATCHES ARE STRICTLY INVITE-ONLY
            </h3>
            <p className="font-serif text-lg text-[#fff9eb]/85 mt-2 max-w-xl">
              Apply to the weekend active showcase to secure your invitation badge and join the next Mind Nutrients cohort.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenPortal('MIND NUTRIENTS PEER NETWORK')}
            className="shrink-0 font-mono text-xs font-bold uppercase px-6 py-3.5 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] hover:bg-[#fff9eb] transition-colors inline-flex items-center gap-2 cursor-pointer w-fit"
          >
            APPLY FOR INVITE ALLOCATION <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
