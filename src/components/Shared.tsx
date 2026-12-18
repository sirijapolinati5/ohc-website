import type React from 'react'
import { useEffect, useState, type ReactNode } from 'react'
import { Button, Eyebrow, Marquee, Reveal, img } from './ui'
import { Icon } from './Icon'
import { GrassLayer, LightSweep, Pollen } from './Living'

export function Wave() {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="relative z-5 -mt-22 block h-22.5 w-full">
      <path className="wave-path fill-cream" d="M0,50 C360,0 1080,90 1440,30 L1440,90 L0,90 Z" />
    </svg>
  )
}

/** Dark page hero with zooming photo, rising headline and an animated decoration slot. */
export function PageHero({ eyebrow, line1, line2, text, bgId, actions, deco }:
  { eyebrow: string; line1: string; line2: string; text: string; bgId: string; actions: ReactNode; deco?: ReactNode }) {
  return (
    <>
      <header className="hero-h relative overflow-hidden bg-forest-900 px-5 md:px-[5vw] pt-14 pb-28 md:pt-[6vh] md:pb-[12vh] text-cream">
        <div className="living absolute inset-0 animate-kenburns bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img(bgId, 1800)})` }} />
        <div className="absolute inset-0 bg-linear-to-r from-forest-900 from-30% to-forest-900/40" />
        {deco}
        <div className={`relative z-2 max-w-200 ${deco ? "lg:max-w-[52%]" : ""}`}>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="my-6 font-serif text-[clamp(32px,4.6vw,68px)] leading-[1.02]">
            <span className="block overflow-hidden"><span className="inline-block animate-rise">{line1}</span></span>
            <span className="block overflow-hidden"><em className="inline-block animate-rise text-lime [animation-delay:150ms]">{line2}</em></span>
          </h1>
          <p className="max-w-150 animate-fade-up text-lg leading-relaxed text-sage [animation-delay:500ms]">{text}</p>
          <div className="mt-9 flex animate-fade-up flex-wrap gap-3.5 [animation-delay:700ms]">{actions}</div>
        </div>
        <LightSweep className="z-1" />
        <Pollen className="z-1" />
        <GrassLayer className="z-1" />
      </header>
      <Wave />
    </>
  )
}

/** Animated hero artwork: turning rings, a vine that draws itself, rising seeds and a pulsing core. Icons stay still. */
export function HeroArt({ core, label, chips, className = '' }: { core: string; label: string; chips: [string, string][]; className?: string }) {
  return (
    <div className={`ha pointer-events-none absolute top-1/2 right-[3vw] z-1 xl:right-[5vw] hidden size-[420px] -translate-y-1/2 lg:block xl:size-[540px] ${className}`} aria-hidden="true">
      <span className="ha-glow" />
      <svg viewBox="0 0 440 440" className="ha-svg">
        <circle cx="220" cy="220" r="205" className="ha-r1" />
        <circle cx="220" cy="220" r="160" className="ha-r2" />
        <circle cx="220" cy="220" r="160" className="ha-run" pathLength={100} />
        <circle cx="220" cy="220" r="112" className="ha-r3" />
        <path className="ha-vine" pathLength={1} d="M220 395 C 160 330, 280 290, 220 230 S 160 130, 220 70" />
        <path className="ha-leafp" pathLength={1} d="M220 300 C 250 280, 285 285, 300 300 C 280 320, 245 320, 220 300 Z" />
        <path className="ha-leafp ha-l2" pathLength={1} d="M214 175 C 185 150, 150 155, 135 170 C 155 192, 190 192, 214 175 Z" />
      </svg>
      {Array.from({ length: 8 }, (_, k) => <i key={k} className="ha-seed" style={{ '--k': k } as React.CSSProperties} />)}
      <div className="ha-core"><Icon name={core} /><span>{label}</span></div>
      {chips.map(([e, t], k) => (
        <span key={t} className={`ha-chip ha-c${k}`} style={{ '--k': k } as React.CSSProperties}><b><Icon name={e} /></b>{t}</span>
      ))}
    </div>
  )
}

const artBox = 'pointer-events-none absolute top-1/2 right-[3vw] z-1 hidden size-[420px] -translate-y-1/2 lg:block xl:right-[5vw] xl:size-[540px]'

/** Beyond Organic: a plant grows while a traceability chain runs from soil to market beside it. */
export function TraceArt() {
  const steps: [string, string][] = [['sprout', 'Soil & seed'], ['flask', 'Tested inputs'], ['wheat', 'Harvest'], ['basket', 'Premium market']]
  return (
    <div className={`tr ${artBox}`} aria-hidden="true">
      <svg viewBox="0 0 440 440" className="tr-plant">
        <ellipse cx="150" cy="400" rx="110" ry="16" className="tr-soil" />
        <path pathLength={1} className="tr-stem" d="M150 400 C 150 330, 140 260, 150 120" />
        <path pathLength={1} className="tr-leaf" style={{ '--k': 0 } as React.CSSProperties} d="M150 330 C 110 300, 70 310, 55 330 C 85 355, 125 350, 150 330 Z" />
        <path pathLength={1} className="tr-leaf" style={{ '--k': 1 } as React.CSSProperties} d="M148 260 C 190 230, 235 238, 250 258 C 220 285, 175 282, 148 260 Z" />
        <path pathLength={1} className="tr-leaf" style={{ '--k': 2 } as React.CSSProperties} d="M146 190 C 110 160, 70 168, 58 188 C 88 212, 125 210, 146 190 Z" />
        <circle cx="150" cy="112" r="16" className="tr-bud" />
        <path className="tr-line" d="M330 70 V 370" />
        <path className="tr-run" d="M330 70 V 370" />
      </svg>
      {steps.map(([e, t], k) => (
        <span key={t} className="tr-step" style={{ top: `${16 + k * 22.5}%`, '--k': k } as React.CSSProperties}>
          <b><Icon name={e} /></b><em>{t}</em>
        </span>
      ))}
      <span className="tr-stamp">TRACEABLE</span>
    </div>
  )
}

/** Knowledge: a tree of knowledge — branches and roots draw out from a glowing seed, lighting topic nodes at each tip. */
export function BookArt() {
  const tips: [number, number, string, string][] = [
    [80, 120, 'microscope', 'Soil science'], [220, 50, 'drone', 'Technology'], [360, 120, 'advice', 'Crop advisory'],
    [70, 300, 'recycle', 'Regenerative'], [370, 300, 'chart', 'Market insight'],
  ]
  const root = [[220, 330], [150, 400], [290, 400], [220, 420]]
  return (
    <div className={`kt ${artBox}`} aria-hidden="true">
      <span className="ha-glow" />
      <svg viewBox="0 0 440 440" className="kt-svg">
        <circle cx="220" cy="220" r="200" className="kt-ring" />
        {tips.map(([x, y], k) => (
          <path key={k} pathLength={1} className="kt-branch" style={{ '--k': k } as React.CSSProperties}
            d={`M220 220 C 220 ${(220 + y) / 2}, ${x} ${(220 + y) / 2 + (y < 220 ? 40 : -40)}, ${x} ${y}`} />
        ))}
        {tips.map(([x, y], k) => <circle key={`p${k}`} r="5" className="kt-pulse" style={{ '--k': k, offsetPath: `path('M220 220 C 220 ${(220 + y) / 2}, ${x} ${(220 + y) / 2 + (y < 220 ? 40 : -40)}, ${x} ${y}')` } as React.CSSProperties} />)}
        {root.map(([x, y], k) => <path key={`r${k}`} pathLength={1} className="kt-root" style={{ '--k': k } as React.CSSProperties} d={`M220 250 Q ${(220 + x) / 2 + 10} ${y - 30} ${x} ${y}`} />)}
      </svg>
      <span className="kt-seed"><Icon name="sprout" /></span>
      {tips.map(([x, y, e, t], k) => (
        <span key={t} className="kt-tip" style={{ left: `${x / 4.4}%`, top: `${y / 4.4}%`, '--k': k } as React.CSSProperties}>
          <b><Icon name={e} /></b><em>{t}</em>
        </span>
      ))}
    </div>
  )
}

/** About: a turning globe with connection arcs drawing between centres. */
export function GlobeArt() {
  const pins = [[150, 170], [290, 150], [320, 270], [170, 300], [230, 220]]
  return (
    <div className={`gl ${artBox}`} aria-hidden="true">
      <span className="ha-glow" />
      <svg viewBox="0 0 440 440" className="gl-svg">
        <circle cx="220" cy="220" r="160" className="gl-ball" />
        {[0, 1, 2, 3].map(k => <ellipse key={k} cx="220" cy="220" rx="160" ry="160" className="gl-mer" style={{ '--k': k } as React.CSSProperties} />)}
        {[-100, -50, 0, 50, 100].map(y => <ellipse key={y} cx="220" cy={220 + y} rx={Math.sqrt(160 * 160 - y * y)} ry={14} className="gl-par" />)}
        {pins.slice(0, 4).map(([x, y], k) => (
          <path key={k} pathLength={1} className="gl-arc" style={{ '--k': k } as React.CSSProperties} d={`M230 220 Q ${(230 + x) / 2} ${Math.min(220, y) - 70} ${x} ${y}`} />
        ))}
        <circle cx="220" cy="220" r="200" className="gl-orbit" />
      </svg>
      {pins.map(([x, y], k) => <i key={k} className={`gl-pin ${k === 4 ? 'gl-home' : ''}`} style={{ left: `${x / 4.4}%`, top: `${y / 4.4}%`, '--k': k } as React.CSSProperties} />)}
      <span className="gl-tag">PLANT <i /> PLANET</span>
    </div>
  )
}

export type Slide = { e: string; t: string; p: string; id: string; points?: string[] }

/** Auto-advancing guided journey: photo + animated text card with a countdown ring (same design on every page). */
export function Slideshow({ eyebrow, slides, label = 'STEP', cta = 'Enquire Now', note, href = '/connect' }:
  { eyebrow: string; slides: Slide[]; label?: string; cta?: string; note?: string; href?: string }) {
  const [i, setI] = useState(0)
  const n = slides.length
  useEffect(() => {
    const t = setTimeout(() => setI(v => (v + 1) % n), 5000)
    return () => clearTimeout(t)
  }, [i, n])
  const s = slides[i]
  const pad = (v: number) => String(v).padStart(2, '0')
  return (
    <section className="bg-forest-800 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16 text-cream">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <div className="mt-4 font-serif text-5xl md:text-[64px] leading-none">
            <span key={i} className="inline-block animate-rise">{pad(i + 1)}</span>
            <span className="text-sage/50"> / {pad(n)}</span>
          </div>
        </div>
        <div className="flex gap-3">
          {([['arrow-left', 'Previous', -1], ['arrow-right', 'Next', 1]] as const).map(([ch, lbl, d]) => (
            <button key={lbl} aria-label={lbl} onClick={() => setI(v => (v + d + n) % n)}
              className="grid size-12 cursor-pointer place-items-center rounded-full border-[1.5px] border-sage/40 text-xl transition duration-300 hover:border-lime hover:bg-lime hover:text-forest-900 md:size-14"><Icon name={ch} /></button>
          ))}
        </div>
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-2">
        <div key={`img-${i}`} className="relative h-72 md:h-115 animate-[clip-in_1s_var(--ease-soft)_both] overflow-hidden rounded-md">
          <img src={img(s.id)} alt="" className="size-full animate-kenburns object-cover" />
        </div>
        <div key={`txt-${i}`} className="gj-card relative flex flex-col justify-center overflow-hidden rounded-md p-7 md:p-12">
          <span className="gj-num" aria-hidden="true">{pad(i + 1)}</span>
          <span className="gj-sweep" aria-hidden="true" />
          <div className="flex items-center gap-4">
            <span className="gj-badge"><svg viewBox="0 0 60 60" className="gj-timer"><circle cx="30" cy="30" r="27" /></svg><Icon name={s.e} /></span>
            <span className="gj-in font-ui text-xs font-extrabold tracking-[.3em] text-lime" style={{ '--k': 1 } as React.CSSProperties}>{label} {pad(i + 1)} <span className="text-sage/50">OF {pad(n)}</span></span>
          </div>
          <h3 className="my-5 font-serif text-[clamp(28px,3vw,42px)] leading-tight">
            {s.t.split(' ').map((w, k) => <span key={k} className="gj-word"><span style={{ '--k': k + 2 } as React.CSSProperties}>{w}</span></span>)}
          </h3>
          <p className="gj-in max-w-110 text-lg leading-relaxed text-sage" style={{ '--k': 5 } as React.CSSProperties}>{s.p}</p>
          {s.points && (
            <ul className="mt-6 grid gap-3">
              {s.points.map((pt, k) => (
                <li key={pt} className="gj-in flex items-center gap-3" style={{ '--k': 6 + k } as React.CSSProperties}>
                  <span className="grid size-6 flex-none place-items-center rounded-full bg-lime text-xs font-bold text-forest-900"><Icon name="check" /></span>{pt}
                </li>
              ))}
            </ul>
          )}
          <div className="gj-in mt-8" style={{ '--k': 6 + (s.points?.length ?? 0) } as React.CSSProperties}><Button href={href} variant="lime">{cta}</Button></div>
        </div>
      </div>

      <div className="mt-10 grid gap-2" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
        {slides.map((j, k) => (
          <button key={j.t} aria-label={j.t} onClick={() => setI(k)} className="h-1.5 cursor-pointer overflow-hidden rounded-full bg-sage/20">
            <span className={`block h-full bg-lime ${k < i ? 'w-full' : 'w-0'}`}
              style={k === i ? { animation: 'fill-bar 5s linear forwards' } : undefined} />
          </button>
        ))}
      </div>
      {note && <p className="mt-8 text-sm text-sage/80">{note}</p>}
    </section>
  )
}

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-lime px-5 md:px-[5vw] pt-40 pb-24 text-center text-forest-900">
      <Marquee className="pointer-events-none absolute top-6 left-0 w-full font-serif text-[120px] leading-none opacity-10"
        itemClass="mr-16" items={['Paddy', 'Cotton', 'Groundnut', 'Maize', 'Chilli', 'Banana']} />
      <Reveal className="relative">
        <Eyebrow center>LET’S GROW TOGETHER</Eyebrow>
        <h2 className="my-5 font-serif text-[clamp(30px,4.2vw,58px)] leading-[1.05]">A better tomorrow<br /><em>starts with a conversation.</em></h2>
        <p className="mx-auto mb-9 max-w-140 text-lg leading-relaxed">For your farm. For your brand. For our planet. Find your next opportunity with OHC.</p>
        <Button href="/connect">Connect With OHC</Button>
      </Reveal>
    </section>
  )
}
