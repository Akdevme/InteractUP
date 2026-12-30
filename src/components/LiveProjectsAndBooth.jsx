import { useEffect, useState } from 'react'
import { ArrowRight, Mic, RefreshCw, Square } from 'lucide-react'
import { LIVE_PROJECT_TRACKS, SPEAK_PROMPTS } from '../data/interactupData'

export default function LiveProjectsAndBooth({ onOpenPortal, onNavigate }) {
  const [selectedId, setSelectedId] = useState(LIVE_PROJECT_TRACKS[0].id)
  const activeTrack =
    LIVE_PROJECT_TRACKS.find((t) => t.id === selectedId) || LIVE_PROJECT_TRACKS[0]

  // 30-Second Speak Booth state + Pixel Typing Effect
  const [promptIdx, setPromptIdx] = useState(0)
  const [typedPrompt, setTypedPrompt] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [secondsLeft, setSecondsLeft] = useState(30)
  const [running, setRunning] = useState(false)

  // Character-by-character pixel typing effect whenever promptIdx changes
  useEffect(() => {
    const target = SPEAK_PROMPTS[promptIdx]
    let i = 0
    setTypedPrompt('')
    setIsTyping(true)

    const timer = setInterval(() => {
      i += 1
      setTypedPrompt(target.slice(0, i))
      if (i >= target.length) {
        clearInterval(timer)
        setIsTyping(false)
      }
    }, 26)

    return () => clearInterval(timer)
  }, [promptIdx])

  useEffect(() => {
    if (!running) return
    if (secondsLeft <= 0) {
      setRunning(false)
      return
    }
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearInterval(timer)
  }, [running, secondsLeft])

  const startOrStop = () => {
    if (running) {
      setRunning(false)
    } else {
      if (secondsLeft <= 0) setSecondsLeft(30)
      setRunning(true)
    }
  }

  const nextPrompt = () => {
    setRunning(false)
    setSecondsLeft(30)
    setPromptIdx((i) => (i + 1) % SPEAK_PROMPTS.length)
  }

  return (
    <section
      id="live-projects"
      className="relative z-30 w-full bg-[#1f060a] text-[#fff9eb] py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t-4 border-[#1f060a]"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Live Projects Interactive Track Switcher */}
        <div className="pb-6 border-b border-[#fff9eb]/20 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#9fb2ac]">
              §03 — LIVE PROJECTS &amp; REAL-WORLD EXECUTION
            </span>
            <h2
              className="font-display uppercase tracking-tight text-[#fff9eb] mt-1 leading-[0.95]"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.6rem)' }}
            >
              HANDS-ON BEYOND TEXTBOOKS
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 border border-[#9fb2ac] text-[#9fb2ac] w-fit">
            PAN-INDIA REACH • 45+ CITIES
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Featured Track Detail Card */}
          <div className="lg:col-span-6 bg-[#fff9eb] text-[#1f060a] border-2 border-[#fff9eb] brutal-shadow-cream p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#5d0d18] text-[#fff9eb]">
                {activeTrack.status}
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#52625e]">
                {activeTrack.scope}
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl tracking-tight text-[#1f060a] mb-3">
              {activeTrack.title}
            </h3>
            <p className="font-serif text-lg leading-relaxed text-[#343d3a] mb-6">
              {activeTrack.summary}
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {activeTrack.cities.map((city) => (
                <span
                  key={city}
                  className="font-mono text-[10px] font-semibold uppercase px-2.5 py-1 border border-[#1f060a] bg-[#e9efed] text-[#1f060a]"
                >
                  {city}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenPortal(`LIVE PROJECT: ${activeTrack.title}`)}
                className="font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#9fb2ac] hover:text-[#1f060a] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                EXPLORE COLLABORATIONS
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => (onNavigate ? onNavigate('/committee') : onOpenPortal('NATIONAL CORE COMMITTEES'))}
                className="font-mono text-xs font-bold uppercase tracking-wider px-4 py-3 bg-[#fff9eb] text-[#1f060a] border-2 border-[#1f060a] hover:bg-[#5d0d18] hover:text-[#fff9eb] transition-colors cursor-pointer"
              >
                MEET COMMITTEES
              </button>
            </div>
          </div>

          {/* Right Selectable List of 6 Tracks */}
          <div className="lg:col-span-6 flex flex-col gap-2.5">
            {LIVE_PROJECT_TRACKS.map((track, idx) => {
              const active = track.id === activeTrack.id
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedId(track.id)}
                  className={`group text-left w-full px-5 py-4 border-2 transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                    active
                      ? 'bg-[#9fb2ac] text-[#1f060a] border-[#fff9eb] translate-x-1 shadow-[4px_4px_0px_#fff9eb]'
                      : 'bg-[#2e0a10] text-[#fff9eb] border-[#fff9eb]/20 hover:bg-[#5d0d18] hover:border-[#9fb2ac] hover:translate-x-1.5'
                  }`}
                >
                  <div>
                    <div
                      className={`font-mono text-[10px] tracking-widest transition-colors ${
                        active ? 'opacity-80' : 'opacity-75 group-hover:text-[#9fb2ac] group-hover:opacity-100'
                      }`}
                    >
                      0{idx + 1} // {track.status.toUpperCase()}
                    </div>
                    <div className="font-grotesk font-bold text-lg sm:text-xl mt-0.5">
                      {track.title}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 transition-all duration-200 ${
                      active
                        ? 'translate-x-0.5 text-[#1f060a]'
                        : 'opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:text-[#9fb2ac]'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive 30-Second Speak Booth with Pixel-Typing Prompts */}
        <div
          id="speak-booth"
          className="mt-20 border-[3px] border-[#9fb2ac] bg-[#5d0d18] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center brutal-shadow-cream"
        >
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] font-bold tracking-widest uppercase text-[#9fb2ac] mb-2">
              ● INTERACTIVE MODULE // 30-SECOND SPEAK BOOTH
            </div>
            <h3 className="font-display text-3xl sm:text-5xl text-[#fff9eb] tracking-tight leading-none mb-4">
              BEAT STAGE FEAR IN 30 SECONDS.
            </h3>
            <div className="bg-[#1f060a] border-2 border-[#fff9eb] p-5 sm:p-6 min-h-[132px] flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-[#9fb2ac] mb-2">
                <span>IMPROMPTU PROMPT #{promptIdx + 1}</span>
                <span>{isTyping ? 'TYPING...' : 'READY'}</span>
              </div>
              <p className="font-mono text-base sm:text-xl text-[#fff9eb] leading-relaxed">
                “{typedPrompt}
                <span className="inline-block w-2.5 h-4 sm:h-5 bg-[#9fb2ac] ml-1 align-middle animate-blink" />
                {!isTyping && '”'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-[#1f060a] border-2 border-[#fff9eb] p-6 text-center">
            {/* Animated waveform bars */}
            <div className="flex items-center justify-center gap-1.5 h-12 mb-4">
              {[0.1, 0.25, 0.05, 0.35, 0.15, 0.4, 0.2, 0.3, 0.08, 0.28, 0.18].map(
                (delay, i) => (
                  <span
                    key={i}
                    style={{
                      animationDelay: `${delay}s`,
                      animationPlayState: running ? 'running' : 'paused',
                    }}
                    className={`voice-bar w-1.5 rounded-full transition-colors ${
                      running ? 'bg-[#9fb2ac] h-10' : 'bg-[#fff9eb]/35 h-4'
                    }`}
                  />
                ),
              )}
            </div>

            <div className="font-display text-6xl sm:text-7xl text-[#9fb2ac] leading-none tabular-nums">
              00:{String(secondsLeft).padStart(2, '0')}
            </div>
            <div className="font-mono text-[10px] tracking-widest uppercase text-[#fff9eb]/70 mt-2 mb-5">
              {secondsLeft === 0
                ? 'TIME UP! GREAT REP.'
                : running
                  ? 'SPEAK OUT LOUD — KEEP GOING'
                  : 'HIT START & SPEAK WITHOUT PAUSING'}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={startOrStop}
                className="font-mono text-xs font-bold uppercase px-5 py-2.5 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] hover:bg-[#fff9eb] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {running ? <Square className="w-3.5 h-3.5 fill-current" /> : <Mic className="w-3.5 h-3.5" />}
                {running ? 'PAUSE' : secondsLeft === 0 ? 'TRY AGAIN' : 'START 30S'}
              </button>
              <button
                type="button"
                onClick={nextPrompt}
                className="font-mono text-xs font-bold uppercase px-4 py-2.5 bg-transparent text-[#fff9eb] border-2 border-[#fff9eb] hover:bg-[#7c1523] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                NEW PROMPT
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
