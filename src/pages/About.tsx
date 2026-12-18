import type React from 'react'
import { useInView, useParallax } from '../hooks'
import { Button, Eyebrow, Reveal, img } from '../components/ui'
import { ClosingCTA, GlobeArt, PageHero, Slideshow, type Slide } from '../components/Shared'
import { Icon } from '../components/Icon'

const missionIcons = ['flask', 'advice', 'phone', 'store', 'recycle', 'handshake']
const mission = [
  'Deliver science-backed, eco-friendly agricultural inputs.',
  'Provide comprehensive farmer services and customized crop advisory.',
  'Support digital farm management and technology adoption.',
  'Build farm-to-market integration through market linkages.',
  'Promote regenerative and climate-smart farming.',
  'Create long-term value for farmers, vendors and agricultural communities.',
]

const beliefs: Slide[] = [
  { e: 'microscope', t: 'Science', p: 'Evidence-based agricultural solutions.', id: '1416879595882-3373a0480b5b' },
  { e: 'recycle', t: 'Sustainability', p: 'Practices that protect soil, water and the communities that depend on them.', id: '1592982537447-7440770cbfc9' },
  { e: 'drone', t: 'Technology', p: 'Modern tools that make precision farming practical and accessible.', id: '1625246333195-78d9c38ad449' },
  { e: 'handshake', t: 'Partnership', p: 'Farmers, brands and technology providers growing together.', id: '1523348837708-15d4a09cfac2' },
  { e: 'tree', t: 'Farming ecosystem', p: 'Every part of the crop cycle connected in one place.', id: '1464226184884-fa280b87c399' },
  { e: 'wheat', t: 'Valuable produce', p: 'Nutrient-dense, quality produce with access to better markets.', id: '1574943320219-553eb213f72d' },
]

/** Ecosystem wheel: three arcs (farmers, vendors, technology) that draw in and turn around a shared-growth core */
function EcosystemVenn() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const parts = [
    { l: 'Farmers', e: 'farmer', a: -90 },
    { l: 'Vendors', e: 'tag', a: 30 },
    { l: 'Technology partners', e: 'satellite', a: 150 },
  ]
  const R = 150, C = 2 * Math.PI * R, seg = C / 3
  return (
    <div ref={ref} className={`ew relative mx-auto aspect-square w-full max-w-125 ${inView ? 'is-in' : ''}`}>
      {/* radar sweep + glow behind everything */}
      <span className="ew-sweep" aria-hidden="true" />
      <svg viewBox="0 0 400 400" className="ew-svg" aria-hidden="true">
        <circle cx="200" cy="200" r="190" className="ew-outer" />
        <circle cx="200" cy="200" r="190" className="ew-orbit-dot" pathLength={100} />
      </svg>
      {/* the whole wheel slowly turns; labels counter-turn to stay upright */}
      <div className="ew-spin">
        <svg viewBox="0 0 400 400" className="ew-svg" aria-hidden="true">
          {parts.map((p, k) => (
            <circle key={p.l} cx="200" cy="200" r={R} className={`ew-arc ew-arc-${k}`}
              style={{ strokeDasharray: `${seg - 14} ${C}`, transform: `rotate(${p.a - 60 + 7 / R * 57.3}deg)`, '--k': k, '--s': seg } as React.CSSProperties} />
          ))}
          <circle cx="200" cy="200" r={R} className="ew-comet" pathLength={100} />
          {parts.map((p, k) => {
            const rad = (p.a * Math.PI) / 180
            return <line key={p.l} x1={200 + Math.cos(rad) * 132} y1={200 + Math.sin(rad) * 132} x2={200 + Math.cos(rad) * 92} y2={200 + Math.sin(rad) * 92} className="ew-beam" style={{ '--k': k } as React.CSSProperties} />
          })}
        </svg>
        {parts.map((p, k) => {
          const rad = (p.a * Math.PI) / 180
          return (
            <div key={p.l} className="ew-node" style={{ left: `${50 + Math.cos(rad) * 37.5}%`, top: `${50 + Math.sin(rad) * 37.5}%`, '--k': k, '--a': `${p.a}deg` } as React.CSSProperties}>
              <span className="ew-node-in"><span className="ew-node-ic"><Icon name={p.e} /></span><b>{p.l}</b></span>
            </div>
          )
        })}
      </div>
      <svg viewBox="0 0 400 400" className="ew-svg" aria-hidden="true">
        <circle cx="200" cy="200" r="112" className="ew-inner" />
        <circle cx="200" cy="200" r="112" className="ew-spark" />
        <circle cx="200" cy="200" r="88" className="ew-ripple" />
        <circle cx="200" cy="200" r="88" className="ew-ripple ew-ripple-2" />
      </svg>
      {Array.from({ length: 9 }, (_, k) => <i key={k} className="ew-mote" style={{ '--k': k } as React.CSSProperties} />)}
      <div className="ew-core"><Icon name="sprout" /><span>Sustainable agriculture &amp; shared growth</span></div>
    </div>
  )
}

function Story() {
  return (
    <section className="grid items-center gap-[6vw] px-5 md:px-[5vw] py-12 md:py-12 lg:py-16 lg:grid-cols-2">
      <Reveal>
        <Eyebrow>MORE THAN CONVENTIONAL RETAIL</Eyebrow>
        <h2 className="my-4.5 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">One centre.<br /><em className="text-forest-700">A healthier ecosystem.</em></h2>
        <p className="text-lg leading-relaxed text-moss">Our approach goes beyond an agricultural store. We support farmers throughout the crop cycle while creating meaningful partnerships with agricultural brands and technology providers.</p>
        <p className="mt-5 border-l-4 border-lime pl-5 text-lg leading-relaxed text-forest-800">Farmers, vendors and technology partners have distinct roles — and a shared outcome: sustainable agriculture and shared growth.</p>
      </Reveal>
      <EcosystemVenn />
    </section>
  )
}

function Vision() {
  const par = useParallax<HTMLDivElement>(0.15)
  const nodes = [[50, 50], [20, 28], [78, 22], [86, 66], [28, 78], [58, 86], [12, 55]]
  return (
    <section className="relative overflow-hidden px-5 md:px-[5vw] py-12 md:py-14 lg:py-16 text-cream">
      <div ref={par} className="absolute -inset-[15%] bg-cover bg-center will-change-transform" style={{ backgroundImage: `url(${img('1500382017468-9049fed747ef', 1800)})` }} />
      <div className="absolute inset-0 bg-linear-to-r from-forest-900 via-forest-900/90 to-forest-900/70" />
      <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <Eyebrow light>OUR VISION</Eyebrow>
          <h2 className="my-5 font-serif text-[clamp(28px,3.6vw,50px)] leading-[1.05]">Innovation-driven centres.<br /><em className="text-lime">Nationwide possibilities.</em></h2>
          <p className="text-lg leading-relaxed text-sage">To establish a nationwide network of innovation-driven agricultural centres that enable farmers to adopt high-yield, nutrient-dense and regenerative farming practices through scientific advancements, bio-encapsulation technology and digital tools.</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {['High-yield', 'Nutrient-dense', 'Regenerative', 'Bio-encapsulation', 'Digital tools'].map((t, k) => (
              <span key={t} className="vs-pill" style={{ '--k': k } as React.CSSProperties}>{t}</span>
            ))}
          </div>
        </Reveal>
        <Reveal from="right" className="vs-map hidden aspect-[4/3] border-0! bg-transparent! lg:block">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {nodes.slice(1).map(([x, y], k) => <line key={k} x1="50" y1="50" x2={x} y2={y} className="vs-link" style={{ '--k': k } as React.CSSProperties} />)}
          </svg>
          {nodes.map(([x, y], k) => (
            <span key={k} className={`vs-node ${k === 0 ? 'vs-hub' : ''}`} style={{ left: `${x}%`, top: `${y}%`, '--k': k } as React.CSSProperties}>
              {k === 0 ? <><Icon name="sprout" /><small>OHC</small></> : null}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Mission() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <div className="grid gap-[6vw] lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>OUR MISSION</Eyebrow>
          <h2 className="my-4.5 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">Progress <em className="text-forest-700">with purpose.</em></h2>
          <p className="text-lg leading-relaxed text-moss">OHC – Plant to Planet One Health Centre is an initiative of Biofac Inputs Private Limited.</p>
          <div className="mt-8"><Button href="/connect">Visit Your Nearest OHC</Button></div>
        </Reveal>
        <div ref={ref} className="grid gap-4 sm:grid-cols-2">
          {mission.map((m, i) => (
            <div key={m} className={`ms-card group ${inView ? 'is-in' : ''}`} style={{ '--i': i } as React.CSSProperties}>
              <div className="flex items-center justify-between">
                <span className="ms-icon"><Icon name={missionIcons[i]} /></span>
                <span className="ms-num">0{i + 1}</span>
              </div>
              <p className="mt-5 text-[17px] leading-snug font-semibold">{m}</p>
              <span className="ms-bar" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero
        deco={<GlobeArt />}
        eyebrow="OUR STORY · OUR PURPOSE"
        line1="Connecting agriculture"
        line2="with innovation."
        text="OHC – Plant to Planet One Health Centre, an initiative of Biofac Inputs Private Limited, brings sustainable inputs, scientific knowledge, modern technology and market opportunities together."
        bgId="1625246333195-78d9c38ad449"
        actions={<><Button href="/services" variant="lime">Discover Our Solutions</Button><Button href="/connect" variant="ghost" arrow={false}>Visit OHC Proddatur</Button></>}
      />
      <Story />
      <Vision />
      <Mission />
      <section className="bg-cream-2 px-5 md:px-[5vw] pt-12 md:pt-14 lg:pt-16">
        <Reveal className="max-w-180">
          <Eyebrow>WHAT WE BELIEVE</Eyebrow>
          <h2 className="my-4.5 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">Our roots <em className="text-forest-700">run deep.</em></h2>
        </Reveal>
        <div className="grid gap-4 pb-16 sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b, i) => (
            <Reveal key={b.t} delay={i * 90} className="bl-card group">
              <img src={img(b.id, 700)} alt="" loading="lazy" />
              <span className="bl-shade" />
              <span className="bl-num">0{i + 1}</span>
              <div className="bl-body">
                <span className="bl-icon"><Icon name={b.e} /></span>
                <h3 className="mt-3 font-serif text-2xl">{b.t}</h3>
                <p className="bl-text">{b.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Slideshow eyebrow="YOUR GUIDED JOURNEY" slides={beliefs} label="BELIEF" cta="Connect With OHC" />
      <ClosingCTA />
    </>
  )
}
