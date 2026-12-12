import { useSearchParams } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Seo from '../components/Seo'
import { PageHero, SectionHeading } from '../components/ui'
import { Faq } from '../components/blocks'
import ContactForm from '../components/ContactForm'
import { CONTACT, FORM, mapsLink, waLink, asset } from '../config/site'
import { FAQ } from '../data/content'

export default function Contact() {
  const [params] = useSearchParams()
  const preset = params.get('service') || undefined

  return (
    <>
      <Seo title="Contact Us" path="/contact/" description="Discuss your fire protection project with Elites Electro Engineers Pvt. Ltd. — offices in Pune and Sangli, Maharashtra." />
      <PageHero eyebrow="Contact us" title="Let’s build safer buildings together." lead="Engineering reliable fire protection solutions. Tell us about your project and we will get back to you." img="/images/company/contact-engineer.webp" opacity="opacity-60" />

      <section className="section blueprint theme-light">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5" data-stagger>
            <div className="hairline bg-graphite p-7">
              <p className="font-hero text-2xl font-bold">{CONTACT.person.name}</p>
              <p className="mt-1 text-sm text-ember">{CONTACT.person.role}</p>
              <ul className="mt-6 m-0 list-none space-y-3 p-0 text-sm">
                {CONTACT.phones.map((p) => (<li key={p.tel} className="flex items-center gap-3"><Phone size={16} className="text-fire" aria-hidden="true" /><a href={`tel:${p.tel}`} className="hover:text-ember">{p.display}</a></li>))}
                {CONTACT.emails.map((e) => (<li key={e} className="flex items-center gap-3"><Mail size={16} className="text-fire" aria-hidden="true" /><a href={`mailto:${e}`} className="break-all hover:text-ember">{e}</a></li>))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
                <a href={`mailto:${CONTACT.primaryEmail}`} className="btn btn-ghost"><Mail size={16} aria-hidden="true" /> Email us</a>
              </div>
            </div>
            {CONTACT.offices.map((o) => (
              <address key={o.type} className="hairline block bg-graphite p-7 not-italic">
                <p className="eyebrow mb-4">{o.type} · {o.city}</p>
                <p className="flex gap-3 text-sm leading-relaxed text-silver/80"><MapPin size={16} className="mt-1 shrink-0 text-fire" aria-hidden="true" /><span>{o.lines.map((l) => (<span key={l} className="block">{l}</span>))}</span></p>
                <a href={mapsLink(o.mapQuery)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-ember hover:underline">Open {o.city} in Google Maps</a>
              </address>
            ))}
          </div>
          <div className="lg:col-span-7" data-reveal>
            <ContactForm presetSystem={preset} />
            {import.meta.env.DEV && (
              <p className="mt-4 border border-ember/40 bg-ember/10 p-4 text-xs text-silver/85">
                Developer note: form delivery is {FORM.formspreeId ? 'configured with Formspree.' : 'NOT configured yet (VITE_FORMSPREE_ID is empty) — submissions fall back to opening the visitor’s email app.'}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="wrap grid gap-4 md:grid-cols-2" data-reveal>
          {CONTACT.offices.map((o) => (
            <div key={o.city} className="hairline overflow-hidden">
              <p className="eyebrow bg-graphite px-5 py-3">{o.type} · {o.city}</p>
              <iframe title={`Map — ${o.city} office`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&output=embed`} className="block h-80 w-full border-0 grayscale invert-[.9] contrast-[.9]" />
            </div>
          ))}
        </div>
      </section>

      <section className="section theme-dark">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow="FAQ" title="Questions we are often asked." /></div>
          <div className="lg:col-span-8" data-reveal><Faq items={FAQ} /></div>
        </div>
      </section>
    </>
  )
}
