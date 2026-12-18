import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

/** Leaf outline used by the loader and the page curtain; drawn with a stroke animation. */
function DrawLeaf({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <path className="draw-path" pathLength={1} d="M18 62C18 36 34 18 64 14c0 30-16 48-44 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path className="draw-path [animation-delay:.5s]" pathLength={1} d="M18 62 46 34M30 50h10M38 42v-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/** First-visit intro: a leaf draws itself, the wordmark rises letter by letter, a counter runs, then the panel lifts away. */
export function Preloader() {
  const [n, setN] = useState(0)
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setGone(true); return }
    document.body.style.overflow = 'hidden'
    let raf = 0, t0 = 0
    const tick = (t: number) => {
      t0 ||= t
      const p = Math.min((t - t0) / 1800, 1)
      setN(Math.round(100 * (1 - Math.pow(1 - p, 2))))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setTimeout(() => { setDone(true); document.body.style.overflow = '' }, 250)
        setTimeout(() => setGone(true), 1400)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = '' }
  }, [])
  if (gone) return null
  const word = 'Plant to Planet'
  return (
    <div className={`fixed inset-0 z-[200] grid place-items-center bg-forest-900 text-cream transition-[clip-path] duration-1000 ease-soft ${done ? '[clip-path:inset(0_0_100%_0)]' : '[clip-path:inset(0_0_0_0)]'}`}>
      <div className="flex flex-col items-center">
        <DrawLeaf className="size-20 text-lime md:size-24" />
        <div className="mt-6 overflow-hidden font-serif text-4xl md:text-6xl">
          {word.split('').map((ch, i) => (
            <span key={i} className="inline-block animate-rise" style={{ animationDelay: `${300 + i * 45}ms` }}>{ch === ' ' ? '\u00a0' : ch}</span>
          ))}
        </div>
        <div className="mt-8 h-px w-56 overflow-hidden bg-sage/20">
          <div className="h-full bg-lime" style={{ width: `${n}%` }} />
        </div>
        <span className="mt-4 font-ui text-xs font-extrabold tracking-[.3em] text-sage">ONE HEALTH CENTRE · {String(n).padStart(3, '0')}</span>
      </div>
    </div>
  )
}

/** On route change: a green curtain with a leaf sweeps up across the screen. */
export function RouteCurtain() {
  const { pathname } = useLocation()
  const first = useRef(true)
  const [k, setK] = useState(0)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    setK(v => v + 1)
  }, [pathname])
  if (!k) return null
  return (
    <div key={k} aria-hidden="true" className="curtain pointer-events-none fixed inset-0 z-[150] grid place-items-center bg-forest-900 text-lime">
      <DrawLeaf className="size-16" />
    </div>
  )
}
