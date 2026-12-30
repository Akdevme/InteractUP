import { useState } from 'react'
import { ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react'
import PageShell from '../components/PageShell'
import {
  ACTIVE_PEERS,
  MATCHMAKER_QUESTIONS,
  MATCHMAKER_RECOMMENDATIONS,
} from '../data/pagesData'

export default function MatchmakerPage({ currentPath, onNavigate, onOpenPortal }) {
  const [answers, setAnswers] = useState({})
  const allAnswered = answers.profile && answers.priority && answers.commitment
  const recs =
    MATCHMAKER_RECOMMENDATIONS[answers.priority] ||
    MATCHMAKER_RECOMMENDATIONS.speaking

  return (
    <PageShell
      kicker="CIRCLE MATCHMAKER // /MATCHMAKER"
      title="FIND YOUR PERFECT CIRCLE"
      subtitle="Answer 3 brief questions to determine which InteractUp initiatives suit your immediate goals, then connect casually with active peers online now."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="JOIN OFFICIAL WHATSAPP"
      ctaPortalTitle="INTERACTUP WHATSAPP OFFICIAL"
    >
      <section className="max-w-[1180px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="space-y-8">
          {MATCHMAKER_QUESTIONS.map((q) => (
            <div
              key={q.id}
              className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 sm:p-8 brutal-shadow"
            >
              <h2 className="font-display text-2xl sm:text-3xl text-[#1f060a] mb-5">
                {q.question}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      className={`text-left p-4 border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        selected
                          ? 'bg-[#5d0d18] text-[#fff9eb] border-[#1f060a] brutal-shadow-sm'
                          : 'bg-[#e9efed] text-[#1f060a] border-[#1f060a] hover:bg-[#9fb2ac]'
                      }`}
                    >
                      <span className="font-grotesk font-bold text-sm sm:text-base">
                        {opt.label}
                      </span>
                      {selected && <CheckCircle2 className="w-5 h-5 shrink-0 text-[#9fb2ac]" />}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {allAnswered && (
          <div className="mt-10 border-[3px] border-[#1f060a] bg-[#9fb2ac] p-6 sm:p-8 brutal-shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-[#1f060a]">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#5d0d18]">
                  YOUR CURATED INITIATIVES MATCH
                </div>
                <h3 className="font-display text-3xl sm:text-4xl text-[#1f060a]">
                  RECOMMENDED CIRCLES
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="font-mono text-xs font-bold uppercase px-4 py-2 bg-[#fff9eb] text-[#1f060a] border-2 border-[#1f060a] hover:bg-[#1f060a] hover:text-[#fff9eb] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                RESTART QUIZ
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              {recs.map((r) => (
                <div key={r.name} className="border-2 border-[#1f060a] bg-[#fff9eb] p-6">
                  <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#1f060a] text-[#9fb2ac]">
                    {r.tag}
                  </span>
                  <h4 className="font-display text-2xl text-[#1f060a] mt-3">{r.name}</h4>
                  <p className="font-serif text-base text-[#343d3a] mt-2 mb-5">{r.desc}</p>
                  <button
                    type="button"
                    onClick={() => onOpenPortal(r.name.toUpperCase())}
                    className="font-mono text-xs font-bold uppercase px-4 py-2.5 bg-[#5d0d18] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#1f060a] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    UNLOCK ACCESS <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Active Peers Online Now */}
      <section className="w-full bg-[#e9efed] py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-t-2 border-[#1f060a]">
        <div className="max-w-[1180px] mx-auto">
          <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523]">
              ACTIVE PEERS ONLINE NOW
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1f060a] mt-1">
              CONNECT WITH BUILDERS MATCHING YOUR PROFILE
            </h2>
            <p className="font-serif text-base text-[#343d3a] mt-2">
              Connect casually with modern student builders on WhatsApp to discuss upskilling or attend a weekend table together.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACTIVE_PEERS.map((peer) => (
              <div key={peer.name} className="border-2 border-[#1f060a] bg-[#fff9eb] p-5 brutal-shadow">
                <div className="flex items-center justify-between mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16c96c] border border-[#1f060a]" />
                  <span className="font-mono text-[10px] font-bold text-[#5d0d18]">{peer.status}</span>
                </div>
                <div className="font-display text-2xl text-[#1f060a]">{peer.name}</div>
                <div className="font-grotesk text-sm font-bold text-[#414f4b] mt-1">{peer.track}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#7c1523] mt-3">
                  {peer.city}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
