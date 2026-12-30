import { useMemo } from 'react'

const COLS = 10
const ROWS = 6

// Creative editorial tile pattern strictly using InteractUp's palette:
// Bloodstone (#5d0d18), Misty Sage (#9fb2ac), Vanilla Custard (#fff9eb), Oxblood (#1f060a)
function getBlockVariant(row, col) {
  const hash = (row * 29 + col * 19 + row * col * 5) % 20
  if (hash === 1 || hash === 8 || hash === 14) return 'sage-dots'
  if (hash === 4 || hash === 12 || hash === 18) return 'cream-grid'
  if (hash === 6 || hash === 16) return 'oxblood-dots'
  if (hash === 10 || hash === 19) return 'sage-solid'
  return 'bloodstone'
}

const VARIANT_STYLES = {
  bloodstone: {
    backgroundColor: '#5d0d18',
  },
  'sage-solid': {
    backgroundColor: '#9fb2ac',
  },
  'sage-dots': {
    backgroundColor: '#9fb2ac',
    backgroundImage: 'radial-gradient(rgba(31, 6, 10, 0.45) 1.5px, transparent 1.5px)',
    backgroundSize: '8px 8px',
  },
  'cream-grid': {
    backgroundColor: '#fff9eb',
    backgroundImage:
      'linear-gradient(to right, rgba(93, 13, 24, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(93, 13, 24, 0.16) 1px, transparent 1px)',
    backgroundSize: '12px 12px',
  },
  'oxblood-dots': {
    backgroundColor: '#1f060a',
    backgroundImage: 'radial-gradient(rgba(159, 178, 172, 0.55) 1.4px, transparent 1.4px)',
    backgroundSize: '10px 10px',
  },
}

export default function BlockTransition({ phase }) {
  // phase: 'idle' | 'covering' | 'covered' | 'revealing'
  const blocks = useMemo(() => {
    const list = []
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        // Diagonal bottom-left -> top-right editorial wave
        const fromBottom = ROWS - 1 - r
        const diagWave = fromBottom * 38 + c * 18
        const jitter = ((r * 11 + c * 7) % 4) * 18
        const coverDelay = diagWave + jitter
        // Reveal peels back smoothly along the opposite diagonal
        const revealDelay = r * 32 + (COLS - 1 - c) * 16 + jitter
        list.push({
          key: `${r}-${c}`,
          variant: getBlockVariant(r, c),
          coverDelay,
          revealDelay,
        })
      }
    }
    return list
  }, [])

  const isVisible = phase === 'covering' || phase === 'covered'
  const isIdle = phase === 'idle'

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[90] ${
        isIdle ? 'pointer-events-none invisible' : 'pointer-events-auto visible'
      }`}
    >
      <div
        className="w-full h-full grid"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        }}
      >
        {blocks.map((b) => {
          const delay =
            phase === 'covering' ? b.coverDelay : phase === 'revealing' ? b.revealDelay : 0
          return (
            <div
              key={b.key}
              style={{
                ...VARIANT_STYLES[b.variant],
                transitionDelay: isIdle ? '0ms' : `${delay}ms`,
                transform: isVisible ? 'scaleY(1) scaleX(1)' : 'scaleY(0) scaleX(1)',
                transformOrigin: isVisible ? 'bottom' : 'top',
              }}
              className={`w-full h-full border border-[#1f060a]/15 will-change-transform ${
                isIdle ? '' : 'transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)]'
              }`}
            />
          )
        })}
      </div>

      {/* Minimal brand stamp visible only at full cover */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
          phase === 'covered' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="px-5 py-2.5 bg-[#1f060a] text-[#fff9eb] border-2 border-[#9fb2ac] brutal-shadow-sm flex items-baseline gap-1 select-none">
          <span className="font-grotesk font-bold text-lg tracking-tight">interact</span>
          <span className="font-script text-xl text-[#9fb2ac]">Up</span>
          <span className="font-mono text-[10px] tracking-widest uppercase ml-2 text-[#fff9eb]/75">
            // LOADING
          </span>
        </div>
      </div>
    </div>
  )
}
