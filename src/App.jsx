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
import BoothPage from './pages/BoothPage'
import ImmersionPage from './pages/ImmersionPage'
import GalleryPage from './pages/GalleryPage'
import CommitteePage from './pages/CommitteePage'
import CommitteeBenefitsPage from './pages/CommitteeBenefitsPage'
import MatchmakerPage from './pages/MatchmakerPage'
import StreakPage from './pages/StreakPage'
import AnnouncementsPage from './pages/AnnouncementsPage'
import StartupPage from './pages/StartupPage'
import NutrientsPage from './pages/NutrientsPage'
import ImpactPage from './pages/ImpactPage'
import NotFoundPage from './pages/NotFoundPage'
import ErrorPage from './pages/ErrorPage'
import BlockTransition from './components/BlockTransition'
import ErrorBoundary from './components/ErrorBoundary'

gsap.registerPlugin(ScrollTrigger)

const SUBPAGE_MAP = {
  '/booth': BoothPage,
  '/immersion': ImmersionPage,
  '/gallery': GalleryPage,
  '/committee': CommitteePage,
  '/committee-benefits': CommitteeBenefitsPage,
  '/matchmaker': MatchmakerPage,
  '/streak': StreakPage,
  '/announcements': AnnouncementsPage,
  '/startup': StartupPage,
  '/nutrients': NutrientsPage,
  '/impact': ImpactPage,
}

const ROUTE_META = {
  '/': {
    title: 'InteractUp™ — Global Public Speaking, Leadership & Live Execution Ecosystem',
    desc: 'A 100% free global public speaking, leadership, and live project ecosystem with 6,000+ members across 45+ campuses.',
  },
  '/booth': {
    title: '30-Second Speaker Booth | InteractUp™',
    desc: 'Conquer stage anxiety with impromptu topics, live waveform feedback, and instant fluency diagnostics.',
  },
  '/immersion': {
    title: 'University Immersion Program — New Delhi | InteractUp™',
    desc: 'Customizable 2–7 day experiential learning immersion combining market sprints, mind games, and cultural exchange.',
  },
  '/gallery': {
    title: 'The Live Experience Gallery | InteractUp™',
    desc: 'Glimpses of InteractUp masterclasses, mock presses, debate battles, and offline city chapters.',
  },
  '/committee': {
    title: 'National Core Committee Members | InteractUp™',
    desc: 'Meet the dedicated student and alumni leaders steering InteractUp across 45+ campus chapters.',
  },
  '/committee-benefits': {
    title: 'Committee Benefits & Privilege Charter | InteractUp™',
    desc: 'Offer letters, tenure certificates, Founder LORs, Executive Alum Guild, and 20-Year Sovereign Board Fund.',
  },
  '/matchmaker': {
    title: 'Find Your Perfect Circle | InteractUp™',
    desc: 'Answer 3 quick questions to discover the InteractUp cohorts and peer circles that fit your goals.',
  },
  '/streak': {
    title: 'Streak Arena & Certificate Verification | InteractUp™',
    desc: 'Verify InteractUp Certificate IDs, climb the Conquest Leaderboard, and track Central Arena Events.',
  },
  '/announcements': {
    title: 'Announcements & Newsletters | InteractUp™',
    desc: 'Live community milestones, fluency cohort slot openings, and city chapter meetup updates.',
  },
  '/startup': {
    title: 'Startup Launchpad & Syndicate | InteractUp™',
    desc: 'Co-create early-stage products, match with co-founders, and pitch inside safe weekend showcases.',
  },
  '/nutrients': {
    title: 'Mind Nutrients Peer Intellectual Hub | InteractUp™',
    desc: 'Weekly invite-only 6–7 builder micro-batches teaching AI workflows, valuation, policy, and strategy.',
  },
  '/impact': {
    title: 'Impact & Brand Partnerships | InteractUp™',
    desc: 'Partner with InteractUp for Pan-India mystery audits, research, and official college chapters.',
  },
  '/505': {
    title: '505 Server Error | InteractUp™',
    desc: 'An unexpected server or version error occurred.',
  },
}

function normalizePath(pathname) {
  return (pathname || '/').replace(/\/+$/, '') || '/'
}

export default function App() {
  const lenisRef = useRef(null)
  const mainRef = useRef(null)
  const transitionTimers = useRef([])
  const [loaded, setLoaded] = useState(false)
  const [activePortal, setActivePortal] = useState(null)
  const [filmOpen, setFilmOpen] = useState(false)
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname))
  const [transitionPhase, setTransitionPhase] = useState('idle') // 'idle' | 'covering' | 'covered' | 'revealing'

  // Sync dynamic document title & meta description per route
  useEffect(() => {
    const meta = ROUTE_META[currentPath] || {
      title: '404 — Page Not Found | InteractUp™',
      desc: 'The page you are looking for does not exist.',
    }
    document.title = meta.title
    const descTag = document.querySelector('meta[name="description"]')
    if (descTag) descTag.setAttribute('content', meta.desc)
  }, [currentPath])

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      transitionTimers.current.forEach((t) => clearTimeout(t))
    }
  }, [])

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

  // Ensure ScrollTrigger refreshes cleanly once loaded
  useEffect(() => {
    if (!loaded) return
    ScrollTrigger.refresh()
  }, [loaded])

  const runBlockTransition = useCallback((onSwap) => {
    transitionTimers.current.forEach((t) => clearTimeout(t))
    transitionTimers.current = []
    setTransitionPhase('covering')

    const t1 = setTimeout(() => {
      setTransitionPhase('covered')
      onSwap()
      const t2 = setTimeout(() => {
        setTransitionPhase('revealing')
        const t3 = setTimeout(() => {
          setTransitionPhase('idle')
        }, 560)
        transitionTimers.current.push(t3)
      }, 90)
      transitionTimers.current.push(t2)
    }, 520)
    transitionTimers.current.push(t1)
  }, [])

  const handleNavigate = useCallback(
    (href) => {
      if (!href || activePortal) return

      // Route navigation (/booth, /immersion, /, etc.) with Block-Sheet Transition
      if (href.startsWith('/')) {
        const nextPath = normalizePath(href)
        if (nextPath === currentPath) {
          if (lenisRef.current) lenisRef.current.scrollTo(0)
          else window.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }
        runBlockTransition(() => {
          if (window.location.pathname !== nextPath) {
            window.history.pushState({}, '', nextPath)
          }
          setCurrentPath(nextPath)
          if (lenisRef.current) {
            lenisRef.current.start()
            lenisRef.current.scrollTo(0, { immediate: true })
          } else {
            window.scrollTo(0, 0)
          }
        })
        return
      }

      // Hash navigation (#who-we-are, etc.) — if on a subpage, transition home first
      const scrollToHash = () => {
        const target = document.querySelector(href)
        if (!target) return
        if (lenisRef.current) {
          lenisRef.current.start()
          lenisRef.current.scrollTo(target, { offset: href === '#hero' ? 0 : -40 })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }

      if (currentPath !== '/') {
        runBlockTransition(() => {
          window.history.pushState({}, '', '/')
          setCurrentPath('/')
          setTimeout(scrollToHash, 80)
        })
      } else {
        scrollToHash()
      }
    },
    [activePortal, currentPath, runBlockTransition],
  )

  const handleWatchFilm = useCallback(() => {
    setFilmOpen(true)
    handleNavigate('#showreel')
  }, [handleNavigate])

  const ActiveSubpage = SUBPAGE_MAP[currentPath]
  const isErrorRoute = currentPath === '/505' || currentPath === '/500' || currentPath === '/error'
  const isNotFound = currentPath !== '/' && !ActiveSubpage && !isErrorRoute

  return (
    <ErrorBoundary>
    <div className="relative w-full min-h-screen bg-[#1f060a]">
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      <BlockTransition phase={transitionPhase} />

      <Navbar
        onNavigate={handleNavigate}
        onOpenPortal={(title) => setActivePortal(title)}
        onMenuToggle={handleMenuToggle}
      />

      <main ref={mainRef} className="relative">
        {isErrorRoute ? (
          <ErrorPage code="505" onNavigate={handleNavigate} />
        ) : isNotFound ? (
          <NotFoundPage onNavigate={handleNavigate} />
        ) : ActiveSubpage ? (
          <ActiveSubpage
            currentPath={currentPath}
            onNavigate={handleNavigate}
            onOpenPortal={(title) => setActivePortal(title)}
          />
        ) : (
          <>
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

            {/* Stacked Deck 03: Scroll Color-Changing Manifesto */}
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
              <LiveProjectsAndBooth
                onOpenPortal={(title) => setActivePortal(title)}
                onNavigate={handleNavigate}
              />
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
          </>
        )}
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
    </ErrorBoundary>
  )
}
