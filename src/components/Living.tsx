import { useEffect, useMemo, useRef } from 'react'

/**
 * "Living" image effects — make still photos feel like footage.
 * - WindFilter: an SVG turbulence/displacement filter whose noise drifts over time,
 *   so anything with the `.living` class (grass, crops, leaves) sways like it's in a breeze.
 * - GrassLayer: hand-drawn grass blades in the site's greens, each swaying on its own rhythm.
 * - Pollen: a light canvas of drifting seeds/pollen.
 * - LightSweep: a slow sun-glint passing across the frame.
 */
export function WindFilter() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <filter id="ohc-wind" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.035" numOctaves="2" seed="3" result="noise">
            <animate attributeName="baseFrequency" dur="9s" repeatCount="indefinite"
              values="0.008 0.035;0.011 0.045;0.008 0.035" />
            <animate attributeName="seed" dur="9s" repeatCount="indefinite" values="3;5;3" calcMode="discrete" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G">
            <animate attributeName="scale" dur="4.5s" repeatCount="indefinite" values="6;12;6" />
          </feDisplacementMap>
        </filter>
      </defs>
    </svg>
  )
}

const bladeTones = ['fill-forest-900', 'fill-forest-800', 'fill-forest-700', 'fill-moss']

/** A field of swaying grass blades along the bottom edge. */
export function GrassLayer({ className = '', density = 45, tall = 1 }: { className?: string; density?: number; tall?: number }) {
  const blades = useMemo(() => Array.from({ length: density }, (_, i) => {
    const x = (i / density) * 1440 + Math.random() * 16
    const h = (40 + Math.random() * 90) * tall
    const w = 5 + Math.random() * 7
    const lean = (Math.random() - 0.5) * 40
    return {
      d: `M${x - w / 2},200 Q${x + lean * 0.3},${200 - h * 0.6} ${x + lean},${200 - h} Q${x + lean * 0.4 + 2},${200 - h * 0.55} ${x + w / 2},200 Z`,
      tone: bladeTones[Math.floor(Math.random() * (i % 5 === 0 ? 4 : 3))],
      dur: 2.6 + Math.random() * 2.4,
      delay: -Math.random() * 4,
      ox: x,
    }
  }), [density, tall])
  return (
    <svg viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full md:h-40 ${className}`}>
      {blades.map((b, i) => (
        <path key={i} d={b.d} className={`grass-blade ${b.tone}`}
          style={{ transformOrigin: `${b.ox}px 200px`, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }} />
      ))}
    </svg>
  )
}

/** Drifting pollen / seed particles on a canvas. */
export function Pollen({ count = 46, className = '' }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = c.getContext('2d')!
    let w = 0, h = 0, raf = 0
    const dpr = Math.min(devicePixelRatio, 2)
    const resize = () => { w = c.offsetWidth; h = c.offsetHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    resize()
    const ps = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 2.2,
      vy: 0.15 + Math.random() * 0.45, ph: Math.random() * Math.PI * 2, a: 0.25 + Math.random() * 0.55,
      lime: Math.random() > 0.35,
    }))
    let t = 0
    const tick = () => {
      t += 0.012
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.y -= p.vy
        p.x += Math.sin(t * 2 + p.ph) * 0.35
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w }
        const tw = 0.6 + Math.sin(t * 3 + p.ph) * 0.4
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.lime ? `rgba(206,230,120,${p.a * tw})` : `rgba(248,245,232,${p.a * tw * 0.7})`
        ctx.shadowBlur = 8
        ctx.shadowColor = 'rgba(206,230,120,.6)'
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [count])
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} />
}

/** A soft beam of sunlight drifting across the frame. */
export function LightSweep({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`light-sweep pointer-events-none absolute inset-0 ${className}`} />
}
