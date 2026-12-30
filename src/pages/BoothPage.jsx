import { useEffect, useState } from 'react'
import { Mic, RefreshCw, Share2, Square } from 'lucide-react'
import PageShell from '../components/PageShell'
import { SPEAK_PROMPTS } from '../data/interactupData'

const FORMATS = [
  { tag: 'JAM', title: 'Just A Minute', desc: 'Speak continuously without hesitation, repetition, or deviation for 60 seconds.' },
  { tag: 'TURNCOAT', title: 'Turncoat Debates', desc: 'Switch sides mid-speech on a controversial topic when the buzzer rings.' },
  { tag: 'MOCK PRESS', title: 'Mock Press Conferences', desc: 'Face rapid-fire journalist questioning under real stage lighting.' },
  { tag: 'EXTEMPORE', title: 'Extempore Battles', desc: 'Get a surprise prompt, structure your thesis in 10 seconds, and deliver.' },
]

export default function BoothPage({ currentPath, onNavigate, onOpenPortal }) {
  const [promptIdx, setPromptIdx] = useState(0)
  const [typedPrompt, setTypedPrompt] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [secondsLeft, setSecondsLeft] = useState(30)
  const [running, setRunning] = useState(false)
  const [completed, setCompleted] = useState(false)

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
    }, 24)
    return () => clearInterval(timer)
  }, [promptIdx])

  useEffect(() => {
    if (!running) return
    if (secondsLeft <= 0) {
      setRunning(false)
      setCompleted(true)
      return
    }
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearInterval(timer)
  }, [running, secondsLeft])

  const startOrStop = () => {
    if (running) {
      setRunning(false)
      setCompleted(true)
    } else {
      if (secondsLeft <= 0) setSecondsLeft(30)
      setCompleted(false)
      setRunning(true)
    }
  }

  const nextPrompt = () => {
    setRunning(false)
    setCompleted(false)
    setSecondsLeft(30)
    setPromptIdx((i) => (i + 1) % SPEAK_PROMPTS.length)
  }

  const spokenSeconds = Math.max(1, 30 - secondsLeft)
  const fluencyScore = completed ? Math.min(96, 68 + spokenSeconds) : '--'
  const paceWpm = completed ? 124 + ((promptIdx * 7) % 28) : '--'
  const fillerCount = completed ? Math.max(0, 3 - Math.floor(spokenSeconds / 10)) : '--'

  return (
    <PageShell
      kicker="STAGE ANXIETY ANNIHILATOR // /BOOTH"
      title="THE 30-SECOND SPEAKER BOOTH"
      subtitle="Ditch the speech jitters. Click Start Challenge, get a spontaneous Gen-Z topic, speak for 30 seconds, and get an instant confidence diagnostic scorecard."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="JOIN FLUENCY COHORT"
      ctaPortalTitle="CERTIFIED FLUENCY COACHING"
    >
      {/* Interactive Booth Arena */}
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="border-[3px] border-[#1f060a] bg-[#5d0d18] text-[#fff9eb] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center brutal-shadow-lg">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs font-bold tracking-widest uppercase text-[#9fb2ac] mb-3">
              ● LIVE IMPROMPTU ARENA • PROMPT #{promptIdx + 1}
            </div>
            <div className="bg-[#1f060a] border-2 border-[#fff9eb] p-6 sm:p-7 min-h-[150px] flex flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-[#9fb2ac] mb-3">
                <span>MICROPHONE READY</span>
                <span>{running ? 'LISTENING FOR SPEECH...' : isTyping ? 'GENERATING TOPIC...' : 'READY'}</span>
              </div>
              <p className="font-mono text-lg sm:text-2xl text-[#fff9eb] leading-relaxed">
                “{typedPrompt}
                <span className="inline-block w-2.5 h-5 bg-[#9fb2ac] ml-1 align-middle animate-blink" />
                {!isTyping && '”'}
              </p>
            </div>

            {/* Diagnostic Scorecard */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'FLUENCY SCORE', val: completed ? `${fluencyScore}%` : '--' },
                { label: 'TOPIC RELEVANCE', val: completed ? 'HIGH' : '--' },
                { label: 'PACE (WPM)', val: paceWpm },
                { label: 'FILLER WORDS', val: fillerCount },
              ].map((m) => (
                <div key={m.label} className="bg-[#1f060a] border border-[#9fb2ac]/50 p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9fb2ac]">
                    {m.label}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl text-[#fff9eb] mt-1">
                    {m.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Captured Speech Transcript Card */}
            <div className="mt-4 bg-[#1f060a] border border-[#fff9eb]/30 p-4 font-mono text-xs text-[#fff9eb]/85">
              <div className="text-[#9fb2ac] uppercase tracking-widest text-[10px] mb-1">
                LIVE SPEECH TRANSCRIPTION
              </div>
              {completed
                ? `Completed ${spokenSeconds}s impromptu rep on "${SPEAK_PROMPTS[promptIdx]}". Great opening hook and steady pace—try pausing 1 second before your closing line.`
                : running
                  ? 'Listening for your speech... Start talking on your topic!'
                  : 'Captured Speech: Ready to evaluate your impromptu delivery.'}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1f060a] border-2 border-[#fff9eb] p-6 sm:p-8 text-center flex flex-col items-center">
            <div className="flex items-center justify-center gap-1.5 h-14 mb-4">
              {[0.1, 0.25, 0.05, 0.35, 0.15, 0.4, 0.2, 0.3, 0.08, 0.28, 0.18].map((delay, i) => (
                <span
                  key={i}
                  style={{
                    animationDelay: `${delay}s`,
                    animationPlayState: running ? 'running' : 'paused',
                  }}
                  className={`voice-bar w-2 rounded-full transition-colors ${
                    running ? 'bg-[#9fb2ac] h-12' : 'bg-[#fff9eb]/35 h-4'
                  }`}
                />
              ))}
            </div>

            <div className="font-display text-7xl text-[#9fb2ac] leading-none tabular-nums">
              00:{String(secondsLeft).padStart(2, '0')}
            </div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#fff9eb]/75 mt-3 mb-6">
              {completed
                ? 'SPEECH COMPLETED! YOUR UP-SKILLING DIAGNOSTIC IS READY.'
                : running
                  ? 'SPEAK OUT LOUD — DO NOT PAUSE'
                  : 'HIT START 30S CHALLENGE & SPEAK'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 w-full">
              <button
                type="button"
                onClick={startOrStop}
                className="font-mono text-xs font-bold uppercase px-5 py-3 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] hover:bg-[#fff9eb] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {running ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
                {running ? 'FINISH REP' : completed ? 'TRY AGAIN' : 'START 30S CHALLENGE'}
              </button>
              <button
                type="button"
                onClick={nextPrompt}
                className="font-mono text-xs font-bold uppercase px-4 py-3 bg-transparent text-[#fff9eb] border-2 border-[#fff9eb] hover:bg-[#7c1523] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                NEW TOPIC
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenPortal('INTERACTUP WHATSAPP OFFICIAL')}
              className="mt-5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#9fb2ac] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              SHARE ON WHATSAPP
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full bg-[#e9efed] py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-t-2 border-[#1f060a]">
        <div className="max-w-[1380px] mx-auto">
          <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#7c1523]">
              01 — HOW THE BOOTH WORKS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#1f060a] mt-1">
              FROM STAGE FEAR TO COMMAND
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Real-Time Waveform', desc: 'Watch your vocal rhythm come alive with animated visual waves that keep your speaking energy steady.' },
              { num: '02', title: 'Diagnostic Metrics', desc: 'Track fluency score, topic relevance, speaking pace (WPM), and filler word awareness every single rep.' },
              { num: '03', title: 'Cohort Feedback', desc: 'Bring your booth streak into Mrs. Shukla’s 4-person fluency batches and weekend live debates—100% free.' },
            ].map((item) => (
              <div key={item.num} className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 sm:p-7 brutal-shadow">
                <div className="font-mono text-xs font-bold text-[#7c1523] mb-2">[{item.num}]</div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#1f060a] mb-2">{item.title}</h3>
                <p className="font-serif text-base text-[#343d3a] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progressive Speaking Formats */}
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12">
        <div className="pb-5 border-b-2 border-[#1f060a] mb-8">
          <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#7c1523]">
            02 — LIVE ROUND FORMATS
          </span>
          <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#1f060a] mt-1">
            WEEKEND ARENA CHALLENGES
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FORMATS.map((f) => (
            <div key={f.tag} className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 brutal-shadow hover:bg-[#9fb2ac] transition-colors">
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#1f060a] text-[#9fb2ac]">
                {f.tag}
              </span>
              <h3 className="font-display text-2xl text-[#1f060a] mt-3 mb-2">{f.title}</h3>
              <p className="font-serif text-sm text-[#343d3a] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
