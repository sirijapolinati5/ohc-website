import type React from 'react'
import { useInView, useParallax } from '../hooks'
import { Button, Eyebrow, Reveal, SectionHead, img } from '../components/ui'
import { ClosingCTA, TraceArt, PageHero, Slideshow, type Slide } from '../components/Shared'
import { Icon } from '../components/Icon'

const features = [
  { e: 'dna', t: 'Scientifically designed crop schedules' },
  { e: 'recycle', t: 'Sustainable and regenerative farming support' },
  { e: 'handshake', t: 'Buy-back agreements for eligible participating farmers' },
  { e: 'store', t: 'Premium market and aggregator connections' },
  { e: 'bowl', t: 'Quality and nutrient-dense produce' },
  { e: 'search', t: 'Visibility of the entire production journey' },
]

const roles = [
  { e: 'sprout', t: 'OHC – Plant to Planet', p: 'Soil testing, crop scheduling, inputs, advisory and technology.' },
  { e: 'farmer', t: 'Farmer adoption & crop production', p: 'Sustainable practices and quality-focused cultivation.' },
  { e: 'basket', t: 'Beyond Organic & other aggregators', p: 'Eligible buy-back arrangements and market connections.' },
]

const trace: Slide[] = [
  { e: 'flask', t: 'Soil and crop plan', p: 'Begin with soil information, a suitable crop schedule and clear production requirements for participating farmers.', id: '1416879595882-3373a0480b5b' },
  { e: 'notebook', t: 'Inputs and field records', p: 'Inputs used and real applications are recorded across the crop cycle, building a clear production history.', id: '1592982537447-7440770cbfc9' },
  { e: 'wheat', t: 'Quality and harvest', p: 'Quality-focused cultivation and harvest practices help produce meet buyer and procurement requirements.', id: '1574943320219-553eb213f72d' },
  { e: 'store', t: 'Market connection', p: 'Eligible produce can connect with buy-back arrangements, aggregators and premium market opportunities.', id: '1500382017468-9049fed747ef' },
]

function Features() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const par = useParallax<HTMLImageElement>(0.1)
  return (
    <section className="grid items-center gap-[6vw] px-5 md:px-[5vw] py-12 md:py-12 lg:py-16 lg:grid-cols-[1fr_1.1fr]">
      <Reveal from="left" className="bo-frame relative h-96 md:h-150">
        <div className="bo-photo">
          <img ref={par} src={img('1464226184884-fa280b87c399')} alt="Green regenerative farmland" className="h-[120%] w-full object-cover will-change-transform" />
        </div>
        <svg viewBox="0 0 140 140" className="bo-stamp" aria-hidden="true">
          <defs><path id="bo-circ" d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" /></defs>
          <text><textPath href="#bo-circ">GROW · TRACE · TRUST · GROW · TRACE · TRUST · </textPath></text>
        </svg>
        <span className="bo-stamp-core"><Icon name="leaf" /></span>
      </Reveal>
      <div>
        <Reveal>
          <Eyebrow>FARMING WITH A BIGGER PURPOSE</Eyebrow>
          <h2 className="my-4.5 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">Quality you can grow. <em className="text-forest-700">Trust you can trace.</em></h2>
        </Reveal>
        <div ref={ref} className="bo-list bo-feat-grid mt-8 grid gap-3 sm:grid-cols-2">
          {features.map((f, i) => (
            <div key={f.t} className={`bo-feat group ${inView ? 'is-in' : ''}`} style={{ '--i': i } as React.CSSProperties}>
              <span className="bo-leaf"><Icon name={f.e} /></span>
              <span className="min-w-0 flex-1">
                <small className="bo-k">0{i + 1}</small>
                <span className="block font-semibold leading-snug">{f.t}</span>
              </span>
              <span className="bo-check"><Icon name="check" /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Roles() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="bg-cream-2 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <SectionHead eyebrow="A CONNECTED FARM-TO-MARKET JOURNEY" title="Different roles." accent="One shared purpose." />
      <div ref={ref} className={`ro-flow relative grid gap-6 md:grid-cols-3 ${inView ? 'is-in' : ''}`}>
        {roles.map((r, i) => (
          <div key={r.t} className="ro-card group" style={{ '--i': i } as React.CSSProperties}>
            <span className="ro-station"><Icon name={r.e} /></span>
            <span className="ro-stage">STAGE 0{i + 1}</span>
            <h3 className="mt-3 font-serif text-[26px] leading-tight">{r.t}</h3>
            <p className="mt-3 leading-relaxed text-sage">{r.p}</p>
            <span className="ro-big" aria-hidden="true">0{i + 1}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Traceability() {
  const [ref, inView] = useInView<HTMLDivElement>()
  // simple decorative QR pattern
  const cells = Array.from({ length: 121 }, (_, k) => ((k * 7919) % 13) % 3 !== 0)
  return (
    <section className="px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <div ref={ref} className="grid items-center gap-[6vw] lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <h2 className="font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">See the journey.<br /><em className="text-forest-700">Trust the produce.</em></h2>
          <p className="mt-6 text-lg leading-relaxed text-moss">
            Participating farmers’ crop cultivation records capture soil details, crop schedules, inputs used and real applications across the crop cycle. A QR code on produce can make this field-to-market journey visible to buyers and consumers, building transparency and confidence.
          </p>
          <div className="mt-6 grid gap-3 text-sm leading-relaxed text-forest-800">
            <p className="rounded-md bg-sage-light p-4">This describes the Beyond Organic traceability approach. Enquire with OHC about participation and available produce; this website does not provide a live produce-scanning service.</p>
            <p className="rounded-md bg-sage-light p-4">Buy-back and premium market opportunities are subject to applicable agreements, crop schedules, quality requirements and procurement terms. OHC and Beyond Organic are integrated but separate verticals.</p>
          </div>
          <div className="mt-8"><Button href="/connect?type=partner">Explore Market-linkage Opportunities</Button></div>
        </Reveal>

        <Reveal from="right" className="relative mx-auto w-full max-w-110">
          <div className="relative rounded-md bg-forest-900 p-8 text-cream shadow-[0_30px_60px_oklch(0.235_0.047_159/.38)]">
            <div className="mb-6 flex items-center justify-between font-ui text-xs font-extrabold tracking-[.25em] text-lime">
              <span>PRODUCE JOURNEY</span><span><Icon name="wheat" /> PADDY</span>
            </div>
            <div className="relative mx-auto grid aspect-square w-56 grid-cols-11 gap-0.5 rounded-md bg-cream p-3">
              {cells.map((on, k) => (
                <span key={k} className={`rounded-[1px] transition-opacity duration-300 ${on ? 'bg-forest-900' : ''} ${inView ? 'opacity-100' : 'opacity-0'}`}
                  style={{ transitionDelay: `${(k % 11) * 40 + Math.floor(k / 11) * 40}ms` }} />
              ))}
              <span className="absolute inset-x-2 h-1 animate-[scan_2.4s_ease-in-out_infinite] rounded-full bg-lime shadow-[0_0_18px_4px_oklch(0.89_0.139_119/.7)]" />
            </div>
            <ol className="mt-7 grid gap-3">
              {trace.map((t, k) => (
                <li key={t.t} className={`flex items-center gap-3 transition-all duration-500 ${inView ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}
                  style={{ transitionDelay: `${1200 + k * 200}ms` }}>
                  <span className="grid size-8 place-items-center rounded-full bg-lime text-sm text-black"><Icon name={t.e} /></span>
                  <span className="text-sm font-medium">{t.t}</span>
                  <span className="ml-auto text-xs text-lime"><Icon name="check" /> recorded</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function BeyondOrganic() {
  return (
    <>
      <PageHero
        deco={<TraceArt />}
        eyebrow="BEYOND ORGANIC · FROM FARM TO MARKET"
        line1="Grow sustainably. Produce better."
        line2="Access better markets."
        text="Beyond Organic is the market-linkage vertical within the Biofactor ecosystem. Through scientific crop schedules and sustainable practices, participating farmers can work towards nutrient-dense, regenerative agricultural produce."
        bgId="1574943320219-553eb213f72d"
        actions={<Button href="/connect?type=partner" variant="lime">Explore Market-linkage Opportunities</Button>}
      />
      <Features />
      <Roles />
      <section className="px-5 md:px-[5vw] pt-16 md:pt-24 lg:pt-16">
        <SectionHead eyebrow="EXPLORE THE TRACEABLE JOURNEY" title="Follow your crop." accent="Build confidence."
          lead="Select each stage to see how participating farmers can make their production journey more visible." />
      </section>
      <Slideshow eyebrow="YOUR GUIDED JOURNEY" slides={trace} cta="Ask About Participation" />
      <Traceability />
      <ClosingCTA />
    </>
  )
}
