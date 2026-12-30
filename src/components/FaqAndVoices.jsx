import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CREW_VOICES, FAQ_ITEMS } from '../data/interactupData'

export default function FaqAndVoices() {
  const [openIdx, setOpenIdx] = useState(0)
  const [voiceIdx, setVoiceIdx] = useState(0)

  const totalVoices = CREW_VOICES.length
  const firstVoice = CREW_VOICES[voiceIdx]
  const secondVoice = CREW_VOICES[(voiceIdx + 1) % totalVoices]

  return (
    <div className="relative z-30 w-full">
      {/* FAQ Section — Soft Cream #FDF3E3 with Animated Pixel-Reveal Accordion */}
      <section
        id="faq"
        className="w-full bg-[#e9efed] py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-t-2 border-[#1f060a]"
      >
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-8 text-center">
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#7c1523]">
              PUBLIC SPEAKING GUIDE &amp; FAQ
            </span>
            <h2
              className="font-display uppercase tracking-tight text-[#1f060a] mt-1 leading-none"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
            >
              GOT QUESTIONS? WE&apos;VE GOT ANSWERS.
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div
                  key={item.q}
                  className={`bg-[#fff9eb] border-2 border-[#1f060a] brutal-shadow overflow-hidden transition-colors duration-300 ${
                    isOpen ? 'bg-[#fff9eb]' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-grotesk font-bold text-base sm:text-xl uppercase tracking-tight text-[#1f060a] flex items-center gap-3">
                      <span
                        className={`hidden sm:inline-block font-mono text-[10px] px-1.5 py-0.5 border border-[#1f060a] transition-colors ${
                          isOpen ? 'bg-[#5d0d18] text-[#fff9eb]' : 'bg-[#e9efed] text-[#1f060a]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span>{item.q}</span>
                    </span>

                    {/* Animated rotating + / - icon box */}
                    <span
                      className={`shrink-0 relative w-9 h-9 border-2 border-[#1f060a] flex items-center justify-center transition-all duration-300 ${
                        isOpen ? 'bg-[#9fb2ac] rotate-180' : 'bg-[#fff9eb] group-hover:bg-[#9fb2ac]'
                      }`}
                    >
                      <span className="block w-4 h-[2.5px] bg-[#1f060a] rounded-full" />
                      <span
                        className={`block w-4 h-[2.5px] bg-[#1f060a] rounded-full absolute transition-all duration-300 ${
                          isOpen ? 'rotate-0 scale-x-0 opacity-0' : 'rotate-90 scale-x-100 opacity-100'
                        }`}
                      />
                    </span>
                  </button>

                  {/* Smooth CSS grid-rows expand + pixel bar reveal */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      {/* Animated pixel divider line */}
                      <div className="px-5 sm:px-7">
                        <div className="flex gap-1 py-1">
                          {Array.from({ length: 18 }).map((_, p) => (
                            <span
                              key={p}
                              style={{ transitionDelay: isOpen ? `${p * 18}ms` : '0ms' }}
                              className={`h-1.5 flex-1 transition-all duration-300 ${
                                isOpen
                                  ? p % 3 === 0
                                    ? 'bg-[#5d0d18] scale-x-100'
                                    : p % 2 === 0
                                      ? 'bg-[#9fb2ac] scale-x-100'
                                      : 'bg-[#1f060a] scale-x-100'
                                  : 'bg-[#1f060a] scale-x-0'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div
                        className={`px-5 sm:px-7 pb-6 pt-3 font-serif text-lg leading-relaxed text-[#343d3a] transition-transform duration-400 ${
                          isOpen ? 'translate-y-0' : '-translate-y-2'
                        }`}
                      >
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Voices From The Crew — Full Electric Orange #FF9408 Band */}
      <section
        id="voices"
        className="w-full bg-[#9fb2ac] py-20 sm:py-24 px-5 sm:px-8 lg:px-12 border-t-2 border-[#1f060a]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="pb-5 border-b-2 border-[#1f060a]">
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#1f060a]">
              §05 — STORIES
            </span>
            <h2
              className="font-display uppercase tracking-tight text-[#1f060a] mt-1 leading-[0.94]"
              style={{ fontSize: 'clamp(2.9rem, 6.4vw, 5.4rem)' }}
            >
              VOICES FROM THE CREW
            </h2>
          </div>

          <div className="flex items-center justify-end gap-2.5 py-5">
            <button
              type="button"
              onClick={() => setVoiceIdx((i) => (i - 1 + totalVoices) % totalVoices)}
              aria-label="Previous story"
              className="w-9 h-9 border-2 border-[#1f060a] bg-[#fff9eb] text-[#1f060a] flex items-center justify-center hover:bg-[#1f060a] hover:text-[#fff9eb] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs font-bold text-[#1f060a] px-1.5 tabular-nums">
              {String(voiceIdx + 1).padStart(2, '0')} / {String(totalVoices).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setVoiceIdx((i) => (i + 1) % totalVoices)}
              aria-label="Next story"
              className="w-9 h-9 border-2 border-[#1f060a] bg-[#fff9eb] text-[#1f060a] flex items-center justify-center hover:bg-[#1f060a] hover:text-[#fff9eb] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 pt-2">
            {[firstVoice, secondVoice].map((v, idx) => (
              <blockquote
                key={`${v.id}-${idx}`}
                className={`border-l-2 border-[#1f060a] pl-6 sm:pl-8 pr-4 py-2 flex flex-col justify-between ${
                  idx === 1 ? 'mt-8 md:mt-0' : ''
                }`}
              >
                <div>
                  <div className="font-mono text-[11px] font-bold tracking-wider text-[#1f060a]/75 mb-4">
                    {v.id}
                  </div>
                  <p className="font-serif italic text-2xl sm:text-[1.7rem] leading-[1.35] text-[#1f060a]">
                    “{v.quote}”
                  </p>
                </div>
                <footer className="mt-7 pt-4 border-t border-[#1f060a]/25">
                  <div className="font-grotesk font-bold text-base uppercase text-[#1f060a]">
                    {v.name}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#1f060a]/75 mt-0.5">
                    {v.role}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
