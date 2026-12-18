import { useEffect, useRef, useState } from 'react'

/** Returns a ref and whether the element has scrolled into view (latches true once). */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect() }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

/** Eased count-up from 0 to target once `start` is true. */
export function useCountUp(target: number, start: boolean, ms = 1600) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!start) return
    let raf = 0, t0 = 0
    const tick = (t: number) => {
      t0 ||= t
      const p = Math.min((t - t0) / ms, 1)
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, start, ms])
  return v
}

/** Vertical parallax offset for an element based on its distance from viewport centre. */
export function useParallax<T extends HTMLElement>(speed = 0.12) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.transform = `translateY(${(r.top - innerHeight / 2) * -speed}px)`
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [speed])
  return ref
}
