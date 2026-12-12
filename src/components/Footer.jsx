import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT, NAV, SITE, mapsLink } from '../config/site'

const PAGES = [
  ['Home', '/'], ['About Us', '/about/'], ['Services', '/services/'], ['Industries', '/industries/'], ['Engineering Process', '/engineering-process/'],
  ['Design & Technology', '/design-technology/'], ['Codes & Standards', '/codes-standards/'], ['Clients & Projects', '/clients-projects/'],
  ['Certifications', '/certifications/'], ['Contact', '/contact/'],
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 theme-dark">
      <div className="wrap grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img src={SITE.logo} alt={SITE.name} width="564" height="432" loading="lazy" className="h-16 w-auto rounded-sm bg-white px-2 py-1" />
          <p className="mt-6 max-w-xs font-heading text-lg leading-snug text-warm">Engineering Safety.<br /><span className="text-fire">Protecting Lives.</span></p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-silver/65">{SITE.tagline}.</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h3 className="eyebrow mb-6">Explore</h3>
          <ul className="grid list-none grid-cols-1 gap-3 p-0 text-sm text-silver/80 sm:grid-cols-2 lg:grid-cols-1">
            {PAGES.map(([l, t]) => (<li key={t}><Link to={t} className="transition-colors hover:text-ember">{l}</Link></li>))}
          </ul>
        </nav>

        <div className="lg:col-span-5">
          <h3 className="eyebrow mb-6">Contact</h3>
          <div className="grid gap-8 sm:grid-cols-2">
            {CONTACT.offices.map((o) => (
              <address key={o.type} className="not-italic text-sm leading-relaxed text-silver/75">
                <p className="mb-2 flex items-center gap-2 font-heading font-semibold text-warm"><MapPin size={15} className="text-fire" aria-hidden="true" />{o.type} — {o.city}</p>
                {o.lines.map((l) => (<span key={l} className="block">{l}</span>))}
                <a href={mapsLink(o.mapQuery)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-ember hover:underline">View on map</a>
              </address>
            ))}
          </div>
          <ul className="mt-8 list-none space-y-3 p-0 text-sm text-silver/80">
            {CONTACT.phones.map((p) => (<li key={p.tel} className="flex items-center gap-3"><Phone size={15} className="text-fire" aria-hidden="true" /><a href={`tel:${p.tel}`} className="hover:text-ember">{p.display}</a></li>))}
            {CONTACT.emails.map((e) => (<li key={e} className="flex items-center gap-3"><Mail size={15} className="text-fire" aria-hidden="true" /><a href={`mailto:${e}`} className="break-all hover:text-ember">{e}</a></li>))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-silver/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name} All rights reserved.</p>
          <p>Images are illustrative engineering visuals unless stated otherwise. <Link to="/privacy-policy/" className="underline hover:text-ember">Privacy policy</Link></p>
        </div>
      </div>
    </footer>
  )
}
