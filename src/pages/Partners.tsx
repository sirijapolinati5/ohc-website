import type React from 'react'
import { useState } from 'react'
import { useInView } from '../hooks'
import { Button, Reveal, SectionHead, img } from '../components/ui'
import { ClosingCTA, PageHero, Slideshow, type Slide } from '../components/Shared'
import { Icon } from '../components/Icon'

const benefits = [
  { e: 'handshake', t: 'Direct access to farmers', p: 'Connect with farmers visiting OHC for agricultural products, services and crop advisory.' },
  { e: 'store', t: 'Product visibility & retail presence', p: 'Product displays, shelf-space allocation and preferred retail positioning based on partnership commitments and performance.' },
  { e: 'megaphone', t: 'Brand awareness & promotion', p: 'Participate in farmer meetings, product demonstrations, training programmes and promotional activities.' },
  { e: 'satellite', t: 'Technology integration', p: 'Connect farm mechanization, agricultural technology and digital solutions with OHC’s farmer network.' },
  { e: 'chart', t: 'Market development opportunities', p: 'Build product awareness, identify farmer demand and develop retail opportunities through the OHC network.' },
  { e: 'award', t: 'Certification services', p: 'Access quality and certification support through Biofactor Biologicals for Organic & Natural Farming, Lab & Residue, and Processing Safety & Quality Systems.' },
]

const categories = [
  { e: 'wheat', t: 'Seeds', p: 'Field crop, vegetable and hybrid seeds' },
  { e: 'sack', t: 'Fertilizers', p: 'Complex, specialty and water-soluble fertilizers' },
  { e: 'microbe', t: 'Biologicals', p: 'Biofertilizers, biopesticides and microbial solutions' },
  { e: 'shield', t: 'Crop protection', p: 'Insecticides, fungicides and herbicides' },
  { e: 'leaf', t: 'Organic inputs', p: 'Compost, soil conditioners and amendments' },
  { e: 'tractor', t: 'Farm equipment', p: 'Machinery, tools and implements' },
  { e: 'drop', t: 'Irrigation', p: 'Drip, sprinkler and water management' },
  { e: 'drone', t: 'Agri-tech', p: 'Drones, IoT, sensors and digital platforms' },
  { e: 'fish', t: 'Allied agriculture', p: 'Aqua, poultry, livestock inputs and probiotics' },
  { e: 'certificate', t: 'Certification services', p: 'Organic & Natural Farming, Lab & Residue, Processing Safety & Quality Systems' },
]

const path: Slide[] = [
  { e: 'mail', t: 'Partner enquiry', p: 'Share your company profile, portfolio and business requirements.', id: '1500937386664-56d1dfef3854' },
  { e: 'search', t: 'Evaluation & selection', p: 'Our team reviews product suitability, quality and fit with the needs of OHC’s farmer network.', id: '1416879595882-3373a0480b5b' },
  { e: 'map', t: 'Partnership planning', p: 'Together we agree on placement, engagement activities and commercial terms.', id: '1530836369250-ef72a3f5cda8' },
  { e: 'box', t: 'Product onboarding', p: 'Your products are listed, displayed and introduced to the OHC team and farmers.', id: '1523348837708-15d4a09cfac2' },
  { e: 'sprout', t: 'Farmer engagement & growth', p: 'Demonstrations, meetings and feedback build awareness and long-term demand.', id: '1625246333195-78d9c38ad449' },
]

const values = [
  { who: 'For farmers', e: 'farmer', p: 'Reliable inputs, better choices and integrated services.' },
  { who: 'For vendors', e: 'tag', p: 'Brand visibility, retail access and customer reach.' },
  { who: 'For OHC', e: 'globe', p: 'Retail revenue, service revenue and partnership opportunities.' },
]

/** Hero: OHC hub with two counter-rotating orbits of partner categories, linked by pulsing spokes */
const orbitInner = [['wheat', 'Seeds'], ['sack', 'Nutrients'], ['microbe', 'Biologicals']]
const orbitOuter = [['tractor', 'Equipment'], ['drop', 'Irrigation'], ['drone', 'Agri-tech'], ['shield', 'Protection'], ['fish', 'Allied'], ['certificate', 'Certification']]
function Orbit() {
  const ring = (items: string[][], cls: string) => (
    <div className={`orb-ring ${cls}`}>
      {items.map(([ic, label], k) => (
        <span key={ic} className="orb-arm" style={{ '--a': `${(k / items.length) * 360}deg` } as React.CSSProperties}>
          <i className="orb-spoke"><b /></i>
          <span className="orb-node">
            <span className="orb-chip"><Icon name={ic} /><small>{label}</small></span>
          </span>
        </span>
      ))}
    </div>
  )
  return (
    <div className="orb absolute top-1/2 right-[7vw] hidden size-105 -translate-y-1/2 lg:block" aria-hidden="true">
      <div className="orb-glow" />
      <div className="orb-track orb-track-o" />
      <div className="orb-track orb-track-i" />
      {ring(orbitOuter, 'orb-outer')}
      {ring(orbitInner, 'orb-inner')}
      <div className="orb-core"><span>OHC</span><small>PARTNER HUB</small></div>
    </div>
  )
}

function Benefits() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <SectionHead eyebrow="GROW THROUGH COLLABORATION" title="More than shelf space." accent="A shared opportunity." />
      <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b, i) => (
          <div key={b.t} className={`bn-card group ${inView ? 'is-in' : ''}`}
            style={{ '--i': i } as React.CSSProperties}>
            <span className="bn-glow" aria-hidden="true" />
            <div className="flex items-center justify-between">
              <span className="bn-icon"><Icon name={b.e} /></span>
              <span className="bn-num">0{i + 1}</span>
            </div>
            <h3 className="mt-7 font-serif text-[24px] leading-tight">{b.t}</h3>
            <p className="bn-text mt-3 leading-relaxed">{b.p}</p>
            <span className="bn-go" aria-hidden="true"><Icon name="arrow-up-right" /></span>
          </div>
        ))}
      </div>
      <Reveal className="mt-8 flex items-center gap-4 rounded-md bg-sage-light p-5 text-sm text-forest-800">
        <span className="text-2xl"><Icon name="award" /></span>
        Biofactor Biologicals is ISO 9001 certified, GMP certified, FCO registered and DSIR (Government of India) recognised, as stated in the OHC brief.
      </Reveal>
    </section>
  )
}

function Ecosystem() {
  const [sel, setSel] = useState(0)
  const c = categories[sel]
  return (
    <section className="bg-cream-2 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <SectionHead eyebrow="A DIVERSE AGRICULTURAL ECOSYSTEM" title="Find your place" accent="at OHC." />
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal from="left" className="grid content-start gap-2.5 sm:grid-cols-2">
          {categories.map((x, i) => (
            <button key={x.t} onClick={() => setSel(i)} className={`eco-pick group ${sel === i ? 'is-on' : ''}`}
              style={{ '--i': i } as React.CSSProperties}>
              <span className="eco-pick-icon"><Icon name={x.e} /></span>
              <span className="min-w-0 flex-1 text-left">
                <b className="block text-[15px] leading-tight font-bold">{x.t}</b>
                <small className="eco-pick-sub">{x.p}</small>
              </span>
              <span className="eco-pick-num">{String(i + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </Reveal>
        <Reveal from="right" className="relative overflow-hidden rounded-md bg-forest-900 p-7 md:p-10 text-cream">
          <span key={`bg-${sel}`} className="pointer-events-none absolute -right-6 -bottom-10 animate-fade-up text-[180px] opacity-10"><Icon name={c.e} /></span>
          <div key={sel} className="relative">
            <span className="animate-fade-up font-ui text-xs font-extrabold tracking-[.3em] text-lime">YOUR PARTNERSHIP OPPORTUNITY</span>
            <div className="my-4 flex animate-fade-up items-center gap-4 [animation-delay:80ms]"><span className="grid size-16 flex-none place-items-center rounded-2xl bg-lime text-3xl text-forest-900"><Icon name={c.e} /></span><h3 className="font-serif text-5xl">{c.t}</h3></div>
            <p className="animate-fade-up text-lg leading-relaxed text-sage [animation-delay:160ms]">
              {c.p}. Start a conversation with OHC about suitability, availability and the partnership opportunities for your portfolio.
            </p>
            <div className="mt-8 animate-fade-up [animation-delay:240ms]"><Button href="/connect?type=partner" variant="lime">Discuss This Category</Button></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function PathTimeline() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <SectionHead eyebrow="FROM INTRODUCTION TO IMPACT" title="A clear path" accent="to partnership." />
      <div ref={ref} className={`pt relative ${inView ? 'is-in' : ''}`}>
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="pt-wave hidden lg:block" aria-hidden="true">
          <path pathLength={1} className="pt-wave-base" d="M100 60 C150 0 250 0 300 60 S450 120 500 60 S650 0 700 60 S850 120 900 60" />
          <path className="pt-wave-flow" d="M100 60 C150 0 250 0 300 60 S450 120 500 60 S650 0 700 60 S850 120 900 60" />
        </svg>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {path.map((s, i) => (
            <div key={s.t} className={`pt-col ${i % 2 ? 'pt-down' : ''}`} style={{ '--i': i } as React.CSSProperties}>
              <span className="pt-node"><Icon name={s.e} /><b>0{i + 1}</b></span>
              <div className="pt-card group">
                <span className="pt-big" aria-hidden="true">0{i + 1}</span>
                <span className="pt-k">STAGE 0{i + 1}</span>
                <h4 className="mt-2 font-serif text-[21px] leading-tight">{s.t}</h4>
                <p className="mt-2 text-[14.5px] leading-relaxed opacity-75">{s.p}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ValueTriangle() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const pos = ['vt-top', 'vt-left', 'vt-right']
  return (
    <section className="relative overflow-hidden bg-forest-900 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16 text-cream">
      <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url(${img('1500382017468-9049fed747ef', 1800)})` }} />
      <div className="relative">
        <Reveal className="mb-10 text-center">
          <h2 className="font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">A partnership that creates<br /><em className="text-lime">value for everyone.</em></h2>
        </Reveal>
        <div ref={ref} className={`vt ${inView ? 'is-in' : ''}`}>
          {/* triangle of flowing value between the three partners */}
          <svg className="vt-lines" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
            <path d="M500 90 L170 470 L830 470 Z" className="vt-base" />
            <path d="M500 90 L170 470 L830 470 Z" className="vt-flow" />
          </svg>
          <div className="vt-center"><Icon name="handshake" /><b>Shared value</b></div>
          {values.map((v, i) => (
            <div key={v.who} className={`vt-node ${pos[i]}`} style={{ '--i': i } as React.CSSProperties}>
              <span className="vt-icon"><Icon name={v.e} /></span>
              <div>
                <h3 className="font-serif text-2xl text-lime">{v.who}</h3>
                <p className="mt-1.5 leading-relaxed text-sage">{v.p}</p>
              </div>
            </div>
          ))}
        </div>
        <Reveal className="mx-auto mt-12 max-w-180 text-center">
          <p className="text-sm leading-relaxed text-sage/80">
            Product sales, shelf-space rental, value-added services, retail positioning and promotion are subject to agreed commercial terms. OHC does not guarantee product sales, market access or buy-back.
          </p>
          <div className="mt-8"><Button href="/connect?type=partner" variant="lime">Discuss Partnership Opportunities</Button></div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Partners() {
  return (
    <>
      <PageHero
        eyebrow="FOR VENDORS & TECHNOLOGY PARTNERS"
        line1="Your products. Our platform."
        line2="Stronger farmer connections."
        text="OHC connects agricultural brands with farmers through product availability, farmer engagement, technology adoption and on-ground awareness. We invite manufacturers, distributors, agri-input companies and technology providers to grow with us."
        bgId="1523348837708-15d4a09cfac2"
        actions={<Button href="/connect?type=partner" variant="lime">Register Your Brand</Button>}
        deco={<Orbit />}
      />
      <Benefits />
      <Ecosystem />
      <PathTimeline />
      <Slideshow eyebrow="YOUR GUIDED JOURNEY" slides={path} cta="Start Your Enquiry" href="/connect?type=partner" />
      <ValueTriangle />
      <ClosingCTA />
    </>
  )
}
