import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scans `root` for data attributes and wires up scroll animations.
 * Pages only need to add attributes — no per-page animation code:
 *
 *   data-split            heading whose words are wrapped by <Split/>  -> word reveal
 *   data-reveal           fade + rise
 *   data-stagger          children rise one after another
 *   data-clip             image clip-path reveal (left -> right)
 *   data-parallax="0.15"  vertical parallax (desktop only)
 *   data-timeline         engineering timeline (progress line + step reveal)
 *   data-count="9"        count-up number
 *   data-magnetic         magnetic hover (desktop pointer only)
 *
 * Returns a gsap.context so the caller can revert() on route change.
 */
export function initReveals(root) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return null

  const mm = gsap.matchMedia()
  const ctx = gsap.context(() => {
    const trig = (el, extra = {}) => ({ trigger: el, start: 'top 86%', toggleActions: 'play none none none', ...extra })

    root.querySelectorAll('[data-split]').forEach((el) => {
      const words = el.querySelectorAll('.wi')
      gsap.from(words, { yPercent: 115, duration: 1, ease: 'power4.out', stagger: 0.045, scrollTrigger: trig(el) })
    })

    root.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, { autoAlpha: 0, y: 36, duration: 1, ease: 'power3.out', scrollTrigger: trig(el) })
    })

    root.querySelectorAll('[data-stagger]').forEach((el) => {
      gsap.from(el.children, { autoAlpha: 0, y: 48, duration: 0.9, ease: 'power3.out', stagger: 0.09, scrollTrigger: trig(el, { start: 'top 88%' }) })
    })

    root.querySelectorAll('[data-clip]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: trig(el, { start: 'top 90%' }) })
      const img = el.querySelector('img')
      if (img) gsap.from(img, { scale: 1.25, duration: 1.8, ease: 'power3.out', scrollTrigger: trig(el, { start: 'top 90%' }) })
    })

    root.querySelectorAll('[data-count]').forEach((el) => {
      const end = parseInt(el.dataset.count, 10)
      const o = { v: 0 }
      gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', snap: { v: 1 }, scrollTrigger: trig(el), onUpdate: () => { el.textContent = String(o.v).padStart(2, '0') } })
    })

    // Timeline
    root.querySelectorAll('[data-timeline]').forEach((tl) => {
      const line = tl.querySelector('[data-tl-line]')
      const steps = tl.querySelectorAll('[data-tl-step]')
      if (line) gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 65%', end: 'bottom 70%', scrub: 0.6 } })
      steps.forEach((s) => {
        const dot = s.querySelector('[data-tl-dot]')
        gsap.from(s.querySelector('[data-tl-body]'), { autoAlpha: 0, x: s.dataset.side === 'left' ? -50 : 50, duration: 0.9, ease: 'power3.out', scrollTrigger: trig(s, { start: 'top 82%' }) })
        if (dot) gsap.from(dot, { scale: 0, duration: 0.6, ease: 'back.out(2)', scrollTrigger: trig(s, { start: 'top 80%' }) })
      })
    })

    // Desktop-only enhancements
    mm.add('(min-width: 1024px) and (pointer: fine)', () => {
      root.querySelectorAll('[data-parallax]').forEach((el) => {
        const amt = parseFloat(el.dataset.parallax) || 0.12
        gsap.fromTo(el, { yPercent: -amt * 100 }, { yPercent: amt * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      const cleanups = []
      root.querySelectorAll('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
        const move = (e) => {
          const r = el.getBoundingClientRect()
          xTo((e.clientX - (r.left + r.width / 2)) * 0.25)
          yTo((e.clientY - (r.top + r.height / 2)) * 0.35)
        }
        const leave = () => { xTo(0); yTo(0) }
        el.addEventListener('mousemove', move)
        el.addEventListener('mouseleave', leave)
        cleanups.push(() => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) })
      })
      return () => cleanups.forEach((c) => c())
    })
  }, root)

  return { revert: () => { mm.revert(); ctx.revert() } }
}

export { gsap, ScrollTrigger }
