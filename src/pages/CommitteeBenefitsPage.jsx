import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import { COMMITTEE_BENEFITS_LIST } from '../data/pagesData'

export default function CommitteeBenefitsPage({ currentPath, onNavigate, onOpenPortal }) {
  return (
    <PageShell
      kicker="EXECUTIVE & VOLUNTEER PRIVILEGE CHARTER // /COMMITTEE-BENEFITS"
      title="BENEFITS OF NATIONAL CORE COMMITTEE MEMBER"
      subtitle="If you are a member of the National Core Committee and are volunteering for the NGO, you unlock these official credentials, career vault privileges, and long-term community endowments."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="BECOME CORE COMMITTEE MEMBER"
      ctaPortalTitle="NATIONAL CORE COMMITTEES"
    >
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="mb-8">
          <button
            type="button"
            onClick={() => onNavigate('/committee')}
            className="font-mono text-xs font-bold uppercase tracking-wider px-4 py-2 border-2 border-[#1f060a] bg-[#e9efed] hover:bg-[#9fb2ac] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            BACK TO NATIONAL CORE COMMITTEE DIRECTORY
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMITTEE_BENEFITS_LIST.map((b) => (
            <div
              key={b.num}
              className={`border-2 border-[#1f060a] p-7 brutal-shadow flex flex-col justify-between ${
                b.highlight ? 'bg-[#5d0d18] text-[#fff9eb]' : 'bg-[#fff9eb] text-[#1f060a]'
              }`}
            >
              <div>
                <div
                  className={`flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest mb-3 ${
                    b.highlight ? 'text-[#9fb2ac]' : 'text-[#7c1523]'
                  }`}
                >
                  <span>{b.tag}</span>
                  <span>[{b.num}]</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl leading-tight mb-3">
                  {b.title}
                </h2>
                <p
                  className={`font-serif text-base leading-relaxed ${
                    b.highlight ? 'text-[#fff9eb]/85' : 'text-[#343d3a]'
                  }`}
                >
                  {b.desc}
                </p>
              </div>
              <div
                className={`mt-6 pt-3 border-t font-mono text-[10px] font-bold uppercase tracking-wider ${
                  b.highlight ? 'border-[#fff9eb]/25 text-[#9fb2ac]' : 'border-[#1f060a]/20 text-[#5d0d18]'
                }`}
              >
                ✓ {b.badge}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 border-[3px] border-[#1f060a] bg-[#9fb2ac] p-7 sm:p-10 brutal-shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#5d0d18] mb-1">
              CAREER VAULT &amp; ANNUAL COMMUNITY ENDOWMENT
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-[#1f060a]">
              WANT TO VOLUNTEER FOR THE NGO &amp; LEAD?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onOpenPortal('NATIONAL CORE COMMITTEES')}
            className="shrink-0 font-mono text-xs font-bold uppercase px-6 py-3.5 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#5d0d18] transition-colors inline-flex items-center gap-2 cursor-pointer w-fit"
          >
            APPLY NOW <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </PageShell>
  )
}
