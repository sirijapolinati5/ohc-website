import { useMemo } from 'react'
import { useCountUp, useInView } from '../hooks'
import { Button, Eyebrow, img } from './ui'
import { Icon } from './Icon'
import { GrassLayer, LightSweep, Pollen } from './Living'
import { HeroArt } from './Shared'
import HeroInitiative from './HeroInitiative'

function Stat({ to, suffix = '', label, start }: { to: number; suffix?: string; label: string; start: boolean }) {
  const v = useCountUp(to, start)
  return <div><b className="block font-serif text-[40px] font-normal text-cream">{v}{suffix}</b>{label}</div>
}

function Leaves() {
  const leaves = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    ch: 'leaf', color: ['text-lime', 'text-sage', 'text-lime/60'][i % 3],
    left: Math.random() * 100,
    dx: Math.random() * 200 - 100,
    dur: 9 + Math.random() * 10,
    delay: -Math.random() * 15,
    size: 14 + Math.random() * 16,
  })), [])
  return <>{leaves.map((l, i) => (
    <span key={i} className={`pointer-events-none absolute -top-10 z-3 animate-fall opacity-75 ${l.color}`}
      style={{ left: `${l.left}%`, fontSize: l.size, animationDuration: `${l.dur}s`, animationDelay: `${l.delay}s`, ['--dx' as string]: `${l.dx}px` }}><Icon name={l.ch} /></span>
  ))}</>
}

const lines = ['Rooted in science.', 'Growing a']

export default function Hero() {
  const [ref, inView] = useInView<HTMLElement>(0.1)
  return (
    <>
      <header ref={ref} className="relative grid min-h-[92vh] items-center gap-[4vw] overflow-hidden bg-forest-900 px-5 md:px-[5vw] hero-pad pb-[12vh] text-cream lg:grid-cols-[1.1fr_1fr]">
        <div className="living absolute inset-0 animate-kenburns bg-cover bg-center opacity-28" style={{ backgroundImage: `url(${img('1500382017468-9049fed747ef', 1800)})` }} />
        <div className="pointer-events-none absolute inset-0 bg-linear-[100deg] from-forest-900 from-25% to-transparent to-90%" />
        <Leaves />

        <div className="relative z-2">
          <Eyebrow light>ONE HEALTH CENTRE · PLANT TO PLANET</Eyebrow>
          <h1 className="my-6 font-serif text-[clamp(32px,4.6vw,68px)] leading-[1.02]">
            {lines.map((t, i) => (
              <span key={t} className="block overflow-hidden"><span className="inline-block animate-rise" style={{ animationDelay: `${i * 150}ms` }}>{t}</span></span>
            ))}
            <span className="block overflow-hidden"><em className="inline-block animate-rise text-lime [animation-delay:300ms]">better tomorrow.</em></span>
          </h1>
          <p className="max-w-130 animate-fade-up text-lg leading-relaxed text-sage [animation-delay:600ms]">
            One centre. Complete agricultural solutions. Bringing farmers, trusted brands and modern technology together — from healthier soil to better opportunities.
          </p>
          <div className="mt-9 flex animate-fade-up flex-wrap gap-3.5 [animation-delay:800ms]">
            <Button href="/farmers" variant="lime">Explore Farmer Solutions</Button>
            <Button href="/partners" variant="ghost" arrow={false}>Partner With OHC</Button>
          </div>
          <div className="mt-12 flex animate-fade-up gap-7 font-ui text-[13px] font-semibold text-sage [animation-delay:1s]">
            <Stat to={4} label="Connected pillars" start={inView} />
            <Stat to={360} suffix="°" label="Crop-cycle support" start={inView} />
            <Stat to={1} label="Complete destination" start={inView} />
          </div>
        </div>

        {/* Desktop: art and badge stacked in normal flow, so the badge can never overlap
            the art's chips whatever the browser, zoom level or window height. */}
        <div className="relative z-2 hidden flex-col items-end gap-6 lg:flex">
          <div className="relative h-[540px] w-full shrink-0">
            <HeroArt className="home-art" core="wheat" label="One Health Centre"
              chips={[['flask', 'Soil science'], ['sprout', 'Sustainable inputs'], ['drone', 'Farm technology'], ['basket', 'Market access']]} />
          </div>
          <HeroInitiative />
        </div>

        <div className="relative z-3 mb-16 justify-self-start lg:hidden">
          <HeroInitiative />
        </div>
        <LightSweep className="z-1" />
        <Pollen className="z-1" />
        <GrassLayer className="z-1" />
      </header>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="relative z-5 -mt-22 block h-22.5 w-full">
        <path className="wave-path fill-cream" d="M0,50 C360,0 1080,90 1440,30 L1440,90 L0,90 Z" />
      </svg>
    </>
  )
}
