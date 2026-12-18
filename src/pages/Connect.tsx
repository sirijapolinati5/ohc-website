import type React from 'react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { GrassLayer, LightSweep, Pollen } from '../components/Living'
import { Eyebrow, Reveal, SplitWords, img } from '../components/ui'

type Kind = 'farmer' | 'partner'
type Field = { n: string; l: string; req?: boolean; type?: string; ph?: string; opts?: string[] }

const FORMS: Record<Kind, { title: string; accent: string; lead: string; submit: string; fields: Field[]; uploadLabel: string }> = {
  partner: {
    title: 'Let’s grow', accent: 'your brand.', submit: 'Submit Partnership Enquiry', uploadLabel: 'Product portfolio',
    lead: 'Tell us about your company and the opportunities you’re looking for.',
    fields: [
      { n: 'contact', l: 'Contact person', req: true },
      { n: 'mobile', l: 'Mobile number', req: true, type: 'tel', ph: 'Your mobile number' },
      { n: 'company', l: 'Company name', req: true },
      { n: 'designation', l: 'Designation' },
      { n: 'email', l: 'Email address', req: true, type: 'email' },
      { n: 'website', l: 'Company website', type: 'url' },
      { n: 'brand', l: 'Brand name', req: true },
      { n: 'category', l: 'Product / service category', req: true },
      { n: 'areas', l: 'Areas of operation' },
      { n: 'interest', l: 'Partnership interest', req: true, opts: ['Product listing at OHC', 'Farmer outreach & demos', 'Technology partnership', 'Market linkage / buy-back', 'Other'] },
    ],
  },
  farmer: {
    title: 'Let’s grow', accent: 'your farm.', submit: 'Request Farmer Support', uploadLabel: 'Soil report or crop photo',
    lead: 'Tell us about your land and crops, and the OHC team will reach out with the right support.',
    fields: [
      { n: 'name', l: 'Full name', req: true },
      { n: 'mobile', l: 'Mobile number', req: true, type: 'tel', ph: 'Your mobile number' },
      { n: 'village', l: 'Village / Mandal', req: true },
      { n: 'district', l: 'District' },
      { n: 'crop', l: 'Main crop', req: true, opts: ['Paddy', 'Cotton', 'Groundnut', 'Chilli', 'Maize', 'Vegetables', 'Fruits', 'Other'] },
      { n: 'acres', l: 'Land size (acres)', type: 'number' },
      { n: 'need', l: 'What do you need?', req: true, opts: ['Soil testing', 'Crop advisory', 'Seeds & inputs', 'Drone services', 'Market linkage', 'Other'] },
      { n: 'lang', l: 'Preferred language', opts: ['తెలుగు', 'English'] },
    ],
  },
}

function Choice({ k, active, onPick }: { k: Kind; active: boolean; onPick: () => void }) {
  const farmer = k === 'farmer'
  return (
    <button type="button" onClick={onPick} aria-pressed={active} className={`cx-choice group ${active ? 'is-on' : ''}`}>
      <img src={img(farmer ? '1500937386664-56d1dfef3854' : '1523348837708-15d4a09cfac2', 700)} alt="" className="cx-choice-img" />
      <span className="cx-choice-shade" />
      <span className="cx-choice-icon"><Icon name={farmer ? 'wheat' : 'handshake'} /></span>
      <span className="relative mt-auto block text-left">
        <b className="block font-serif text-2xl">I’m a {farmer ? 'Farmer' : 'Partner'}</b>
        <small className="text-[12.5px] text-sage">{farmer ? 'Crop support, inputs & services' : 'Brands, vendors & agri-tech'}</small>
      </span>
      <span className="cx-choice-tick"><Icon name={active ? 'check' : 'arrow-up-right'} /></span>
    </button>
  )
}

const fieldIcon: Record<string, string> = {
  contact: 'farmer', name: 'farmer', mobile: 'phone', company: 'store', designation: 'award', email: 'mail', website: 'globe',
  brand: 'tag', category: 'box', areas: 'map', interest: 'handshake', village: 'pin', district: 'map', crop: 'wheat', acres: 'chart', need: 'sprout', lang: 'advice',
}

/** Text fields get an icon and a floating label; option fields become tappable chips. */
function Input({ f, value, onChange }: { f: Field; value: string; onChange: (v: string) => void }) {
  const filled = value.trim() !== ''
  if (f.opts) return (
    <fieldset className="cf-chips sm:col-span-2">
      <legend className="cf-legend"><span className="cf-ic"><Icon name={fieldIcon[f.n] ?? 'sparkle'} /></span>{f.l}{f.req && <span className="text-forest-700">*</span>}
        <Icon name="check" className={`ml-auto text-forest-700 transition duration-500 ease-soft ${filled ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} /></legend>
      <div className="relative flex flex-wrap gap-2">
        {f.opts.map(o => (
          <button key={o} type="button" onClick={() => onChange(o)} className={`cf-chip ${value === o ? 'is-on' : ''}`} aria-pressed={value === o}>
            {value === o && <Icon name="check" />}{o}
          </button>
        ))}
        {f.req && <input required value={value} onChange={() => {}} tabIndex={-1} aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0" />}
      </div>
    </fieldset>
  )
  return (
    <label className={`cf-field ${filled ? 'is-filled' : ''}`}>
      <span className="cf-ic"><Icon name={fieldIcon[f.n] ?? 'sparkle'} /></span>
      <input required={f.req} type={f.type ?? 'text'} placeholder=" " value={value} onChange={e => onChange(e.target.value)} />
      <span className="cf-label">{f.l}{f.req && <em>*</em>}</span>
      <Icon name="check" className="cf-done" />
      <i className="cf-line" />
    </label>
  )
}

/** A sprout that grows taller as required fields get filled. */
function GrowthMeter({ pct }: { pct: number }) {
  return (
    <div className="flex items-center gap-4 rounded-md bg-forest-900 px-5 py-4 text-cream">
      <svg viewBox="0 0 40 48" className="h-12 w-10 flex-none" aria-hidden="true">
        <path d="M20 44V12" stroke="var(--color-lime)" strokeWidth="2.4" strokeLinecap="round" pathLength={1}
          strokeDasharray="1" strokeDashoffset={1 - Math.max(pct, .04)} style={{ transition: 'stroke-dashoffset .8s var(--ease-soft)' }} />
        <path d="M20 30c-6 0-10-3-11-9 6 0 10 3 11 9Z" fill="var(--color-lime)" style={{ transformOrigin: '20px 30px', transform: `scale(${pct > .35 ? 1 : 0})`, transition: 'transform .6s var(--ease-soft)' }} />
        <path d="M20 22c6 0 10-3 11-9-6 0-10 3-11 9Z" fill="var(--color-lime)" style={{ transformOrigin: '20px 22px', transform: `scale(${pct > .7 ? 1 : 0})`, transition: 'transform .6s var(--ease-soft)' }} />
        <circle cx="20" cy="10" r="3.2" fill="var(--color-lime)" style={{ transformOrigin: '20px 10px', transform: `scale(${pct >= 1 ? 1 : 0})`, transition: 'transform .6s var(--ease-soft)' }} />
      </svg>
      <div className="flex-1">
        <div className="flex justify-between font-ui text-xs font-bold tracking-[.2em] text-sage">
          <span>{pct >= 1 ? 'READY TO SUBMIT' : 'YOUR ENQUIRY IS GROWING'}</span><span>{Math.round(pct * 100)}%</span>
        </div>
        <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-sage/20">
          <div className="h-full rounded-full bg-lime transition-[width] duration-700 ease-soft" style={{ width: `${pct * 100}%` }} />
        </div>
      </div>
    </div>
  )
}

function Success({ kind, onReset }: { kind: Kind; onReset: () => void }) {
  return (
    <div className="relative overflow-hidden py-14 text-center">
      {Array.from({ length: 18 }, (_, i) => (
        <Icon key={i} name="leaf" className="leaf-burst absolute top-1/3 left-1/2 text-xl text-forest-700"
          style={{ ['--a' as string]: `${i * 20}deg`, ['--d' as string]: `${110 + (i % 3) * 40}px`, animationDelay: `${(i % 4) * 60}ms` }} />
      ))}
      <div className="relative mx-auto grid size-20 place-items-center rounded-full bg-lime text-4xl text-forest-900 animate-[pop-in_.7s_var(--ease-soft)_both]">
        <Icon name="check" strokeWidth={2.2} />
      </div>
      <h3 className="mt-7 font-serif text-[clamp(24px,2.6vw,34px)]">Thank you. <em className="text-forest-700">We’ll be in touch.</em></h3>
      <p className="mx-auto mt-3 max-w-110 text-moss">
        {kind === 'farmer' ? 'The OHC farmer support team will call you soon to understand your field and crops.' : 'Our partnerships team will review your details and reach out to discuss opportunities.'}
      </p>
      <button type="button" onClick={onReset} className="mt-8 cursor-pointer font-ui text-sm font-bold text-forest-700 underline-offset-4 hover:underline">Send another enquiry</button>
    </div>
  )
}

export default function Connect() {
  const [params, setParams] = useSearchParams()
  const kind: Kind = params.get('type') === 'farmer' ? 'farmer' : 'partner'
  const form = FORMS[kind]
  const [vals, setVals] = useState<Record<string, string>>({})
  const [file, setFile] = useState<string>('')
  const [drag, setDrag] = useState(false)
  const [sent, setSent] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => { setVals({}); setFile(''); setSent(false) }, [kind])

  const req = form.fields.filter(f => f.req)
  const pct = useMemo(() => req.filter(f => (vals[f.n] ?? '').trim()).length / req.length, [vals, req])

  const pick = (k: Kind) => {
    setParams({ type: k }, { replace: true })
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Hero */}
      <header className="hero-h relative overflow-hidden bg-forest-900 px-5 pt-14 pb-20 text-cream md:px-[5vw] md:pt-[6vh] md:pb-[12vh]">
        <div className="living absolute inset-0 animate-kenburns bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${img('1464226184884-fa280b87c399', 1800)})` }} />
        <div className="absolute inset-0 bg-linear-to-r from-forest-900 via-forest-900/85 to-forest-900/30" />
        <LightSweep className="z-1" />
        <Pollen className="z-1" />
        <GrassLayer className="z-1" />
        <div className="relative z-2 grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-200">
            <div className="animate-fade-up"><Eyebrow light>LET’S GROW TOGETHER</Eyebrow></div>
            <h1 className="is-in mt-6 font-serif text-[clamp(32px,4.6vw,68px)] leading-[1.02]">
              <SplitWords text="Every opportunity starts" /><br />
              <em className="text-lime"><SplitWords text="with a conversation." start={3} /></em>
            </h1>
            <p className="mt-6 max-w-140 animate-fade-up text-lg leading-relaxed text-sage [animation-delay:500ms]">
              Whether you grow crops or build agricultural brands, OHC is where farmers, partners and technology meet. Tell us a little about yourself.
            </p>
          </div>
          {/* Contact hub */}
          <div className="orb cx-orb relative mx-auto hidden size-[440px] lg:block" aria-hidden="true">
            <div className="orb-glow" />
            <div className="orb-track orb-track-o" />
            <div className="orb-track orb-track-i" />
            {([['orb-outer', [['phone', 'Call'], ['mail', 'Email'], ['pin', 'Visit'], ['handshake', 'Partner']]], ['orb-inner', [['wheat', 'Farmers'], ['store', 'Brands']]]] as const).map(([cls, items]) => (
              <div key={cls} className={`orb-ring ${cls}`}>
                {items.map(([ic, label], k) => (
                  <span key={ic} className="orb-arm" style={{ '--a': `${(k / items.length) * 360 + 45}deg` } as React.CSSProperties}>
                    <i className="orb-spoke"><b /></i>
                    <span className="orb-node"><span className="orb-chip"><Icon name={ic} /><small>{label}</small></span></span>
                  </span>
                ))}
              </div>
            ))}
            <div className="orb-core"><span>OHC</span><small>LET’S TALK</small></div>
          </div>
        </div>
      </header>

      <section className="bg-cream px-5 py-12 md:px-[5vw] md:py-12">
        <div className="mx-auto grid max-w-300 gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-start">
          {/* Left column */}
          <div className="space-y-6 lg:sticky lg:top-28">
            <Reveal>
              <h2 className="font-serif text-[clamp(22px,2.4vw,32px)]">How can we <em className="text-forest-700">help you?</em></h2>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Choice k="farmer" active={kind === 'farmer'} onPick={() => pick('farmer')} />
                <Choice k="partner" active={kind === 'partner'} onPick={() => pick('partner')} />
              </div>
            </Reveal>

            <Reveal delay={120} className="cx-visit">
              <div className="cx-visit-map" aria-hidden="true">
                <svg viewBox="0 0 300 120" preserveAspectRatio="none">
                  <path d="M0 90 C60 70 90 100 150 80 S250 40 300 55" />
                  <path d="M0 40 C70 55 120 20 180 35 S260 80 300 70" />
                  <path d="M60 0 C70 40 50 80 75 120" />
                  <path d="M210 0 C200 50 230 80 215 120" />
                </svg>
                <span className="cx-visit-pin"><Icon name="pin" /></span>
              </div>
              <div className="p-6">
                <span className="font-ui text-[10px] font-extrabold tracking-[.25em] text-lime">VISIT OHC</span>
                <h3 className="mt-2 font-serif text-2xl">OHC – Plant to Planet</h3>
                <p className="mt-1 text-sm text-sage">Proddatur, Andhra Pradesh, India</p>
                <a href="https://maps.google.com/?q=Proddatur,+Andhra+Pradesh" target="_blank" rel="noreferrer" className="cx-visit-btn">
                  Explore Proddatur <span><Icon name="arrow-up-right" /></span>
                </a>
                <p className="mt-5 flex gap-2 border-t border-sage/15 pt-4 text-xs text-sage/80"><Icon name="advice" className="mt-0.5 flex-none text-lime" />Contact the team to confirm the centre’s exact address and visiting hours.</p>
              </div>
            </Reveal>

            <Reveal delay={200} className="grid grid-cols-3 gap-3 text-center">
              {([['24h', 'response', .85], ['1', 'centre', 1], ['360°', 'support', 1]] as const).map(([a, b, v], k) => (
                <div key={b} className="cx-stat" style={{ '--v': v, '--k': k } as React.CSSProperties}>
                  <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" className="cx-stat-bg" /><circle cx="40" cy="40" r="34" className="cx-stat-fg" /></svg>
                  <b className="block font-serif text-xl text-forest-700">{a}</b>
                  <small className="font-ui text-[10px] font-bold tracking-[.15em] text-moss uppercase">{b}</small>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Form */}
          <div ref={formRef} className="scroll-mt-28">
            <Reveal from="right" className="cx-form rounded-[26px] bg-paper p-6 md:p-10">
              {sent ? <Success kind={kind} onReset={() => { setSent(false); setVals({}); setFile('') }} /> : (
                <form key={kind} onSubmit={submit} className="form-swap">
                  <div className="flex items-center gap-4"><span className="cf-head-ic"><Icon name={kind === 'farmer' ? 'wheat' : 'handshake'} /></span><h2 className="font-serif text-[clamp(24px,2.6vw,36px)] leading-tight">{form.title} <em className="text-forest-700">{form.accent}</em></h2></div>
                  <p className="mt-2 text-moss">{form.lead}</p>
                  <div className="mt-6"><GrowthMeter pct={pct} /></div>

                  {(() => {
                    const half = Math.ceil(form.fields.filter(x => !x.opts).length / 2) + (kind === 'farmer' ? 0 : 1)
                    const groups = [
                      [kind === 'farmer' ? 'About you' : 'About you', form.fields.slice(0, half)],
                      [kind === 'farmer' ? 'Your farm & needs' : 'Your business', form.fields.slice(half)],
                    ] as const
                    return groups.map(([title, list], g) => (
                      <div key={title} className="cf-group">
                        <h3 className="cf-group-h"><span>{g + 1}</span>{title}</h3>
                        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                          {list.map((f, i) => (
                            <div key={f.n} className={`animate-fade-up ${f.opts ? 'sm:col-span-2' : ''}`} style={{ animationDelay: `${(g * 5 + i) * 50}ms` }}>
                              <Input f={f} value={vals[f.n] ?? ''} onChange={v => setVals(s => ({ ...s, [f.n]: v }))} />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  })()}
                  <div className="cf-group">
                    <h3 className="cf-group-h"><span>3</span>Anything else</h3>
                  <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                    <label className="block sm:col-span-2">
                      <span className="mb-2 block font-ui text-[12.5px] font-semibold text-forest-900/80">Additional information</span>
                      <span className="relative block">
                        <textarea rows={4} placeholder="Tell us a little more…" className="field resize-y" value={vals.more ?? ''} onChange={e => setVals(s => ({ ...s, more: e.target.value }))} />
                        <i className="field-line" />
                      </span>
                    </label>
                    <label onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)}
                      onDrop={e => { e.preventDefault(); setDrag(false); setFile(e.dataTransfer.files[0]?.name ?? '') }}
                      className={`group/u flex cursor-pointer items-center gap-4 rounded-md border border-dashed p-5 transition duration-300 sm:col-span-2 ${drag ? 'border-forest-700 bg-sage-light' : 'border-forest-900/20 hover:border-forest-700 hover:bg-cream-2'}`}>
                      <span className="grid size-12 flex-none place-items-center rounded-full bg-cream-2 text-xl text-forest-700 transition group-hover/u:-translate-y-1 group-hover/u:bg-lime">
                        <Icon name={file ? 'check' : 'upload'} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <b className="block font-ui text-sm">{file || form.uploadLabel}</b>
                        <small className="text-xs text-moss">{file ? 'Attached. Click to change.' : 'Optional · PDF, JPG, PNG or WebP · up to 10 MB · drag & drop or browse'}</small>
                      </span>
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" className="sr-only" onChange={e => setFile(e.target.files?.[0]?.name ?? '')} />
                    </label>
                  </div>
                  </div>

                  <p className="mt-6 flex items-center gap-2 text-xs text-moss"><Icon name="shield" className="text-sm text-forest-700" />Your information is shared privately with the OHC team.</p>
                  <button type="submit" className="cf-submit group">
                    <span>{form.submit}</span>
                    <i><Icon name="arrow-up-right" /></i>
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
