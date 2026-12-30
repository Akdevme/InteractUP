import { ArrowLeft, RefreshCw } from 'lucide-react'
import DecryptText from '../components/DecryptText'

export default function ErrorPage({ code = '505', message, onNavigate, onRetry }) {
  return (
    <section className="hero-gradient relative min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-8 py-24 text-center overflow-hidden">
      <div className="halftone-overlay pointer-events-none absolute inset-0" />

      <div className="relative z-10 max-w-2xl w-full border-[3px] border-[#1f060a] bg-[#1f060a] text-[#fff9eb] p-8 sm:p-12 brutal-shadow-cream">
        <div className="inline-block font-mono text-xs font-bold tracking-widest uppercase px-3 py-1 bg-[#9fb2ac] text-[#1f060a] mb-5">
          SYSTEM STATUS // SERVER &amp; VERSION ERROR
        </div>

        <h1
          className="font-display text-[#9fb2ac] leading-none mb-3"
          style={{ fontSize: 'clamp(4.5rem, 14vw, 9rem)' }}
        >
          <DecryptText text={String(code)} triggerKey={1} speed={18} />
        </h1>

        <h2 className="font-display text-2xl sm:text-4xl uppercase text-[#fff9eb] mb-4">
          SOMETHING WENT OFF-SCRIPT.
        </h2>

        <p className="font-serif text-lg text-[#fff9eb]/80 leading-relaxed mb-8">
          {message ||
            'An unexpected error interrupted this page (HTTP 505 / Runtime Exception). Try reloading or head back to the Home Lounge.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => (onRetry ? onRetry() : window.location.reload())}
            className="font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] hover:bg-[#fff9eb] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            RELOAD PAGE
          </button>
          <button
            type="button"
            onClick={() => (onNavigate ? onNavigate('/') : (window.location.href = '/'))}
            className="font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 bg-transparent text-[#fff9eb] border-2 border-[#fff9eb] hover:bg-[#5d0d18] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO HOME LOUNGE
          </button>
        </div>
      </div>
    </section>
  )
}
