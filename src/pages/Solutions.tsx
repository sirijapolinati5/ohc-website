import type React from 'react'
import { useEffect, useState } from 'react'
import { useInView } from '../hooks'
import { Button, Eyebrow, Marquee, Reveal, SectionHead, img } from '../components/ui'
import { ClosingCTA, PageHero } from '../components/Shared'
import { Icon } from '../components/Icon'

const solutions = [
  {
    e: 'flask', t: 'Soil testing & microbial analysis', id: '1416879595882-3373a0480b5b',
    p: 'Understand your soil’s pH, EC, organic carbon, available nutrients and microbial health, according to the selected testing package.',
    points: ['Choose a testing package for your field', 'Understand pH, EC, organic carbon and nutrients', 'Use the findings to inform your crop plan'],
  },
  {
    e: 'calendar', t: 'Customized crop scheduling', id: '1530836369250-ef72a3f5cda8',
    p: 'Scientific crop schedules use soil test information and crop requirements to plan nutrition, biological inputs and crop management.',
    points: ['Built on your soil test results', 'Stage-wise nutrition and biological inputs', 'Adjusted to your crop and season'],
  },
  {
    e: 'drone', t: 'Drone-based agricultural services', id: '1625246333195-78d9c38ad449',
    p: 'Drone spraying, field applications and crop monitoring through local operators, subject to equipment availability and service terms.',
    points: ['Uniform spraying and field applications', 'Crop monitoring from above', 'Delivered through local operators'],
  },
  {
    e: 'sensor', t: 'IoT-based smart farming', id: '1464226184884-fa280b87c399',
    p: 'Sensors and connected devices help track field conditions so decisions on irrigation and crop care are based on data.',
    points: ['Field condition monitoring', 'Smarter irrigation decisions', 'Early alerts for crop stress'],
  },
  {
    e: 'advice', t: 'Agricultural advisory', id: '1523348837708-15d4a09cfac2',
    p: 'Continuous crop advisory from the OHC team helps you respond to changing field conditions throughout the season.',
    points: ['Crop-specific recommendations', 'Support through every growth stage', 'Guidance on inputs and practices'],
  },
  {
    e: 'cap', t: 'Farmer education & demonstrations', id: '1592982537447-7440770cbfc9',
    p: 'Training programmes, field demonstrations and farmer meetings bring new practices and technologies to life.',
    points: ['Hands-on field demonstrations', 'Sustainable & regenerative practices', 'Farmer meetings and training'],
  },
  {
    e: 'phone', t: 'Digital farm management', id: '1500937386664-56d1dfef3854',
    p: 'Digital tools help you keep records, follow your crop schedule and stay connected with OHC advisory.',
    points: ['Simple farm records', 'Crop schedule at your fingertips', 'Stay connected with advisory'],
  },
]

/** Animated soil-layer bars in the hero */
function SoilLayers() {
  const layers = [['pH', 72], ['EC', 48], ['Organic C', 64], ['N · P · K', 86], ['Microbes', 58]] as const
  return (
    <div className="absolute top-1/2 right-[6vw] hidden w-90 -translate-y-1/2 animate-fade-up rounded-md border border-sage/20 bg-forest-800/80 p-7 backdrop-blur [animation-delay:900ms] lg:block">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-ui text-xs font-extrabold tracking-[.25em] text-lime">SOIL REPORT</span>
        <span className="size-2.5 animate-pulse rounded-full bg-lime" />
      </div>
      {layers.map(([k, v], i) => (
        <div key={k} className="mb-4">
          <div className="mb-1.5 flex justify-between font-ui text-xs font-bold text-sage"><span>{k}</span><span>{v}%</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-sage/15">
            <span className="block h-full origin-left animate-[grow-x_1.6s_var(--ease-soft)_both] rounded-full bg-linear-to-r from-forest-700 to-lime"
              style={{ width: `${v}%`, animationDelay: `${1100 + i * 150}ms` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

function Explorer() {
  const [i, setI] = useState(0)
  const n = solutions.length
  const s = solutions[i]
  // auto-advance through the solutions; the ring on the badge shows the countdown
  useEffect(() => {
    const t = setTimeout(() => setI(v => (v + 1) % n), 6000)
    return () => clearTimeout(t)
  }, [i, n])
  return (
    <section className="px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <SectionHead eyebrow="FIND YOUR NEXT STEP" title="Choose a solution." accent="Explore the possibilities."
        lead="Select any service to understand how OHC can support your farm, then send your requirements directly to the team." />
      <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
        <Reveal from="left" className="sx-rail">
          {solutions.map((x, k) => (
            <button key={x.t} onClick={() => setI(k)} className={`sx-step group ${i === k ? 'is-on' : ''} ${k < i ? 'is-done' : ''}`}>
              <span className="sx-dot"><Icon name={x.e} /></span>
              <span className="min-w-0 flex-1 text-left">
                <small className="sx-k">0{k + 1}</small>
                <b className="block leading-tight font-semibold">{x.t}</b>
              </span>
              <span className="sx-arrow"><Icon name="arrow-right" /></span>
            </button>
          ))}
        </Reveal>

        <Reveal from="right" className="grid overflow-hidden rounded-[22px] bg-forest-900 text-cream md:grid-cols-[1fr_1.1fr]">
          <div key={`img-${i}`} className="relative min-h-80 animate-[clip-in_.9s_var(--ease-soft)_both] overflow-hidden">
            <img src={img(s.id, 1000)} alt="" className="size-full animate-kenburns object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-forest-900/80 via-transparent to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 flex flex-wrap gap-2">
              {s.points.map((pt, k) => <span key={pt} className="sx-chip" style={{ '--k': k } as React.CSSProperties}>{pt}</span>)}
            </div>
          </div>
          <div key={`txt-${i}`} className="gj-card relative flex flex-col overflow-hidden p-7 md:p-10">
            <span className="gj-num" aria-hidden="true">0{i + 1}</span>
            <span className="gj-sweep" aria-hidden="true" />
            <div className="flex items-center gap-4">
              <span className="gj-badge"><svg viewBox="0 0 60 60" className="gj-timer sx-timer"><circle cx="30" cy="30" r="27" /></svg><Icon name={s.e} /></span>
              <span className="gj-in font-ui text-xs font-extrabold tracking-[.3em] text-lime" style={{ '--k': 1 } as React.CSSProperties}>SOLUTION 0{i + 1} <span className="text-sage/50">OF 0{n}</span></span>
            </div>
            <h3 className="my-5 font-serif text-4xl leading-tight">
              {s.t.split(' ').map((w, k) => <span key={k} className="gj-word"><span style={{ '--k': k + 2 } as React.CSSProperties}>{w}</span></span>)}
            </h3>
            <p className="gj-in leading-relaxed text-sage" style={{ '--k': 5 } as React.CSSProperties}>{s.p}</p>
            <ul className="mt-6 grid gap-3">
              {s.points.map((pt, k) => (
                <li key={pt} className="gj-in flex items-center gap-3" style={{ '--k': 6 + k } as React.CSSProperties}>
                  <span className="grid size-6 flex-none place-items-center rounded-full bg-lime text-xs font-bold text-forest-900"><Icon name="check" /></span>{pt}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
              <Button href="/connect?type=farmer" variant="lime">Enquire About This Service</Button>
              <div className="ml-auto flex gap-2">
                {([['arrow-left', 'Previous solution', -1], ['arrow-right', 'Next solution', 1]] as const).map(([ch, lbl, d]) => (
                  <button key={lbl} aria-label={lbl} onClick={() => setI(v => (v + d + n) % n)}
                    className="grid size-11 cursor-pointer place-items-center rounded-full border border-sage/40 transition hover:border-lime hover:bg-lime hover:text-forest-900"><Icon name={ch} /></button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-[18px] bg-sage-light p-6">
        <p className="max-w-180 text-sm leading-relaxed text-forest-800">Services are matched to your farm’s needs. Drone applications depend on local operator and equipment availability and agreed service terms.</p>
        <Button href="/connect?type=farmer">Find Your Farming Solution</Button>
      </Reveal>
    </section>
  )
}

/** All solutions as 3D flip cards: photo on the front, details on the back */
function Overview() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="bg-cream-2 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <SectionHead eyebrow="SOLUTIONS THAT WORK TOGETHER" title="Science, technology" accent="and hands-on services." />
      <div ref={ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {solutions.map((s, k) => (
          <div key={s.t} className={`fx-card ${k === 0 ? 'sm:col-span-2' : ''} ${inView ? 'is-in' : ''}`} style={{ '--i': k } as React.CSSProperties} tabIndex={0}>
            <div className="fx-inner">
              <div className="fx-face fx-front">
                <img src={img(s.id, 900)} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-forest-900 from-10% via-forest-900/30 to-transparent" />
                <span className="fx-num">0{k + 1}</span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="fx-icon"><Icon name={s.e} /></span>
                  <h3 className={`mt-3 font-serif leading-tight ${k === 0 ? 'text-3xl' : 'text-2xl'}`}>{s.t}</h3>
                  <small className="fx-hint">Hover to explore <Icon name="arrow-right" /></small>
                </div>
              </div>
              <div className="fx-face fx-back">
                <span className="fx-icon"><Icon name={s.e} /></span>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{s.p}</p>
                <ul className="mt-4 grid gap-2 text-sm">
                  {s.points.map(pt => <li key={pt} className="flex items-center gap-2"><span className="size-1.5 flex-none rounded-full bg-lime" />{pt}</li>)}
                </ul>
                <a href="/connect?type=farmer" className="fx-cta">Enquire <Icon name="arrow-up-right" /></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Solutions() {
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS & SERVICES"
        line1="Science in your soil."
        line2="Innovation in your field."
        text="Science, technology and services for modern agriculture. Get the knowledge and hands-on support you need to make informed decisions throughout your farming journey."
        bgId="1530836369250-ef72a3f5cda8"
        actions={<><Button href="/services" variant="lime">Explore Solutions</Button><Button href="/connect?type=farmer" variant="ghost" arrow={false}>Book Soil Testing</Button></>}
        deco={<SoilLayers />}
      />
      <div className="my-6 -rotate-1 bg-lime py-5">
        <Marquee className="font-serif text-[clamp(20px,2vw,28px)] text-forest-900" itemClass="mr-12 gap-12" sep
          items={solutions.map(s => s.t)} />
      </div>
      <div id="explore"><Explorer /></div>
      <Overview />
      <Reveal className="px-5 md:px-[5vw] py-24 text-center">
        <Eyebrow center>EVERY GREAT HARVEST</Eyebrow>
        <h2 className="mt-4 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">begins with <em className="text-forest-700">healthy soil.</em></h2>
      </Reveal>
      <ClosingCTA />
    </>
  )
}
