import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { NAV, SITE } from '../config/site'
import { Button } from './ui'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { setOpen(false); setDd(false) }, [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [open])

  const linkCls = ({ isActive }) =>
    `relative py-2 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-ember ${isActive ? 'text-ember' : 'text-warm/90'}`

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'glass py-2' : 'py-5'}`}>
        <div className="wrap flex items-center justify-between gap-6">
          <Link to="/" aria-label={`${SITE.name} — home`} className="shrink-0">
            <img src={SITE.logo} alt={SITE.name} width="564" height="432" className="h-14 w-auto rounded-sm bg-white px-1.5 py-0.5 sm:h-16" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDd(true)}
                  onMouseLeave={() => setDd(false)}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDd(false) }}
                >
                  <button
                    type="button"
                    aria-expanded={dd}
                    aria-haspopup="true"
                    onClick={() => setDd((v) => !v)}
                    className="flex items-center gap-1.5 py-2 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-warm/90 transition-colors hover:text-ember"
                  >
                    {item.label}
                    <ChevronDown size={14} className={`transition-transform ${dd ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <AnimatePresence>
                    {dd && (
                      <motion.ul
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2 }}
                        className="glass absolute left-1/2 top-full mt-3 w-64 -translate-x-1/2 list-none p-2"
                      >
                        {item.children.map((c) => (
                          <li key={c.to}>
                            <NavLink to={c.to} className={({ isActive }) => `block px-4 py-3 text-sm transition-colors hover:bg-white/5 hover:text-ember ${isActive ? 'text-ember' : 'text-warm'}`}>
                              {c.label}
                            </NavLink>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkCls}>{item.label}</NavLink>
              ),
            )}
          </nav>

          <div className="hidden lg:block">
            <Button to="/contact/" arrow={false} style={{ padding: '.8rem 1.25rem' }}>Get a quote</Button>
          </div>

          <button
            type="button"
            className="glass grid h-11 w-11 place-items-center lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[45] overflow-y-auto bg-charcoal pt-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="wrap flex flex-col gap-1 pb-16">
              {NAV.flatMap((i) => (i.children ? [{ label: 'Expertise', heading: true }, ...i.children] : [i])).map((i, idx) =>
                i.heading ? (
                  <p key={idx} className="eyebrow mt-6 mb-2">{i.label}</p>
                ) : (
                  <motion.div key={i.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * idx }}>
                    <NavLink to={i.to} end={i.to === '/'} className={({ isActive }) => `block border-b border-white/10 py-4 font-heading text-2xl font-semibold ${isActive ? 'text-ember' : 'text-warm'}`}>
                      {i.label}
                    </NavLink>
                  </motion.div>
                ),
              )}
              <div className="mt-8"><Button to="/contact/">Discuss your project</Button></div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
