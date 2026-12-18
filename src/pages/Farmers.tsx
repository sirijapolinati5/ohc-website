import type React from 'react'
import { useEffect, useState } from 'react'
import { useInView, useParallax } from '../hooks'
import { Button, Eyebrow, Reveal, SectionHead, img } from '../components/ui'
import { ClosingCTA } from '../components/Shared'
import { Icon } from '../components/Icon'
import { GrassLayer, LightSweep, Pollen } from '../components/Living'
import { useTranslation } from 'react-i18next'
import i18n from '../i18n'

const journey = [
  { e: 'flask', t: 'Understand your soil', p: 'Soil testing, soil health assessment and microbial analysis help you understand your field’s requirements.', id: '1416879595882-3373a0480b5b' },
  { e: 'calendar', t: 'Plan your crop', p: 'Customized crop scheduling uses your soil report and crop needs to plan nutrition and management through the season.', id: '1530836369250-ef72a3f5cda8' },
  { e: 'sprout', t: 'Choose the right inputs', p: 'Compare seeds, nutrients, biologicals and crop protection from multiple trusted brands under one roof.', id: '1574323347407-f5e1ad6d020b' },
  { e: 'advice', t: 'Get continuous crop support', p: 'Ongoing crop advisory from our team helps you respond to changing field conditions at every stage.', id: '1523348837708-15d4a09cfac2' },
  { e: 'drone', t: 'Adopt modern technology', p: 'Drone services, IoT and digital tools make precision farming practical and accessible for your fields.', id: '1625246333195-78d9c38ad449' },
  { e: 'basket', t: 'Connect to market opportunities', p: 'Explore market linkages and eligible premium produce opportunities beyond the harvest.', id: '1574943320219-553eb213f72d' },
  { e: 'shield', t: 'Crop insurance support', p: 'Guidance on available crop insurance options to help protect your season against uncertainty.', id: '1500937386664-56d1dfef3854' },
  { e: 'coins', t: 'Financial support', p: 'Information on financing options and schemes that can help you invest in a stronger farm.', id: '1464226184884-fa280b87c399' },
]

const crops = ['Paddy', 'Cotton', 'Groundnut', 'Maize', 'Chickpea', 'Black gram', 'Green gram', 'Red gram', 'Banana', 'Chilli', 'Sugarcane']
const categories: [string, string][] = [
  ['wheat', 'Seeds & planting materials'], ['sack', 'Fertilizers & specialty nutrients'], ['microbe', 'Biofertilizers & biologicals'], ['shield', 'Crop protection'],
  ['leaf', 'Organic inputs & soil conditioners'], ['tractor', 'Farm equipment & implements'], ['drop', 'Irrigation & agricultural accessories'], ['sensor', 'Smart farming & soil-testing tools'],
]
const certs = ['ISO 9001 certified', 'GMP certified', 'FCO registered', 'DSIR recognised']
const certMeta: [string, string][] = [['award', 'Quality management'], ['certificate', 'Good manufacturing'], ['flask', 'Fertilizer control order'], ['microscope', 'R&D recognition']]
const reasons = [
  'Access multiple agricultural brands.', 'Understand your soil before investing in inputs.', 'Get crop-specific recommendations.',
  'Explore modern farming technologies.', 'Learn sustainable and regenerative practices.', 'Discover market-linkage opportunities.',
]

function FarmerHero() {
  const { t } = useTranslation()
  const te = i18n.language === 'te'
  return (
    <header className="hero-h relative overflow-hidden bg-forest-900 px-5 md:px-[5vw] pt-14 pb-28 md:pt-[6vh] md:pb-[12vh] text-cream">
      <div className="living absolute inset-0 animate-kenburns bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${img('1464226184884-fa280b87c399', 1800)})` }} />
      <div className="absolute inset-0 bg-linear-to-r from-forest-900 from-30% to-forest-900/40" />
      {/* growing crop rows */}
      <div className="absolute right-[5vw] bottom-0 hidden h-[70%] items-end gap-3 lg:flex">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className="w-3 origin-bottom animate-[grow-up_1.6s_var(--ease-soft)_both,sway_4s_ease-in-out_infinite] rounded-t-full bg-linear-to-t from-forest-700 to-lime"
            style={{ height: `${40 + Math.sin(i) * 25 + i * 6}%`, animationDelay: `${i * 90}ms, ${1.6 + i * 0.2}s` }} />
        ))}
      </div>
      <div className="relative z-2 max-w-200">
        <Eyebrow light>{t('FOR FARMERS')}</Eyebrow>
        <h1 className="my-6 font-serif text-[clamp(32px,4.6vw,68px)] leading-[1.02]">
          <span className="block overflow-hidden"><span className="inline-block animate-rise">{t('Your farming journey.')}</span></span>
          <span className="block overflow-hidden"><em className="inline-block animate-rise text-lime [animation-delay:150ms]">{t('Supported at every stage.')}</em></span>
        </h1>
        <p className="max-w-150 animate-fade-up text-lg leading-relaxed text-sage [animation-delay:500ms]">
          {t('Every farm has different requirements. OHC helps you make informed decisions through scientific testing, suitable inputs, expert guidance and modern farming technology.')}
        </p>
        <div className="mt-9 flex animate-fade-up flex-wrap gap-3.5 [animation-delay:700ms]">
          <Button href="/connect?type=farmer" variant="lime">{t('Get Farmer Support')}</Button>
          <button type="button" onClick={() => i18n.changeLanguage(te ? 'en' : 'te')} className="lang-btn">
            <span className="lang-btn-ic">{te ? 'A' : 'అ'}</span>{t('తెలుగులో చదవండి')}
          </button>
        </div>
      </div>
      <LightSweep className="z-1" />
      <Pollen className="z-1" />
      <GrassLayer className="z-1" />
    </header>
  )
}

function StepsGrid() {
  const { t } = useTranslation()
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="px-5 md:px-[5vw] pt-4 pb-12 md:pt-6 md:pb-12 lg:pt-8 lg:pb-16">
      <SectionHead eyebrow={t('FROM SOIL TO HARVEST')} title={t('A complete support system')} accent={t('for your farm.')} />
      <div ref={ref} className="jr-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {journey.map((s, i) => (
          <div key={s.t} className={`jr-card group ${i % 2 ? 'jr-alt' : ''} ${inView ? 'is-in' : ''}`}
            style={{ '--i': i } as React.CSSProperties}>
            <span className="jr-num" aria-hidden="true">0{i + 1}</span>
            <div className="flex items-center justify-between">
              <span className="jr-icon"><Icon name={s.e} /></span>
              <span className="jr-step">{t('STEP')} 0{i + 1}</span>
            </div>
            <h3 className="mt-8 font-serif text-[24px] leading-tight">{t(s.t)}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

function GuidedJourney() {
  const { t } = useTranslation()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = journey.length
  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setI(v => (v + 1) % n), 5000)
    return () => clearTimeout(t)
  }, [i, paused, n])
  const s = journey[i]
  return (
    <section className="bg-forest-800 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16 text-cream">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow light>{t('YOUR GUIDED JOURNEY')}</Eyebrow>
          <div className="mt-4 font-serif text-5xl md:text-[64px] leading-none">
            <span key={i} className="inline-block animate-rise">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-sage/50"> / 0{n}</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button aria-label="Previous" onClick={() => setI(v => (v - 1 + n) % n)}
            className="grid size-12 cursor-pointer place-items-center rounded-full border-[1.5px] border-sage/40 text-xl transition duration-300 hover:border-lime hover:bg-lime hover:text-forest-900 md:size-14">
            <Icon name="arrow-left" />
          </button>
          <button aria-label="Next" onClick={() => setI(v => (v + 1) % n)}
            className="grid size-12 cursor-pointer place-items-center rounded-full border-[1.5px] border-sage/40 text-xl transition duration-300 hover:border-lime hover:bg-lime hover:text-forest-900 md:size-14">
            <Icon name="arrow-right" />
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
        <div key={`img-${i}`} className="relative h-72 md:h-115 animate-[clip-in_1s_var(--ease-soft)_both] overflow-hidden rounded-md">
          <img src={img(s.id)} alt="" className="size-full animate-kenburns object-cover" />
        </div>
        <div key={`txt-${i}`} className={`gj-card relative flex flex-col justify-center overflow-hidden rounded-md p-7 md:p-12 ${paused ? 'is-paused' : ''}`}>
          <span className="gj-num" aria-hidden="true">0{i + 1}</span>
          <span className="gj-sweep" aria-hidden="true" />
          <div className="flex items-center gap-4">
            <span className="gj-badge"><svg viewBox="0 0 60 60" className="gj-timer"><circle cx="30" cy="30" r="27" /></svg><Icon name={s.e} /></span>
            <span className="gj-in font-ui text-xs font-extrabold tracking-[.3em] text-lime" style={{ '--k': 1 } as React.CSSProperties}>{t('STEP')} 0{i + 1} <span className="text-sage/50">{t('OF')} 0{n}</span></span>
          </div>
          <h3 className="my-5 font-serif text-[clamp(28px,3vw,42px)] leading-tight">
            {t(s.t).split(' ').map((w, k) => <span key={k} className="gj-word"><span style={{ '--k': k + 2 } as React.CSSProperties}>{w}</span></span>)}
          </h3>
          <p className="gj-in max-w-110 text-lg leading-relaxed text-sage" style={{ '--k': 5 } as React.CSSProperties}>{t(s.p)}</p>
          <div className="gj-in mt-8" style={{ '--k': 6 } as React.CSSProperties}><Button href="/connect?type=farmer" variant="lime">{t('Enquire Now')}</Button></div>
        </div>
      </div>
      </div>

      {/* progress dots */}
      <div className="mt-10 grid grid-cols-8 gap-2">
        {journey.map((j, k) => (
          <button key={j.t} aria-label={t(j.t)} onClick={() => setI(k)} className="h-1.5 cursor-pointer overflow-hidden rounded-full bg-sage/20">
            <span className={`block h-full bg-lime ${k < i ? 'w-full' : 'w-0'}`}
              style={k === i ? { animation: paused ? 'none' : 'fill-bar 5s linear forwards', width: paused ? '100%' : undefined } : undefined} />
          </button>
        ))}
      </div>
    </section>
  )
}

function Brands() {
  const { t } = useTranslation()
  const [crop, setCrop] = useState('Paddy')
  return (
    <section className="px-5 md:px-[5vw] pt-4 pb-12 md:pt-6 md:pb-12 lg:pt-8 lg:pb-16">
      <SectionHead eyebrow={t('MULTIPLE BRANDS. ONE DESTINATION.')} title={t('The right choices')} accent={t('for your crop.')}
        lead={t('OHC is not limited to one company’s products. Explore multiple agricultural brands and product categories under one roof. Enquire with our team for suitable products and availability.')} />
      <Reveal>
        <h4 className="mb-5 font-ui text-sm font-extrabold tracking-[.2em] text-moss">{t('EXPLORE BY CROP')}</h4>
        <div className="flex flex-wrap gap-3">
          {crops.map(c => (
            <button key={c} onClick={() => setCrop(c)}
              className={`cursor-pointer rounded-full border-[1.5px] px-5 py-2.5 font-ui text-sm font-bold transition duration-300 ease-soft hover:-translate-y-0.5 ${crop === c ? 'scale-105 border-forest-700 bg-forest-700 text-lime' : 'border-forest-900/20 hover:border-forest-700'}`}>
              {t(c)}
            </button>
          ))}
        </div>
      </Reveal>
      <Reveal className="mt-14">
        <h4 className="mb-5 font-ui text-sm font-extrabold tracking-[.2em] text-moss">{t('EXPLORE BY PRODUCT CATEGORY')} · <span className="text-forest-700">{t(crop).toUpperCase()}</span></h4>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(([e, c], i) => (
            <a key={c} href="#" className={`cat-tile group ${i === 0 ? 'cat-hero' : ''}`}
              style={{ '--i': i } as React.CSSProperties}>
              <span className="cat-mark" aria-hidden="true"><Icon name={e} /></span>
              <span className="cat-top">
                <span className="cat-icon"><Icon name={e} /></span>
                <span className="cat-idx">0{i + 1}</span>
              </span>
              <span className="cat-title">{t(c)}</span>
              <span className="cat-go">{t('Explore')} <Icon name="arrow-right" /></span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

function FeaturedBrand() {
  const { t } = useTranslation()
  const par = useParallax<HTMLImageElement>(0.1)
  return (
    <section className="bg-cream-2 px-5 md:px-[5vw] py-12 md:py-12 lg:py-16">
      <div className="grid items-center gap-[6vw] lg:grid-cols-[1fr_1.1fr]">
        <Reveal from="left" className="relative h-96 md:h-140 overflow-hidden rounded-md">
          <img ref={par} src={img('1416879595882-3373a0480b5b')} alt="Healthy soil" className="h-[120%] w-full object-cover will-change-transform" />
          <div className="absolute right-6 bottom-6 left-6 flex items-center gap-4 rounded-md bg-cream/90 p-5 backdrop-blur">
            <span className="grid size-12 place-items-center rounded-md bg-lime text-2xl"><Icon name="microbe" /></span>
            <div><b className="block font-serif text-xl font-normal">{t('Living soil')}</b><small className="font-ui text-xs font-semibold text-moss">{t('Microbial activity · root development')}</small></div>
          </div>
        </Reveal>
        <Reveal from="right">
          <Eyebrow>{t('FEATURED BRAND')}</Eyebrow>
          <h2 className="my-4.5 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">{t('Biofactor Biologicals.')} <em className="text-forest-700">{t('Science that supports life.')}</em></h2>
          <p className="text-lg leading-relaxed text-moss">
            {t('Science-driven biofertilizers, probiotics, minerals and biological innovations for soil health and microbial activity, root development, plant nutrition, biological crop protection, crop quality and stress management. Other selected agricultural brands are also available at OHC.')}
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {certs.map((c, i) => (
              <div key={c} className="cert-card group" style={{ '--i': i } as React.CSSProperties}>
                <span className="cert-seal"><i className="cert-ring" /><Icon name={certMeta[i][0]} /></span>
                <span className="min-w-0">
                  <b className="block font-ui text-sm font-extrabold leading-tight">{t(c)}</b>
                  <small className="mt-1 block font-ui text-[11px] font-semibold tracking-wide opacity-60">{t(certMeta[i][1])}</small>
                </span>
                <span className="cert-tick"><Icon name="check" /></span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function WhyOHC() {
  const { t } = useTranslation()
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <section className="px-5 md:px-[5vw] pt-4 pb-6 md:pt-6 md:pb-8 lg:pt-8 lg:pb-10">
      <div className="grid gap-[6vw] lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="lg:self-center">
          <Eyebrow>{t('WHY CHOOSE OHC')}</Eyebrow>
          <h2 className="my-4.5 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">{t('One destination. Multiple solutions.')} <em className="text-forest-700">{t('Informed decisions.')}</em></h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/connect?type=farmer">{t('Book Soil Testing')}</Button>
            <Button href="/connect?type=farmer" variant="lime">{t('Request Crop Advisory')}</Button>
          </div>
          <a href="#" className="mt-6 inline-flex items-center gap-2 font-ui text-sm font-bold text-forest-700 underline-offset-4 hover:underline"><Icon name="pin" /> {t('Visit Your Nearest OHC')}</a>
        </Reveal>
        <div ref={ref} className="grid gap-4">
          {reasons.map((r, i) => (
            <div key={r}
              className={`card-fx card-ink no-tilt group flex items-center gap-6 rounded-md border border-forest-900/14 p-6 hover:border-forest-700 ${inView ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'}`}
              style={{ transitionDelay: inView ? `${i * 110}ms` : '0ms' }}>
              <span className="font-serif text-5xl text-forest-700/25 transition-colors group-hover:text-forest-700">0{i + 1}</span>
              <span className="text-xl font-medium">{t(r)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Farmers() {
  const { i18n: inst } = useTranslation()
  // every visit to the page starts in English
  useEffect(() => { i18n.changeLanguage('en') }, [])
  return (
    <div lang={inst.language}>
      <FarmerHero />
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="relative z-5 -mt-22 block h-22.5 w-full">
        <path className="wave-path fill-cream" d="M0,50 C360,0 1080,90 1440,30 L1440,90 L0,90 Z" />
      </svg>
      <StepsGrid />
      <GuidedJourney />
      <Brands />
      <FeaturedBrand />
      <WhyOHC />
      <ClosingCTA />
    </div>
  )
}
