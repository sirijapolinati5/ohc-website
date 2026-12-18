import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Icon, LogoMark } from './Icon'
import { Button, Marquee } from './ui'

export const links: [string, string][] = [
  ['Home', '/'], ['For Farmers', '/farmers'], ['For Partners', '/partners'], ['Our Solutions', '/services'],
  ['Beyond Organic', '/beyond-organic'], ['Knowledge Centre', '/knowledge'], ['About OHC', '/about'],
]

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <nav className={`fixed inset-x-0 top-0 z-50 flex animate-drop-in items-center justify-between border-b px-5 transition-all duration-500 ease-soft md:px-[5vw] ${open ? 'border-transparent bg-forest-900 py-4 text-cream backdrop-blur-xl md:py-5' : scrolled ? 'border-forest-900/10 bg-cream/90 py-3 text-forest-900 shadow-[0_8px_30px_oklch(0.235_0.047_159/.08)] backdrop-blur-xl' : 'border-transparent bg-transparent py-4 text-white md:py-5'}`}>
        <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="OHC home">
          <LogoMark className={`transition-all duration-500 ease-soft group-hover:rotate-[-12deg] ${scrolled ? 'size-9' : 'size-10'}`} />
          <span className="shrink-0 whitespace-nowrap">
            <b className="block font-serif text-2xl leading-none font-normal md:text-[28px]">OHC.</b>
            <small className={`font-ui text-[9px] font-bold tracking-[.25em] transition-colors duration-300 ${scrolled ? 'text-moss' : open ? 'text-sage' : 'text-white/80'}`}>PLANT TO PLANET</small>
          </span>
        </Link>

        <div className="hidden items-center gap-1 font-ui text-[12.5px] font-semibold lg:flex xl:text-[13.5px]">
          {links.map(([l, to]) => {
            const on = pathname === to
            return (
              <Link key={l} to={to} className={`group/nav relative rounded-full px-2.5 py-2 whitespace-nowrap xl:px-3.5 transition-colors duration-300 ${scrolled ? (on ? 'text-forest-700' : 'text-forest-900/75 hover:bg-sage-light/60 hover:text-forest-900') : (on ? 'text-white' : 'text-white/80 hover:bg-white/10 hover:text-white')}`}>
                {l}
                <span className={`absolute right-3 bottom-0.5 left-3 h-0.5 origin-left rounded-full transition-transform duration-500 ease-soft ${scrolled ? 'bg-forest-700' : 'bg-white'} ${on ? 'scale-x-100' : 'scale-x-0'}`} />
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex"><Button href="/connect">Let’s Connect</Button></span>
          <button onClick={() => setOpen(o => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
            className="relative grid size-11 cursor-pointer place-items-center rounded-full bg-forest-900 text-xl text-cream transition hover:bg-forest-700 lg:hidden">
            <Icon name="menu" className={`absolute transition duration-300 ${open ? 'scale-50 rotate-90 opacity-0' : ''}`} />
            <Icon name="close" className={`absolute transition duration-300 ${open ? '' : 'scale-50 -rotate-90 opacity-0'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile / tablet menu */}
      <div className={`fixed inset-0 z-40 bg-forest-900 text-cream transition-[clip-path] duration-700 ease-soft lg:hidden ${open ? '[clip-path:circle(150%_at_calc(100%-44px)_60px)]' : 'pointer-events-none [clip-path:circle(0%_at_calc(100%-44px)_60px)]'}`}>
        <div className="flex h-full flex-col overflow-y-auto px-6 pt-32 pb-10 sm:px-[8vw]">
          <ul className="grid gap-1">
            {links.map(([l, to], i) => (
              <li key={l} className={`transition-all duration-500 ease-soft ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
                style={{ transitionDelay: open ? `${200 + i * 60}ms` : '0ms' }}>
                <Link to={to} className={`group flex items-center justify-between border-b border-sage/15 py-4 font-serif text-[clamp(20px,5vw,44px)] leading-none ${pathname === to ? 'text-lime' : ''}`}>
                  {l}
                  <Icon name="arrow-right" className="text-2xl text-sage transition-transform duration-300 group-hover:translate-x-1 group-hover:text-lime" />
                </Link>
              </li>
            ))}
          </ul>
          <div className={`mt-auto flex flex-col gap-5 pt-10 transition-all delay-700 duration-500 sm:flex-row sm:items-center sm:justify-between ${open ? 'opacity-100' : 'opacity-0'}`}>
            <span className="flex items-center gap-2 text-sage"><Icon name="pin" className="text-lime" /> Proddatur, Andhra Pradesh</span>
            <Button href="/connect" variant="lime" className="self-start sm:self-auto">Let’s Connect</Button>
          </div>
        </div>
      </div>
    </>
  )
}
