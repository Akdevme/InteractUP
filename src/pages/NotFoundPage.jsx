import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import DecryptText from '../components/DecryptText'

export default function NotFoundPage({ onNavigate }) {
  return (
    <section className="hero-gradient relative min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-8 py-24 text-center overflow-hidden">
      <div className="halftone-overlay pointer-events-none absolute inset-0" />

      <div className="relative z-10 max-w-2xl w-full border-[3px] border-[#1f060a] bg-[#fff9eb] p-8 sm:p-12 brutal-shadow-lg">
        <div className="inline-block font-mono text-xs font-bold tracking-widest uppercase px-3 py-1 bg-[#5d0d18] text-[#fff9eb] mb-5">
          ERROR // ROUTE NOT FOUND
        </div>

        <h1
          className="font-display text-[#1f060a] leading-none mb-3"
          style={{ fontSize: 'clamp(4.5rem, 14vw, 9rem)' }}
        >
          <DecryptText text="404" triggerKey={1} speed={18} />
        </h1>

        <h2 className="font-display text-2xl sm:text-4xl uppercase text-[#5d0d18] mb-4">
          THIS STAGE IS EMPTY.
        </h2>

        <p className="font-serif text-lg text-[#343d3a] leading-relaxed mb-8">
          The page you are looking for might have moved, been renamed, or doesn&apos;t exist yet. Head back to the Home Lounge or jump straight into an active arena.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#9fb2ac] hover:text-[#1f060a] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO HOME LOUNGE
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/booth')}
            className="font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#1f060a] hover:bg-[#5d0d18] hover:text-[#fff9eb] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            OPEN 30S SPEAK BOOTH
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
