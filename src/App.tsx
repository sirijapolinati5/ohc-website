import { useEffect, useRef, useState } from 'react'
import { Icon } from './components/Icon'
import { Preloader, RouteCurtain } from './components/Transitions'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import { Footer } from './components/Sections'
import Farmers from './pages/Farmers'
import Home from './pages/Home'
import Partners from './pages/Partners'
import Solutions from './pages/Solutions'
import BeyondOrganic from './pages/BeyondOrganic'
import Knowledge from './pages/Knowledge'
import About from './pages/About'
import Connect from './pages/Connect'


/**
 * Custom cursor (dot + trailing ring) and the pointer tracking that drives `.card-fx`
 * spotlight / tilt and `.card-ink` colour spread.
 */
function CursorAndCards() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    let last: HTMLElement | null = null
    let lastBtn: HTMLElement | null = null
    const onMove = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      const t = e.target as HTMLElement
      ring.current?.classList.toggle('is-hover', !!t.closest('a, button, .card-fx, input'))
      ring.current?.classList.toggle('on-dark', !!t.closest('.bg-forest-900, .bg-forest-800, header'))

      // magnetic buttons: pull toward the cursor, spring back when it leaves
      const btn = t.closest<HTMLElement>('.btn-shine')
      if (lastBtn && lastBtn !== btn) { lastBtn.style.setProperty('--bx', '0px'); lastBtn.style.setProperty('--by', '0px') }
      lastBtn = btn
      if (btn) {
        const b = btn.getBoundingClientRect()
        btn.style.setProperty('--bx', `${(x - (b.left + b.width / 2)) * 0.3}px`)
        btn.style.setProperty('--by', `${(y - (b.top + b.height / 2)) * 0.4}px`)
      }

      const card = t.closest<HTMLElement>('.card-fx')
      if (last && last !== card) { last.style.setProperty('--rx', '0deg'); last.style.setProperty('--ry', '0deg') }
      last = card
      if (card) {
        const b = card.getBoundingClientRect()
        const px = (x - b.left) / b.width, py = (y - b.top) / b.height
        card.style.setProperty('--mx', `${px * 100}%`)
        card.style.setProperty('--my', `${py * 100}%`)
        const tilt = card.classList.contains('no-tilt') ? 0 : 6
        card.style.setProperty('--rx', `${(0.5 - py) * tilt}deg`)
        card.style.setProperty('--ry', `${(px - 0.5) * tilt}deg`)
      }
    }
    addEventListener('pointermove', onMove, { passive: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove) }
  }, [])
  return (
    <>
      <div ref={ring} className="cursor-ring" style={{ left: 0, top: 0 }} />
      <div ref={dot} className="cursor-dot" />
    </>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

/** Floating back-to-top button with a ring that fills as you scroll. */
function BackToTop() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => setP(scrollY / Math.max(1, document.body.scrollHeight - innerHeight))
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  const C = 2 * Math.PI * 22
  return (
    <button onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
      className={`fixed right-4 bottom-4 z-40 grid size-13 cursor-pointer place-items-center rounded-full bg-forest-900 text-lg text-lime shadow-[0_12px_30px_oklch(0.235_0.047_159/.35)] transition-all duration-500 ease-soft hover:-translate-y-1 md:right-8 md:bottom-8 ${p > 0.08 ? 'opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
      <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90">
        <circle cx="26" cy="26" r="22" fill="none" strokeWidth="2" className="stroke-sage/20" />
        <circle cx="26" cy="26" r="22" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-lime"
          strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
      </svg>
      <Icon name="arrow-up" />
    </button>
  )
}

const SITE = 'OHC – Plant to Planet'
const TITLES: Record<string, string> = {
  '/': `${SITE} | Seeds, Fertilizers, Biologicals & Farm Solutions | An initiative by Biofac Inputs Pvt. Ltd.`,
  '/farmers': `Farmer Solutions – Seeds, Fertilizers & Crop Care | ${SITE}`,
  '/partners': `Partner With OHC – Brands, Dealers & Collaborators | ${SITE}`,
  '/services': `Services – Soil Testing, Smart Farming & Irrigation | ${SITE}`,
  '/beyond-organic': `Beyond Organic – Biologicals & Sustainable Agriculture | ${SITE}`,
  '/knowledge': `Knowledge Hub – Crop Guides & Farming Insights | ${SITE}`,
  '/about': `About OHC – One Health Centre by Biofac Inputs | ${SITE}`,
  '/connect': `Connect – Visit or Contact OHC | ${SITE}`,
}

function Page() {
  const location = useLocation()
  useEffect(() => {
    document.title = TITLES[location.pathname.replace(/\/+$/, '') || '/'] ?? SITE
  }, [location.pathname])
  return (
    <main key={location.pathname} className="page-enter" data-page={location.pathname.slice(1) || "home"}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/farmers" element={<Farmers />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/services" element={<Solutions />} />
        <Route path="/beyond-organic" element={<BeyondOrganic />} />
        <Route path="/knowledge" element={<Knowledge />} />
        <Route path="/about" element={<About />} />
        <Route path="/connect" element={<Connect />} />
      </Routes>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CursorAndCards />
      <Header />
      <Page />
      <Footer />
      <BackToTop />
      <RouteCurtain />
      <Preloader />
    </BrowserRouter>
  )
}
