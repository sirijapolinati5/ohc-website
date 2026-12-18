import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { links } from './Header'
import { LogoMark } from './Icon'
import { useInView, useParallax } from '../hooks'
import { Button, Eyebrow, Marquee, Reveal, SectionHead, img } from './ui'
import { Icon } from './Icon'

export function Pillars() {
  return (
    <div className="my-8 -rotate-[1.5deg] scale-[1.02] bg-lime py-6.5">
      <Marquee
        className="font-serif text-[clamp(22px,2.4vw,32px)] text-forest-900"
        itemClass="mr-14 gap-14" sep="sprout"
        items={['Science-backed solutions', 'Sustainable by nature', 'Technology that empowers', 'Growing through partnership']}
      />
    </div>
  )
}

const audiences = [
  { tag: 'FOR OUR FARMING COMMUNITY', title: 'I’m a Farmer', text: 'From your first soil test to your next harvest. Find the right support at every stage.', id: '1464226184884-fa280b87c399', from: 'left' as const },
  { tag: 'FOR BRANDS & TECHNOLOGY PARTNERS', title: 'I’m a Partner', text: 'Your products. Our platform. Build stronger connections with farmers.', id: '1523348837708-15d4a09cfac2', from: 'right' as const },
]

export function Audience() {
  return (
    <section className="px-5 md:px-[5vw] pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-10 lg:pb-16">
      <SectionHead eyebrow="BETTER SOIL. BETTER LIFE." title="A healthier farming" accent="ecosystem." />
      <div className="grid gap-7 lg:grid-cols-2">
        {audiences.map(a => (
          <Reveal key={a.title} as="a" from={a.from}
            className="card-fx group relative flex h-72 md:h-96 flex-col justify-end overflow-hidden rounded-md p-6 md:p-8 text-cream">
            <img src={img(a.id)} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-1400 ease-soft group-hover:scale-108 group-hover:rotate-1" />
            <div className="absolute inset-0 bg-linear-to-t from-forest-900 from-10% to-transparent to-75%" />
            <span className="absolute top-6 right-6 z-2 grid size-11 place-items-center rounded-full bg-lime text-lg text-forest-900 transition-transform duration-500 ease-soft group-hover:-rotate-45 group-hover:scale-110"><Icon name="arrow-right" /></span>
            <div className="relative z-2">
              <span className="font-ui text-[11px] font-extrabold tracking-[.25em] text-lime">{a.tag}</span>
              <h3 className="my-2.5 font-serif text-4xl md:text-[52px]">{a.title}</h3>
              <p className="max-w-90 translate-y-2.5 leading-relaxed text-sage opacity-85 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

const steps = [
  { e: 'flask', t: 'Soil to Science', s: 'Understand. Plan. Grow.', p: 'Scientific soil testing and personalized crop planning for a stronger start.' },
  { e: 'sprout', t: 'Inputs to Solutions', s: 'More choice. Better decisions.', p: 'Quality sustainable inputs and trusted agricultural brands under one roof.' },
  { e: 'drone', t: 'Technology to Farms', s: 'The future, in your field.', p: 'Drones, IoT and digital tools that make modern farming accessible.' },
  { e: 'basket', t: 'Farm to Market', s: 'Opportunity beyond the harvest.', p: 'Market connections and eligible premium produce opportunities.' },
]

export function Ecosystem() {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="bg-forest-800 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16 text-cream">
      <SectionHead light eyebrow="THE OHC DIFFERENCE" title="Not just a store." accent="An entire ecosystem."
        lead="One connected destination for the complete farming journey. Rooted in knowledge. Built around you." />
      <div ref={ref} className={`ev relative ${inView ? 'is-in' : ''}`}>
        {/* a growing vine links the four stages */}
        <svg viewBox="0 0 1000 80" preserveAspectRatio="none" className="ev-vine hidden lg:block" aria-hidden="true">
          <path pathLength={1} className="ev-vine-base" d="M125 40 C 187 0, 313 0, 375 40 S 563 80, 625 40 S 813 0, 875 40" />
          <path className="ev-vine-flow" d="M125 40 C 187 0, 313 0, 375 40 S 563 80, 625 40 S 813 0, 875 40" />
        </svg>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => (
            <div key={st.t} className="ev-col" style={{ '--i': i } as React.CSSProperties}>
              <span className="ev-node"><span>0{i + 1}</span></span>
              <div className="ev-card group">
                <span className="ev-num" aria-hidden="true">0{i + 1}</span>
                <span className="ev-icon"><Icon name={st.e} /></span>
                <h4 className="mt-5 font-serif text-[22px] leading-tight xl:text-[24px]">{st.t}</h4>
                <strong className="ev-tag">{st.s}</strong>
                <p className="mt-3 text-[15px] leading-relaxed text-sage">{st.p}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const checks = ['Soil testing & customized crop scheduling', 'Multi-brand inputs & continuous crop advisory', 'Drone services & smart farming technology', 'Education, demonstrations & market connections']

export function Growth() {
  const [ref, inView] = useInView<HTMLElement>()
  const par = useParallax<HTMLImageElement>(0.12)
  return (
    <section ref={ref} className="grid items-center gap-[6vw] bg-cream-2 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16 lg:grid-cols-2">
      <Reveal from="left" className="relative h-100 md:h-155">
        <div className="absolute inset-[0_15%_10%_0] overflow-hidden rounded-md">
          <img ref={par} src={img('1530836369250-ef72a3f5cda8')} alt="Golden harvest field" className="h-[120%] w-full object-cover will-change-transform" />
        </div>
        <div className="absolute right-0 bottom-0 h-[44%] w-[48%] overflow-hidden rounded-md border-8 border-cream-2">
          <img src={img('1416879595882-3373a0480b5b', 800)} alt="Hands holding a plant" className="size-full object-cover" />
        </div>
      </Reveal>
      <Reveal from="right">
        <Eyebrow>YOUR FARM. OUR COMMITMENT.</Eyebrow>
        <h2 className="my-4.5 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">Every stage. Every season. <em className="text-forest-700">By your side.</em></h2>
        <p className="text-lg leading-relaxed text-moss">Every farm is different. Your support should be too. We connect scientific knowledge with practical guidance — helping you make informed decisions throughout your crop cycle.</p>
        <ul className="my-8">
          {checks.map((c, i) => (
            <li key={c} className={`flex items-center gap-3.5 border-b border-forest-900/14 py-4 font-medium transition-all duration-700 ease-soft ${inView ? 'translate-x-0 opacity-100' : '-translate-x-7.5 opacity-0'}`}
              style={{ transitionDelay: `${400 + i * 150}ms` }}>
              <span className="grid size-7.5 flex-none place-items-center rounded-full bg-forest-700 font-bold text-lime"><Icon name="check" /></span>{c}
            </li>
          ))}
        </ul>
        <Button href="/farmers">Discover Your Farming Journey</Button>
      </Reveal>
    </section>
  )
}

const services = [
  { t: 'Soil testing & microbial analysis', p: 'Understand your soil’s pH, EC, organic carbon, available nutrients and microbial health, according to the selected testing package.', id: '1416879595882-3373a0480b5b', bg: 'bg-sage-light', top: 'top-27.5' },
  { t: 'Customized crop scheduling', p: 'Scientific crop schedules use soil test information and crop requirements to plan nutrition, biological inputs and crop management.', id: '1500937386664-56d1dfef3854', bg: 'bg-sage', top: 'top-35' },
  { t: 'Drone-based agricultural services', p: 'Drone spraying, field applications and crop monitoring through local operators, subject to equipment availability and service terms.', id: '1586771107445-d3ca888129ff', bg: 'bg-forest-700 text-cream', top: 'top-42.5' },
]

export function Services() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const dir = useRef(1)
  // auto-play: next card slides up over the previous one, then the deck runs back down, and repeats
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive(a => {
      let n = a + dir.current
      if (n >= services.length || n < 0) { dir.current *= -1; n = a + dir.current }
      return n
    }), 2200)
    return () => clearInterval(id)
  }, [paused])
  // drag / swipe: pull up for the next card, down for the previous one
  const [drag, setDrag] = useState({ on: false, dy: 0 })
  const startY = useRef(0)
  const endDrag = () => {
    if (!drag.on) return
    if (drag.dy < -60) setActive(a => Math.min(services.length - 1, a + 1))
    else if (drag.dy > 60) setActive(a => Math.max(0, a - 1))
    setDrag({ on: false, dy: 0 })
  }
  return (
    <section className="px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <SectionHead eyebrow="SOLUTIONS THAT WORK TOGETHER" title="A smarter way" accent="to grow." lead="Science, technology and hands-on services for modern agriculture." />
      <div className={`svc-deck relative h-[760px] sm:h-[680px] lg:h-[460px] ${drag.on ? 'is-drag' : ''}`}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => { setPaused(false); endDrag() }}
        onPointerDown={e => {
          if ((e.target as HTMLElement).closest('a')) return
          e.currentTarget.setPointerCapture(e.pointerId)
          startY.current = e.clientY
          setDrag({ on: true, dy: 0 })
        }}
        onPointerMove={e => { if (drag.on) setDrag({ on: true, dy: e.clientY - startY.current }) }}
        onPointerUp={endDrag} onPointerCancel={endDrag}>
        {services.map((s, i) => {
          // stacked deck: cards above the active one wait below; older ones sit behind, a bit smaller and higher
          const depth = active - i
          const pull = drag.on && depth === 0 ? drag.dy * .6 : drag.on && depth === -1 && drag.dy < 0 ? drag.dy : 0
          const style: React.CSSProperties = depth < 0
            ? { transform: depth === -1 && pull ? `translateY(calc(110% + ${pull}px))` : 'translateY(110%)', opacity: depth === -1 && pull ? 1 : 0, zIndex: 20 }
            : { transform: `translateY(${-depth * 18 + pull}px) scale(${Math.max(.86, 1 - depth * .06)})`, opacity: Math.max(0, 1 - depth * .3), zIndex: 10 - depth }
          return (
          <article key={s.t} style={{ ...style, transition: drag.on ? 'none' : 'transform .7s cubic-bezier(.22,1,.36,1), opacity .7s cubic-bezier(.22,1,.36,1)', willChange: 'transform, opacity' }}
            className={`group absolute inset-0 grid origin-top overflow-hidden rounded-md shadow-[0_-20px_40px_oklch(0.235_0.047_159/.14)] lg:grid-cols-[1fr_1.1fr] ${s.bg}`}>
            <div className="flex flex-col justify-center p-7 md:p-12">
              <span className="font-serif text-6xl md:text-[90px] leading-none opacity-18">0{i + 1}</span>
              <h3 className="mt-2.5 mb-3.5 font-serif text-[38px]">{s.t}</h3>
              <p className="max-w-110 leading-relaxed opacity-85">{s.p}</p>
              <div className="mt-6.5"><Button href="/connect?type=farmer" variant={i === 2 ? 'lime' : 'dark'}>Enquire About This Service</Button></div>
            </div>
            <div className="overflow-hidden">
              <img src={img(s.id, 1000)} alt="" draggable={false} className="size-full object-cover transition-transform duration-1200 ease-soft group-hover:scale-107" />
            </div>
          </article>
          )
        })}
      </div>
    </section>
  )
}

const gallery: [string, string][] = [
  ['1500382017468-9049fed747ef', 'Golden fields'], ['1464226184884-fa280b87c399', 'Crop rows'], ['1523348837708-15d4a09cfac2', 'Nursery'],
  ['1592982537447-7440770cbfc9', 'New growth'], ['1574943320219-553eb213f72d', 'Harvest'], ['1625246333195-78d9c38ad449', 'In the field'],
]

export function Gallery() {
  return (
    <section className="overflow-hidden bg-forest-900 px-5 md:px-[5vw] pt-10 pb-8 md:pt-12 md:pb-10 lg:pt-16 lg:pb-12 text-cream">
      <SectionHead light eyebrow="INSIDE OHC · OUR REAL CENTRE" title="A real place." accent="A growing community." />
      <div className="gallery-3d"><div className="flex w-max animate-marquee-slow gap-5.5 hover:[animation-play-state:paused] [transform-style:preserve-3d]">
        {[...gallery, ...gallery].map(([id, c], i) => (
          <figure key={i} className={`card-fx group relative h-80 w-64 md:h-110 md:w-90 flex-none overflow-hidden rounded-md ${i % 2 ? 'mt-12.5' : ''}`}>
            <img loading="lazy" src={img(id, 700)} alt={c} className="size-full object-cover saturate-[.85] transition duration-1000 ease-soft group-hover:scale-110 group-hover:saturate-110" />
            <figcaption className="absolute bottom-4.5 left-4.5 rounded-full bg-cream px-3.5 py-2 font-ui text-xs font-bold text-forest-900">{c}</figcaption>
          </figure>
        ))}
      </div></div>
    </section>
  )
}

export function BeyondOrganic() {
  const par = useParallax<HTMLDivElement>(0.15)
  return (
    <Reveal className="relative mx-[5vw] my-10 md:my-12 lg:my-16 overflow-hidden rounded-md px-6 py-16 md:px-[6vw] md:py-27.5 text-center text-cream">
      <div ref={par} className="absolute -inset-[10%] bg-cover bg-center will-change-transform" style={{ backgroundImage: `url(${img('1574943320219-553eb213f72d', 1800)})` }} />
      <div className="absolute inset-0 bg-forest-900/78" />
      <div className="absolute top-[14%] right-[8%] size-27.5 animate-[pulse-ring_3s_infinite,float_6s_ease-in-out_infinite] rounded-full bg-radial from-lime to-transparent to-70%" />
      <div className="relative">
        <Eyebrow light center>BEYOND ORGANIC</Eyebrow>
        <h2 className="my-4.5 font-serif text-[clamp(30px,4.2vw,58px)] leading-[1.05]">Good for your farm.<br /><em className="text-lime">Better for our planet.</em></h2>
        <p className="mx-auto mb-9 max-w-155 text-lg leading-relaxed text-sage">Sustainable practices. Nutrient-dense produce. Meaningful market connections. Discover the next chapter of your farming journey.</p>
        <Button href="/beyond-organic" variant="lime">From Farm to Market</Button>
      </div>
    </Reveal>
  )
}

export function Footer() {
  return (
    <footer className="bg-forest-900 px-5 md:px-[5vw] pt-12 pb-6 text-sage">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-sage/20 pb-8">
        <h3 className="font-serif text-[clamp(22px,2.6vw,36px)] leading-none text-cream">Every great harvest<br />begins with <em className="text-lime">healthy soil.</em></h3>
        <Button href="/connect" variant="lime">Let’s Connect</Button>
      </div>
      <div className="grid gap-8 py-9 text-sm sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <LogoMark className="size-11" />
            <span><b className="block font-serif text-3xl leading-none font-normal text-cream">OHC.</b><small className="font-ui text-[9px] font-bold tracking-[.25em] text-sage">PLANT TO PLANET</small></span>
          </Link>
          <p className="mt-5 max-w-72 leading-relaxed">One centre. Complete agricultural solutions. Science-led. Farmer-first. Planet-conscious.</p>
        </div>
        <div>
          <h4 className="mb-5 font-ui text-xs font-extrabold tracking-[.25em] text-lime">EXPLORE</h4>
          <ul className="grid gap-3">
            {links.map(([l, to]) => (
              <li key={l}><Link to={to} className="group inline-flex items-center gap-2 transition-colors hover:text-cream">
                <span className="h-px w-0 bg-lime transition-all duration-300 group-hover:w-4" />{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-ui text-xs font-extrabold tracking-[.25em] text-lime">SOLUTIONS</h4>
          <ul className="grid gap-3">
            {['Soil testing', 'Crop scheduling', 'Drone services', 'Crop advisory', 'Farmer training'].map(l => (
              <li key={l}><Link to="/services" className="group inline-flex items-center gap-2 transition-colors hover:text-cream">
                <span className="h-px w-0 bg-lime transition-all duration-300 group-hover:w-4" />{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-ui text-xs font-extrabold tracking-[.25em] text-lime">VISIT US</h4>
          <p className="flex gap-3"><Icon name="pin" className="mt-1 text-lg text-lime" />OHC · One Health Centre<br />Proddatur, Andhra Pradesh</p>
          <p className="mt-4 flex gap-3"><Icon name="sprout" className="mt-1 text-lg text-lime" />An initiative of Biofac Inputs Private Limited</p>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-t border-sage/15 pt-5 font-ui text-[12px] font-medium">
        <span>© {new Date().getFullYear()} OHC – Plant to Planet</span>
        <span>Rooted in science. Growing together.</span>
      </div>
      <div className="mt-5 animate-shine bg-linear-to-r from-forest-700 via-lime to-forest-700 bg-size-[200%_100%] bg-clip-text text-center font-serif text-[5vw] leading-[.95] whitespace-nowrap tracking-tight text-transparent">
        Plant to Planet
      </div>
    </footer>
  )
}
