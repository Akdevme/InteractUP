import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PixelShowreelSection from './components/PixelShowreelSection'
import WhoWeAreManifesto from './components/WhoWeAreManifesto'
import WhatWeDoGrid from './components/WhatWeDoGrid'
import LiveProjectsAndBooth from './components/LiveProjectsAndBooth'
import PathwaysSection from './components/PathwaysSection'
import FaqAndVoices from './components/FaqAndVoices'
import ApplicationPortal, { PortalModal } from './components/ApplicationPortal'
import MarqueeStrip from './components/MarqueeStrip'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef(null)
  const mainRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [activePortal, setActivePortal] = useState(null)
  const [filmOpen, setFilmOpen] = useState(false)

  // Initialize Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause/resume Lenis when menu drawer or modal opens so mobile never gets stuck
  const handleMenuToggle = useCallback((isOpen) => {
    if (!lenisRef.current) return
    if (isOpen) lenisRef.current.stop()
    else lenisRef.current.start()
  }, [])

  useEffect(() => {
    if (!lenisRef.current) return
    if (activePortal || !loaded) lenisRef.current.stop()
    else lenisRef.current.start()
  }, [activePortal, loaded])

  // Stacked deck reveal choreography for lower sections
  useEffect(() => {
    if (!loaded || !mainRef.current) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.stacked-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0.92, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'top 48%',
              scrub: 0.5,
            },
          },
        )
      })
    }, mainRef)

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [loaded])

  const handleNavigate = useCallback(
    (href) => {
      if (!href || activePortal) return
      const target = document.querySelector(href)
      if (!target) return
      if (lenisRef.current) {
        lenisRef.current.start()
        lenisRef.current.scrollTo(target, { offset: href === '#hero' ? 0 : -40 })
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    },
    [activePortal],
  )

  const handleWatchFilm = useCallback(() => {
    setFilmOpen(true)
    handleNavigate('#showreel')
  }, [handleNavigate])

  return (
    <div className="relative w-full min-h-screen bg-[#1f060a]">
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      <Navbar
        onNavigate={handleNavigate}
        onOpenPortal={(title) => setActivePortal(title)}
        onMenuToggle={handleMenuToggle}
      />

      <main ref={mainRef} className="relative">
        {/* Stacked Deck 01: Sticky Hero + Auto-Exploding 3D Logo Cube + Pixel Rain */}
        <Hero
          onNavigate={handleNavigate}
          onOpenPortal={(title) => setActivePortal(title)}
          onWatchFilm={handleWatchFilm}
        />

        {/* Stacked Deck 02: Interactive Pixel-Matrix Background + Retro Window Showreel */}
        <div className="relative z-20">
          <PixelShowreelSection filmOpen={filmOpen} onToggleFilm={setFilmOpen} />
        </div>

        {/* Stacked Deck 03: Torn Paper-Cut Card + Scroll Color-Changing Manifesto */}
        <div className="relative z-30">
          <WhoWeAreManifesto onWatchFilm={handleWatchFilm} />
        </div>

        <MarqueeStrip />

        {/* Stacked Deck 04: Interactive Duotone -> Full Color Ecosystem Grid */}
        <div className="stacked-reveal relative z-30 shadow-[0_-18px_40px_rgba(13,13,13,0.22)]">
          <WhatWeDoGrid onOpenPortal={(title) => setActivePortal(title)} />
        </div>

        {/* Stacked Deck 05: Live Projects Track Switcher + 30s Speak Booth */}
        <div className="stacked-reveal relative z-30 shadow-[0_-18px_40px_rgba(13,13,13,0.35)]">
          <LiveProjectsAndBooth onOpenPortal={(title) => setActivePortal(title)} />
        </div>

        <MarqueeStrip
          bg="bg-[#5d0d18]"
          text="text-[#fff9eb]"
          items={[
            'MYSTERY AUDITS',
            'STOCK AUDITS',
            'COLLEGE CHAPTERS',
            'FLUENCY LABS',
            'CONNECT CIRCLE',
            'MIND NUTRIENTS',
          ]}
        />

        {/* Stacked Deck 06: Work Promise Pathways + College Chapters Carousel */}
        <div className="stacked-reveal relative z-30 shadow-[0_-18px_40px_rgba(13,13,13,0.18)]">
          <PathwaysSection onOpenPortal={(title) => setActivePortal(title)} />
        </div>

        {/* Stacked Deck 07: FAQ Accordion + Electric Orange Voices From The Crew */}
        <div className="stacked-reveal relative z-30 shadow-[0_-18px_40px_rgba(13,13,13,0.2)]">
          <FaqAndVoices />
        </div>

        {/* Stacked Deck 08: 9-Card Centralized Application Portal */}
        <div className="stacked-reveal relative z-30 shadow-[0_-18px_40px_rgba(13,13,13,0.22)]">
          <ApplicationPortal onOpenPortal={(title) => setActivePortal(title)} />
        </div>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenPortal={(title) => setActivePortal(title)}
      />

      <PortalModal
        portalTitle={activePortal}
        onClose={() => setActivePortal(null)}
      />
    </div>
  )
}
