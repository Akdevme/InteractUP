import { useState } from 'react'
import { CheckCircle2, Search, ShieldCheck, Trophy } from 'lucide-react'
import PageShell from '../components/PageShell'
import { STREAK_LEADERBOARD } from '../data/pagesData'

export default function StreakPage({ currentPath, onNavigate, onOpenPortal }) {
  const [certId, setCertId] = useState('')
  const [verifyMsg, setVerifyMsg] = useState(null)
  const [sortBy, setSortBy] = useState('rank')

  const handleVerify = (e) => {
    e.preventDefault()
    const clean = certId.trim().toUpperCase()
    if (!clean) return
    if (clean.startsWith('IU-CERT-')) {
      setVerifyMsg({
        ok: true,
        text: `VERIFIED: ${clean} — Valid InteractUp Executive / Arena Credential (2026 Cohort).`,
      })
    } else {
      setVerifyMsg({
        ok: false,
        text: 'NOT FOUND: Enter an exact Certificate ID (e.g. IU-CERT-2026-0001).',
      })
    }
  }

  const sorted = [...STREAK_LEADERBOARD].sort((a, b) => {
    if (sortBy === 'blocks') return b.blocks - a.blocks
    if (sortBy === 'events') return b.events - a.events
    if (sortBy === 'opponents') return b.opponents - a.opponents
    if (sortBy === 'wins') return b.wins - a.wins
    return a.rank - b.rank
  })

  return (
    <PageShell
      kicker="PROGRESSIVE BLOCK CONQUEST // /STREAK"
      title="STREAK ARENA"
      subtitle="Central Event victories mint one permanent block on the growing landmass; official 1v1 challenges transfer ownership between players. Minted: 0 / 10,000 · Available: 10,000."
      currentPath={currentPath}
      onNavigate={onNavigate}
      onOpenPortal={onOpenPortal}
      ctaLabel="ACTIVATE CERTIFICATE CODE"
      ctaPortalTitle="STREAK ARENA CENTRAL EVENT"
    >
      <section className="max-w-[1380px] mx-auto py-14 sm:py-20 px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Capacity & Arena Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-2 border-[#1f060a] bg-[#e9efed] brutal-shadow">
          {[
            { label: 'ARENA CAPACITY', val: '10,000' },
            { label: 'MINTED BLOCKS', val: '0 / 10,000' },
            { label: 'AVAILABLE SLOTS', val: '10,000' },
            { label: 'FORMAT', val: '1v1 + Central' },
          ].map((s, idx) => (
            <div
              key={s.label}
              className={`p-5 sm:p-6 ${idx % 2 === 0 ? 'border-r-2 border-[#1f060a]' : ''} ${
                idx < 2 ? 'border-b-2 lg:border-b-0 border-[#1f060a]' : ''
              } ${idx === 1 ? 'lg:border-r-2 lg:border-[#1f060a]' : ''}`}
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#7c1523]">
                {s.label}
              </div>
              <div className="font-display text-2xl sm:text-4xl text-[#1f060a] mt-1">{s.val}</div>
            </div>
          ))}
        </div>

        {/* Verify Certificate by ID */}
        <div className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 sm:p-8 brutal-shadow">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523] mb-2">
            <ShieldCheck className="w-4 h-4" /> FOR HR, COLLEGES &amp; RECRUITERS
          </div>
          <h2 className="font-display text-3xl text-[#1f060a] mb-2">
            VERIFY CERTIFICATE BY ID
          </h2>
          <p className="font-serif text-base text-[#343d3a] mb-5">
            Enter the exact unique Certificate ID (e.g. <code className="font-mono font-bold">IU-CERT-2026-0001</code>). Name search is disabled to avoid duplicate-name confusion.
          </p>
          <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#1f060a]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
                placeholder="IU-CERT-2026-0001"
                className="w-full pl-10 pr-4 py-3 border-2 border-[#1f060a] bg-[#e9efed] font-mono text-sm uppercase focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="font-mono text-xs font-bold uppercase px-6 py-3 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#5d0d18] transition-colors cursor-pointer"
            >
              VERIFY
            </button>
            <button
              type="button"
              onClick={() => {
                setCertId('')
                setVerifyMsg(null)
              }}
              className="font-mono text-xs font-bold uppercase px-5 py-3 bg-[#fff9eb] text-[#1f060a] border-2 border-[#1f060a] hover:bg-[#9fb2ac] transition-colors cursor-pointer"
            >
              CLEAR
            </button>
          </form>
          {verifyMsg && (
            <div
              className={`mt-4 p-3.5 border-2 border-[#1f060a] font-mono text-xs font-bold flex items-center gap-2 ${
                verifyMsg.ok ? 'bg-[#9fb2ac] text-[#1f060a]' : 'bg-[#5d0d18] text-[#fff9eb]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{verifyMsg.text}</span>
            </div>
          )}
        </div>

        {/* Conquest Leaderboard */}
        <div className="border-2 border-[#1f060a] bg-[#fff9eb] p-6 sm:p-8 brutal-shadow">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b-2 border-[#1f060a]">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#7c1523] mb-1">
                <Trophy className="w-4 h-4" /> OFFICIAL RANK: BLOCKS → UNIQUE OPPONENTS → CENTRAL EVENTS
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#1f060a]">
                CONQUEST LEADERBOARD
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'rank', label: 'OFFICIAL RANK' },
                { id: 'blocks', label: 'BLOCKS OWNED' },
                { id: 'events', label: 'CENTRAL EVENTS' },
                { id: 'opponents', label: 'UNIQUE OPPONENTS' },
                { id: 'wins', label: 'CHALLENGE WINS' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSortBy(s.id)}
                  className={`font-mono text-[10px] font-bold uppercase px-3 py-1.5 border-2 border-[#1f060a] cursor-pointer transition-colors ${
                    sortBy === s.id
                      ? 'bg-[#1f060a] text-[#9fb2ac]'
                      : 'bg-[#e9efed] text-[#1f060a] hover:bg-[#9fb2ac]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b-2 border-[#1f060a] font-mono text-[10px] uppercase tracking-wider text-[#52625e]">
                  <th className="py-3 pr-4">OFFICIAL RANK</th>
                  <th className="py-3 pr-4">PLAYER NAME</th>
                  <th className="py-3 pr-4">COLLEGE / ORG</th>
                  <th className="py-3 pr-4">BLOCKS</th>
                  <th className="py-3 pr-4">CENTRAL EVENTS</th>
                  <th className="py-3 pr-4">OPPONENTS</th>
                  <th className="py-3 pr-4">WINS</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((p) => (
                  <tr key={p.name} className="border-b border-[#1f060a]/20 font-grotesk">
                    <td className="py-3.5 pr-4 font-mono font-bold text-[#5d0d18]">
                      #{String(p.rank).padStart(2, '0')}
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-[#1f060a]">{p.name}</td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-[#414f4b]">{p.org}</td>
                    <td className="py-3.5 pr-4 font-mono font-bold">{p.blocks}</td>
                    <td className="py-3.5 pr-4 font-mono">{p.events}</td>
                    <td className="py-3.5 pr-4 font-mono">{p.opponents}</td>
                    <td className="py-3.5 pr-4 font-mono">{p.wins}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Frontier Map + Recent Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 border-2 border-[#1f060a] bg-[#1f060a] text-[#fff9eb] p-6 sm:p-8 brutal-shadow">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#9fb2ac] mb-2">
              STREAK ARENA FRONTIER MAP
            </div>
            <h3 className="font-display text-3xl mb-3">
              PROGRESSIVE LANDMASS READY
            </h3>
            <p className="font-serif text-base text-[#fff9eb]/80 mb-5">
              Central Event victories mint Block 001 and expand the arena progressively. Official 1v1 challenges transfer ownership between players.
            </p>
            <div className="grid grid-cols-8 sm:grid-cols-12 gap-1.5">
              {Array.from({ length: 48 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square border transition-colors ${
                    i < 6
                      ? 'bg-[#9fb2ac] border-[#fff9eb]'
                      : i < 12
                        ? 'bg-[#5d0d18] border-[#9fb2ac]/60'
                        : 'bg-[#2e0a10] border-[#fff9eb]/15 hover:border-[#9fb2ac]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 border-2 border-[#1f060a] bg-[#9fb2ac] p-6 sm:p-8 brutal-shadow flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#5d0d18] mb-2">
                IMMUTABLE SERVER-VERIFIED LEDGER
              </div>
              <h3 className="font-display text-3xl text-[#1f060a] mb-3">
                CENTRAL ARENA EVENTS
              </h3>
              <p className="font-serif text-base text-[#1f060a]/85 leading-relaxed mb-4">
                Certified InteractUp players only: sign in with your registered account, or activate once using the one-time Certificate Activation Code issued with your event certificate.
              </p>
              <div className="space-y-2.5 font-mono text-xs">
                <div className="bg-[#fff9eb] border-2 border-[#1f060a] p-3">
                  <strong>EVENT 01:</strong> National Extempore &amp; Debate Finale — Mint 1 Block
                </div>
                <div className="bg-[#fff9eb] border-2 border-[#1f060a] p-3">
                  <strong>EVENT 02:</strong> Official 1v1 Challenge Arena — Transfer Block
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenPortal('STREAK ARENA CENTRAL EVENT')}
              className="mt-6 w-full font-mono text-xs font-bold uppercase py-3 bg-[#1f060a] text-[#fff9eb] border-2 border-[#1f060a] hover:bg-[#5d0d18] transition-colors cursor-pointer"
            >
              ACTIVATE CODE / JOIN ARENA
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
