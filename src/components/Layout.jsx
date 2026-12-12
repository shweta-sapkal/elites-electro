import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import { startSmoothScroll } from '../animations/smooth'
import { initReveals, ScrollTrigger } from '../animations/reveal'
import { waLink } from '../config/site'

function ScrollProgress() {
  const bar = useRef(null)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"><div ref={bar} className="h-full origin-left bg-gradient-to-r from-fire to-ember" style={{ transform: 'scaleX(0)' }} /></div>
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  const main = useRef(null)
  const smooth = useRef(null)

  // One scroll engine for the whole site.
  useEffect(() => {
    smooth.current = startSmoothScroll()
    return () => smooth.current?.destroy()
  }, [])

  // On every route change: jump to top, then wire up that page's animations.
  useLayoutEffect(() => {
    if (smooth.current?.lenis) smooth.current.lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)

    let handle = null
    const id = requestAnimationFrame(() => {
      if (main.current) handle = initReveals(main.current)
      ScrollTrigger.refresh()
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) { if (smooth.current?.lenis) smooth.current.lenis.scrollTo(el, { offset: -120, immediate: true }); else el.scrollIntoView() }
      }
    })
    return () => { cancelAnimationFrame(id); handle?.revert() }
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-fire focus:px-4 focus:py-2">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main" ref={main} key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle size={24} aria-hidden="true" />
      </a>
    </>
  )
}
