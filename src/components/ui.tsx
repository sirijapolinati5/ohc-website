import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from '../hooks'
import { Icon } from './Icon'

const localImages = import.meta.glob<string>('../assets/images/*.jpg', { eager: true, import: 'default' })

/** Resolves a photo id to its bundled local image (src/assets/images/<id>.jpg). `w` is kept for API compatibility. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const img = (id: string, _w?: number) => {
  const src = localImages[`../assets/images/${id}.jpg`]
  if (!src && import.meta.env.DEV) console.warn(`Missing local image: ${id}`)
  return src ?? ''
}

type BtnVariant = 'dark' | 'lime' | 'ghost'
const variants: Record<BtnVariant, string> = {
  dark: 'bg-forest-700 text-cream',
  lime: 'bg-lime text-forest-900',
  ghost: 'border-[1.5px] border-cream text-cream',
}

export function Button({ children, variant = 'dark', arrow = true, href = '#', className = '' }:
  { children: ReactNode; variant?: BtnVariant; arrow?: boolean; href?: string; className?: string }) {
  return (
    <Link to={href}
      className={`btn-shine group relative inline-flex shrink-0 items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full px-6.5 py-3.5 font-ui text-sm font-bold transition duration-300 ease-soft hover:-translate-y-0.75 hover:shadow-[0_14px_30px_oklch(0.235_0.047_159/.38)] ${variants[variant]} ${className}`}>
      {children}
      {arrow && <span className="transition-transform duration-300 ease-soft group-hover:translate-x-1.25"><Icon name="arrow-right" /></span>}
    </Link>
  )
}

export function Eyebrow({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 font-ui text-xs font-extrabold tracking-[.3em] ${light ? 'text-lime' : 'text-forest-700'} ${center ? 'justify-center' : ''}`}>
      <span className={`eyebrow-line h-0.5 w-9 ${light ? 'bg-lime' : 'bg-forest-700'}`} />
      {children}
    </div>
  )
}

/** Wraps children and adds the reveal animation when scrolled into view. */
export function Reveal({ children, from = 'up', className = '', delay = 0, as: Tag = 'div' }:
  { children: ReactNode; from?: 'up' | 'left' | 'right'; className?: string; delay?: number; as?: 'div' | 'a' }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const cls = { up: 'reveal', left: 'reveal-l', right: 'reveal-r' }[from]
  return (
    <Tag ref={ref as never} href={Tag === 'a' ? '#' : undefined}
      className={`${cls} ${inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

/** Splits text into words that rise one after another when a parent gets `.is-in`. */
export function SplitWords({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="split-word"><span style={{ ['--i' as string]: start + i }}>{w}</span></span>{' '}
        </span>
      ))}
    </>
  )
}

export function SectionHead({ eyebrow, title, accent, lead, light = false }:
  { eyebrow: string; title: string; accent: string; lead?: string; light?: boolean }) {
  return (
    <Reveal className="mb-8 md:mb-10 max-w-180">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className="my-4.5 font-serif text-[clamp(26px,3.2vw,44px)] leading-[1.05]">
        <SplitWords text={title} />{' '}
        <em className={light ? 'text-lime' : 'text-forest-700'}><SplitWords text={accent} start={title.split(' ').length} /></em>
      </h2>
      {lead && <p className={`text-lg leading-relaxed ${light ? 'text-sage' : 'text-moss'}`}>{lead}</p>}
    </Reveal>
  )
}

/** Infinite horizontal ticker. `sep` adds a sparkle icon (or the named icon) between items. */
export function Marquee({ items, className = '', itemClass = '', sep }: { items: string[]; className?: string; itemClass?: string; sep?: boolean | string }) {
  const icon = typeof sep === 'string' ? sep : 'sparkle'
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="inline-flex animate-marquee">
        {[...items, ...items].map((t, i) => (
          <span key={i} className={`inline-flex items-center ${itemClass}`}>
            {t}{sep && <Icon name={icon} className="text-[.7em] text-current opacity-60" />}
          </span>
        ))}
      </div>
    </div>
  )
}
