import type React from 'react'
import { useMemo, useState } from 'react'
import { Button, Eyebrow, Reveal, img } from '../components/ui'
import { ClosingCTA, Wave, BookArt } from '../components/Shared'
import { Icon } from '../components/Icon'
import { GrassLayer, LightSweep, Pollen } from '../components/Living'

type Topic = { t: string; h: string; p: string; e: string; tag: string; id: string }

const topics: Topic[] = [
  { e: 'wheat', tag: 'Crop planning', t: 'Crop-wise cultivation guides', h: 'Start with your crop', p: 'Explore soil preparation, suitable inputs and crop-specific planning with OHC’s advisory team.', id: '1530836369250-ef72a3f5cda8' },
  { e: 'chart', tag: 'Crop planning', t: 'Crop-stage management', h: 'Every stage matters', p: 'Learn how recommendations change from establishment and vegetative growth to flowering and harvest.', id: '1625246333195-78d9c38ad449' },
  { e: 'flask', tag: 'Soil health', t: 'Soil health & testing', h: 'Know what’s beneath', p: 'Understand pH, organic carbon, nutrients and microbial activity before investing in inputs.', id: '1416879595882-3373a0480b5b' },
  { e: 'leaf', tag: 'Soil health', t: 'Nutrient deficiency identification', h: 'Read your crop’s signals', p: 'A soil report and crop photographs can help the advisory team assess nutrient-related concerns.', id: '1592982537447-7440770cbfc9' },
  { e: 'bug', tag: 'Biological farming', t: 'Pest & disease awareness', h: 'Observe. Identify. Act.', p: 'Discuss crop symptoms with an expert before choosing crop protection. Identification is essential to suitable management.', id: '1523348837708-15d4a09cfac2' },
  { e: 'microbe', tag: 'Biological farming', t: 'Biological farming', h: 'Work with nature', p: 'Discover biological inputs, microbial activity and practices that support a healthier farming ecosystem.', id: '1464226184884-fa280b87c399' },
  { e: 'drone', tag: 'Agri-technology', t: 'Drone & IoT technology', h: 'Smarter farming tools', p: 'Understand drone applications and connected field sensors, with advice on availability and suitability.', id: '1500937386664-56d1dfef3854' },
  { e: 'star', tag: 'Community', t: 'Farmer success stories', h: 'Learn from the community', p: 'Ask OHC about farmer experiences and practical insights from the network. Published stories will be shared as they become available.', id: '1574943320219-553eb213f72d' },
  { e: 'cap', tag: 'Community', t: 'Training & field demonstrations', h: 'Learn in the field', p: 'Enquire about upcoming practical training, awareness programmes and demonstrations.', id: '1500382017468-9049fed747ef' },
  { e: 'globe', tag: 'Agri-technology', t: 'Agri-tours & international tools', h: 'A wider world of farming', p: 'Learn about agri-tours and tools in other countries and the international experience that can benefit our farmers.', id: '1530836369250-ef72a3f5cda8' },
]
const filters = ['All', 'Soil health', 'Crop planning', 'Biological farming', 'Agri-technology', 'Community']

function TopicCard({ t, i }: { t: Topic; i: number }) {
  return (
    <article className="kc-card group" style={{ '--i': i } as React.CSSProperties}>
      <div className="kc-media">
        <img src={img(t.id, 700)} alt="" loading="lazy" />
        <span className="kc-tag">{t.tag}</span>
        <span className="kc-icon"><Icon name={t.e} /></span>
      </div>
      <div className="kc-body">
        <span className="kc-k">TOPIC {String(topics.indexOf(t) + 1).padStart(2, '0')}</span>
        <h3 className="kc-title">{t.t}</h3>
        <strong className="kc-sub">{t.h}</strong>
        <p className="kc-text">{t.p}</p>
        <a href="/connect?type=farmer" className="kc-cta">Ask the OHC Team <span><Icon name="arrow-right" /></span></a>
      </div>
    </article>
  )
}

/** Hero: a 3D carousel of topic cards turning slowly around the centre */
function TopicCarousel() {
  const items = topics.slice(0, 8)
  return (
    <div className="kh-stage absolute top-1/2 right-[5vw] hidden -translate-y-1/2 xl:block" aria-hidden="true">
      <div className="kh-glow" />
      <div className="kh-ring">
        {items.map((t, k) => (
          <div key={t.t} className="kh-card" style={{ '--a': `${(k / items.length) * 360}deg` } as React.CSSProperties}>
            <img src={img(t.id, 400)} alt="" />
            <div className="kh-card-body">
              <span className="kh-card-icon"><Icon name={t.e} /></span>
              <small>{t.tag}</small>
              <b>{t.t}</b>
            </div>
          </div>
        ))}
      </div>
      <div className="kh-floor" />
    </div>
  )
}

export default function Knowledge() {
  const [q, setQ] = useState('')
  const [f, setF] = useState('All')
  const shown = useMemo(() => topics.filter(t =>
    (f === 'All' || t.tag === f) &&
    (`${t.t} ${t.h} ${t.p} ${t.tag}`.toLowerCase().includes(q.trim().toLowerCase()))), [q, f])

  return (
    <>
      <header className="hero-h relative overflow-hidden bg-forest-900 px-5 md:px-[5vw] pt-14 pb-28 md:pt-[6vh] md:pb-[12vh] text-cream">
        <div className="living absolute inset-0 animate-kenburns bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${img('1523348837708-15d4a09cfac2', 1800)})` }} />
        <div className="absolute inset-0 bg-linear-to-r from-forest-900 from-30% to-forest-900/50" />
        <BookArt />
        <div className="relative z-2 max-w-180 lg:max-w-[50%]">
          <Eyebrow light>KNOWLEDGE CENTRE</Eyebrow>
          <h1 className="my-6 font-serif text-[clamp(32px,4.6vw,68px)] leading-[1.02]">
            <span className="block overflow-hidden"><span className="inline-block animate-rise">Better knowledge.</span></span>
            <span className="block overflow-hidden"><em className="inline-block animate-rise text-lime [animation-delay:150ms]">Better farming.</em></span>
          </h1>
          <p className="max-w-140 animate-fade-up text-lg leading-relaxed text-sage [animation-delay:500ms]">
            A dedicated space for practical guidance, agricultural learning and technology awareness. Knowledge that grows with every farmer.
          </p>
        </div>
        <LightSweep className="z-1" />
        <Pollen className="z-1" />
        <GrassLayer className="z-1" />
      </header>
      <Wave />

      <section className="px-5 md:px-[5vw] pt-12 pb-30">
        <Reveal className="mb-10 flex flex-wrap items-center gap-3">
          {filters.map(x => (
            <button key={x} onClick={() => setF(x)}
              className={`cursor-pointer rounded-full border-[1.5px] px-5 py-2.5 font-ui text-sm font-bold transition duration-300 ease-soft hover:-translate-y-0.5 ${f === x ? 'border-forest-700 bg-forest-700 text-lime' : 'border-forest-900/20 hover:border-forest-700'}`}>{x}</button>
          ))}
          <span className="ml-auto font-ui text-sm font-bold text-moss">
            <span key={shown.length} className="inline-block animate-rise text-forest-700">{shown.length}</span> {shown.length === 1 ? 'topic' : 'topics'} to explore
          </span>
        </Reveal>

        {shown.length ? (
          <div key={`${f}-${q}`} className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((t, i) => <TopicCard key={t.t} t={t} i={i} />)}
          </div>
        ) : (
          <div className="rounded-md border border-dashed border-forest-900/20 p-16 text-center">
            <span className="inline-block text-5xl"><Icon name="sprout" /></span>
            <p className="mt-4 text-lg text-moss">No topics match “{q}”. Try another word, or ask the OHC team directly.</p>
            <div className="mt-6"><Button href="/connect">Ask the OHC Team</Button></div>
          </div>
        )}

        <Reveal className="mt-12 rounded-md bg-sage-light p-6 text-sm leading-relaxed text-forest-800">
          These introductory resources guide you to the relevant OHC service. Contact the team for crop-specific recommendations, confirmed training dates and available farmer stories.
        </Reveal>
      </section>
      <ClosingCTA />
    </>
  )
}
