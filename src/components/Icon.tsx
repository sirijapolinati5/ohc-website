import type { SVGProps } from 'react'

/**
 * OHC line-icon set. 24×24 grid, 1.6 stroke, round caps — drawn to match the
 * Sora type. Icons inherit `currentColor` and size with font-size (1em).
 */
const paths: Record<string, React.ReactNode> = {
  'arrow-right': <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></>,
  'arrow-left': <><path d="M20 12H5" /><path d="m11 6-6 6 6 6" /></>,
  'arrow-up': <><path d="M12 20V5" /><path d="m6 11 6-6 6 6" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  upload: <><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></>,
  'arrow-up-right': <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
  close: <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h10" /></>,
  sparkle: <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" />,

  // nature & crops
  leaf: <><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" /><path d="M5 19 13 11" /></>,
  sprout: <><path d="M12 21v-9" /><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6Z" /><path d="M12 10c0-3.5 2.5-6 7-6 0 4-2.5 6-7 6Z" /><path d="M7 21h10" /></>,
  wheat: <><path d="M12 22V8" /><path d="M12 8c-2.2 0-3.5-1.6-3.5-3.8C10.7 4.2 12 5.8 12 8Zm0 0c2.2 0 3.5-1.6 3.5-3.8C13.3 4.2 12 5.8 12 8Z" /><path d="M12 13c-2.4 0-4-1.6-4-3.8 2.4 0 4 1.6 4 3.8Zm0 0c2.4 0 4-1.6 4-3.8-2.4 0-4 1.6-4 3.8Z" /><path d="M12 18c-2.4 0-4-1.6-4-3.8 2.4 0 4 1.6 4 3.8Zm0 0c2.4 0 4-1.6 4-3.8-2.4 0-4 1.6-4 3.8Z" /></>,
  tree: <><path d="M12 22v-6" /><path d="M12 16c-4.4 0-7-2.6-7-6a7 7 0 0 1 14 0c0 3.4-2.6 6-7 6Z" /><path d="m12 13-2.5-2.5M12 11l2-2" /></>,
  drop: <><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" /><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></>,
  recycle: <><path d="M7 19H4.5a1.5 1.5 0 0 1-1.3-2.3L6 12" /><path d="m4.5 13.5 1.6-1.6 2 .6" /><path d="M14 19h5.5a1.5 1.5 0 0 0 1.3-2.3L18 12" /><path d="m12 21-2-2 2-2" /><path d="M9 7.5 11 4a1.5 1.5 0 0 1 2.6 0L16.5 9" /><path d="m17.8 7.2-.9 2.1-2.2-.2" /></>,
  apple: <><path d="M12 7c-1.4-1.2-3-1.5-4.5-1-2.5.9-3.5 4-2.5 7.5S8 20 10 20c.9 0 1.3-.4 2-.4s1.1.4 2 .4c2 0 4-3 5-6.5s0-6.6-2.5-7.5C15 5.5 13.4 5.8 12 7Z" /><path d="M12 7c0-2 1-3.5 3-4" /></>,
  bug: <><rect x="8" y="7" width="8" height="12" rx="4" /><path d="M12 7v12M9 4.5 10.5 7M15 4.5 13.5 7M8 11H4M8 15H4.5M16 11h4M16 15h3.5" /></>,
  fish: <><path d="M3 12c3-4.5 8-6 12-4l5-3v14l-5-3c-4 2-9 .5-12-4Z" /><circle cx="8" cy="11" r=".6" fill="currentColor" /></>,

  // science
  flask: <><path d="M9 3h6" /><path d="M10 3v6L4.6 18.2A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.8L14 9V3" /><path d="M7 15h10" /></>,
  microscope: <><path d="M6 21h12" /><path d="M9 18h6" /><path d="M14 18a5 5 0 0 0 3-8" /><path d="m9 3 4 2-3 6-4-2Z" /><path d="m8 10-1 2" /></>,
  microbe: <><circle cx="12" cy="12" r="5" /><circle cx="10.5" cy="11" r="1" /><circle cx="13.5" cy="13.5" r=".8" /><path d="M12 7V4M12 20v-3M7 12H4M20 12h-3M8.5 8.5 6.3 6.3M17.7 17.7l-2.2-2.2M15.5 8.5l2.2-2.2M6.3 17.7l2.2-2.2" /></>,
  dna: <><path d="M7 3c0 6 10 6 10 12 0 3-2 5-2 6" /><path d="M17 3c0 6-10 6-10 12 0 3 2 5 2 6" /><path d="M8.5 7h7M8.5 17h7M10 12h4" /></>,
  sack: <><path d="M8 7h8" /><path d="M9 3h6l-1 4h-4Z" /><path d="M8 7c-3 2.5-4 6-3.5 9.5A4 4 0 0 0 8.5 20h7a4 4 0 0 0 4-3.5C20 13 19 9.5 16 7" /><path d="M10 13h4" /></>,

  // tech
  drone: <><rect x="9" y="10" width="6" height="4" rx="1" /><path d="M9 11 6 8M15 11l3-3M9 13l-3 3M15 13l3 3" /><path d="M3 8h6M15 8h6M3 16h6M15 16h6" /></>,
  satellite: <><path d="m8 12 4 4" /><rect x="9" y="7.5" width="6" height="9" rx="1" transform="rotate(-45 12 12)" /><path d="m3.5 8.5 3-3 3 3-3 3ZM14.5 19.5l3-3 3 3-3 3Z" /><path d="M18 3a3 3 0 0 1 3 3" /></>,
  sensor: <><circle cx="12" cy="17" r="1.5" /><path d="M8.5 13.5a5 5 0 0 1 7 0" /><path d="M5.5 10.5a9.2 9.2 0 0 1 13 0" /><path d="M12 18.5V21" /></>,
  phone: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>,
  tractor: <><circle cx="7" cy="17" r="3" /><circle cx="18" cy="18" r="2" /><path d="M10 17h6M4.5 14V7h6l1.5 5h6.5l1.5 3v3" /><path d="M14 12V8h3" /></>,
  chart: <><path d="M4 4v16h16" /><path d="m7 15 4-4 3 3 5-6" /><path d="M15 8h4v4" /></>,

  // business & people
  basket: <><path d="M3 10h18l-2 10H5Z" /><path d="m8 10 3-6M16 10l-3-6" /><path d="M9 14v3M12 14v3M15 14v3" /></>,
  store: <><path d="M4 10v10h16V10" /><path d="M3 10 5 4h14l2 6c0 1.5-1.3 2.5-3 2.5s-3-1-3-2.5c0 1.5-1.3 2.5-3 2.5s-3-1-3-2.5c0 1.5-1.3 2.5-3 2.5s-3-1-3-2.5Z" /><path d="M10 20v-5h4v5" /></>,
  handshake: <><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2" /><path d="m14 16 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.5-3.5" /><path d="M2 11 6 7l3 1 3-2 3 1 3-1 4 4-3 3" /><path d="m12 6-3.5 3.5a1.5 1.5 0 0 0 2 2.2L13 9.5l4 4" /><path d="m5 13 4.5 4.5a1.4 1.4 0 0 0 2-2" /></>,
  farmer: <><circle cx="12" cy="9" r="3.5" /><path d="M5 7.5h14" /><path d="M7.5 7.5C8 4.5 9.8 3 12 3s4 1.5 4.5 4.5" /><path d="M5 21c.7-4 3.4-6.5 7-6.5s6.3 2.5 7 6.5" /></>,
  tag: <><path d="M3 12V4h8l10 10-8 8Z" /><circle cx="7.5" cy="8.5" r="1.5" /></>,
  megaphone: <><path d="M4 10v4h3l8 5V5L7 10Z" /><path d="M7 14l1.5 6H11l-1-5" /><path d="M18 9a4 4 0 0 1 0 6" /></>,
  award: <><circle cx="12" cy="9" r="6" /><path d="m9 14.5-1.5 7L12 19l4.5 2.5L15 14.5" /><path d="m12 6 1 2 2 .3-1.5 1.4.4 2.1L12 10.8l-1.9 1 .4-2.1L9 8.3l2-.3Z" /></>,
  certificate: <><path d="M5 3h14v12H5Z" /><path d="M8 7h8M8 10h5" /><circle cx="15" cy="15.5" r="2.5" /><path d="m13.5 17.5-1 4 2.5-1.2 2.5 1.2-1-4" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 7 8.5-7" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  map: <><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20Z" /><path d="M9 4v13.5M15 6.5V20" /></>,
  pin: <><path d="M12 21s7-6 7-11.5A7 7 0 0 0 5 9.5C5 15 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  box: <><path d="m3 7.5 9-4.5 9 4.5v9L12 21l-9-4.5Z" /><path d="m3 7.5 9 4.5 9-4.5M12 12v9" /><path d="m7.5 5.2 9 4.6" /></>,
  notebook: <><rect x="5" y="3" width="14" height="18" rx="1.5" /><path d="M9 3v18M12 8h4M12 12h4" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="M8 14h2M14 14h2M8 17h2" /></>,
  advice: <><path d="M4 5h16v11H9l-5 4Z" /><path d="M8.5 9.5h7M8.5 12.5h4" /></>,
  shield: <><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  coins: <><ellipse cx="9" cy="7" rx="5.5" ry="2.5" /><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7" /><path d="M9.5 15.4c.9.4 2.1.6 3.5.6 3 0 5.5-1.1 5.5-2.5v-4" /><path d="M14.5 11.3c2.3.3 4 1.2 4 2.2v4c0 1.4-2.5 2.5-5.5 2.5S7.5 18.9 7.5 17.5v-2" /></>,
  cap: <><path d="m2 9 10-5 10 5-10 5Z" /><path d="M6 11v5c2 2 10 2 12 0v-5" /><path d="M22 9v6" /></>,
  star: <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8Z" />,
  bowl: <><path d="M3 11h18a9 9 0 0 1-18 0Z" /><path d="M8 11c0-3 1.5-5 4-6M12 11c.5-2.5 2-4 4.5-4.5" /><path d="M9 20h6" /></>,
}

export type IconName = keyof typeof paths

export function Icon({ name, className = '', strokeWidth = 1.6, ...rest }: { name: string; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`inline-block flex-none ${className}`} {...rest}>
      {paths[name] ?? paths.sparkle}
    </svg>
  )
}

/** OHC brand mark: leaf inside a circle. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="20" className="fill-forest-700" />
      <path d="M12 28c0-9.5 6-15.5 16-16.5 0 10.5-6 16.5-15.2 16.5" className="fill-lime/90" />
      <path d="M12 28 22 18" className="stroke-forest-900" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M16.5 23.5h4M19 20.5V17" className="stroke-forest-900" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  )
}
