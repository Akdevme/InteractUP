import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ALL_SIDEBAR_PAGES } from '../data/interactupData'
import DecryptText from './DecryptText'
import InteractUpMark from './InteractUpMark'

export default function Navbar({ onNavigate, onOpenPortal, onMenuToggle }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [decryptTick, setDecryptTick] = useState({})

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Sync menuOpen state to parent so Lenis pauses cleanly (prevents stuck drawer)
  useEffect(() => {
    onMenuToggle?.(menuOpen)
  }, [menuOpen, onMenuToggle])

  // Only handle Escape to close the drawer — no accidental single-letter page jumps!
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const triggerDecrypt = (id) => {
    setDecryptTick((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  }

  const handleLinkClick = (href, id) => {
    if (id) triggerDecrypt(id)
    setMenuOpen(false)
    setTimeout(() => onNavigate(href), 70)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#26080d]/68 backdrop-blur-xl border-b border-[#fff9eb]/20 py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
          {/* Left: Real InteractUp Animated Emblem */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('#hero')
            }}
            className="group flex items-center gap-2 text-[#fff9eb] z-20"
            aria-label="InteractUp Home"
          >
            <div className="w-10 h-10 flex items-center justify-center border border-[#fff9eb]/45 bg-[#5d0d18]/55 backdrop-blur-md group-hover:bg-[#9fb2ac] group-hover:border-[#1f060a] transition-all duration-300 group-hover:rotate-6">
              <InteractUpMark className="w-8 h-8" />
            </div>
          </a>

          {/* Center: Wordmark (Desktop & Mobile) */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('#hero')
            }}
            className="flex items-baseline gap-0.5 absolute left-1/2 -translate-x-1/2 text-[#fff9eb] select-none z-20"
          >
            <span className="font-grotesk font-bold text-lg sm:text-xl tracking-tight">interact</span>
            <span className="font-script text-xl sm:text-2xl text-[#9fb2ac] -ml-0.5">Up</span>
            <span className="font-mono text-[9px] ml-0.5 -translate-y-2 opacity-80">™</span>
          </a>

          {/* Right: Clean = / X toggle button (unified across Desktop, Tablet & Mobile) */}
          <button
            type="button"
            onClick={() => {
              triggerDecrypt('M')
              setMenuOpen((v) => !v)
            }}
            onMouseEnter={() => triggerDecrypt('M')}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="h-10 px-3 bg-[#5d0d18]/78 backdrop-blur-md text-[#fff9eb] border-2 border-[#fff9eb] flex items-center gap-2.5 shadow-[3px_3px_0px_#1f060a] hover:bg-[#9fb2ac] hover:text-[#1f060a] hover:border-[#1f060a] active:translate-x-[1px] active:translate-y-[1px] transition-all z-30 cursor-pointer"
          >
            <span className="hidden sm:inline font-mono text-[11px] font-bold tracking-wider uppercase">
              <DecryptText
                text={menuOpen ? 'CLOSE' : 'MENU'}
                triggerKey={decryptTick['M'] || 0}
                speed={22}
              />
            </span>
            <span className="flex flex-col items-center justify-center gap-1.5 w-6">
              <span
                className={`block w-6 h-[2.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[4px]' : ''
                }`}
              />
              <span
                className={`block w-6 h-[2.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[4px]' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Translucent Frosted Pixel-Glass Menu Drawer (z-[55] below header z-[60]) */}
      <div
        className={`fixed inset-0 z-[55] transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Translucent pixel backdrop — click outside to close */}
        <button
          type="button"
          aria-label="Close menu backdrop"
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 w-full h-full bg-[#26080d]/68 backdrop-blur-xl halftone-light cursor-default"
          style={{ backgroundSize: '14px 14px' }}
        />

        <div className="relative h-full max-w-[1440px] mx-auto px-5 sm:px-10 pt-24 pb-10 flex flex-col justify-between overflow-y-auto pointer-events-none">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pointer-events-auto">
            {ALL_SIDEBAR_PAGES.map((page, i) => (
              <button
                key={page.id}
                type="button"
                onClick={() => handleLinkClick(page.href, `menu-${page.id}`)}
                style={{ transitionDelay: menuOpen ? `${i * 26}ms` : '0ms' }}
                className={`group text-left border border-[#fff9eb]/35 bg-[#5d0d18]/35 backdrop-blur-md hover:bg-[#9fb2ac] hover:border-[#1f060a] p-4 sm:p-5 transition-all duration-300 cursor-pointer flex items-center justify-between ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <div>
                  <div className="font-mono text-[10px] tracking-widest text-[#9fb2ac] group-hover:text-[#1f060a] mb-1">
                    {page.id} // {page.tag}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl tracking-wide text-[#fff9eb] group-hover:text-[#1f060a]">
                    <DecryptText text={page.name} triggerKey={menuOpen ? 1 : 0} speed={22} />
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#fff9eb]/75 group-hover:text-[#1f060a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#fff9eb]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pointer-events-auto">
            <div className="font-mono text-xs text-[#fff9eb]/85">
              GLOBAL &amp; PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onOpenPortal('INTERACTUP WHATSAPP OFFICIAL')
              }}
              className="font-mono text-xs font-bold uppercase px-4 py-2.5 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] hover:bg-[#fff9eb] transition-colors cursor-pointer"
            >
              JOIN OFFICIAL WHATSAPP ↗
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
