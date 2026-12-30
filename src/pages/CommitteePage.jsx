import { ArrowRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import { COMMITTEE_ROSTER } from '../data/pagesData'

export default function CommitteePage({ currentPath, onNavigate, onOpenPortal }) {
  return (
    <PageShell
      kicker="LEADERSHIP & GOVERNANCE // /COMMITTEE"
      title="NATIONAL CORE COMMITTEE MEMBERS"
      subtitle="Recognizing our dedicated student and alumni leadership who steered InteractUp across diverse operational tenures."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="APPLY TO COMMITTEE"
      ctaPortalTitle="NATIONAL CORE COMMITTEES"
    >
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="mb-10 p-6 sm:p-8 border-2 border-[#1f060a] bg-[#e9efed] brutal-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523] mb-1">
              EXECUTIVE &amp; VOLUNTEER PRIVILEGE CHARTER
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1f060a]">
              BENEFITS OF NATIONAL CORE COMMITTEE MEMBER
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/committee-benefits')}
            className="font-mono text-xs font-bold uppercase px-5 py-3 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#9fb2ac] hover:text-[#1f060a] transition-colors inline-flex items-center gap-2 cursor-pointer w-fit shrink-0"
          >
            VIEW PRIVILEGE CHARTER <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
            MEET THE TEAM • @INTERACTUP
          </span>
          <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#1f060a] mt-1">
            NATIONAL CORE COMMITTEE DIRECTORY
          </h2>
          <p className="font-serif text-lg text-[#343d3a] mt-2 max-w-2xl">
            Meet the people who make it happen — members united by a shared purpose of empowering individuals, nurturing talent, and creating opportunities for growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMITTEE_ROSTER.map((member) => (
            <div
              key={member.id}
              className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 brutal-shadow hover:bg-[#9fb2ac]/25 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest text-[#7c1523] mb-3">
                  <span>{member.id}</span>
                  <span>{member.tenure}</span>
                </div>
                <h3 className="font-display text-3xl text-[#1f060a]">{member.name}</h3>
                <div className="font-grotesk font-bold text-sm uppercase text-[#5d0d18] mt-1">
                  {member.role}
                </div>
                <p className="font-serif text-base text-[#343d3a] mt-3 leading-relaxed">
                  {member.focus}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#1f060a]/20 font-mono text-[11px] font-semibold uppercase text-[#1f060a]/80">
                {member.chapter}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
