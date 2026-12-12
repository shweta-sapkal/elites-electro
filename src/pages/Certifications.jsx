import { Award, FileText } from 'lucide-react'
import Seo from '../components/Seo'
import { CtaBand, PageHero } from '../components/ui'
import { Placeholder } from '../components/blocks'
import { CERTS } from '../data/content'
import { asset } from '../config/site'

export default function Certifications() {
  return (
    <>
      <Seo title="Certifications & Memberships" path="/certifications/" description="FSAI accredited professional, FM Global and FSAI sprinkler loss-prevention workshop, and individual FSAI membership." />
      <PageHero eyebrow="Certifications" title="Professional credentials & memberships." lead="Our commitment to professional excellence, industry standards and continuous learning."img={asset('/images/company/certificate-stamp.webp')} opacity="opacity-60" />
      <section className="section blueprint theme-light">
        <div className="wrap space-y-6">
          {CERTS.map((c, i) => (
            <article key={c.title} data-reveal className="hairline relative grid overflow-hidden bg-graphite lg:grid-cols-12">
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-fire to-ember" aria-hidden="true" />
              <div className="p-8 pl-10 sm:p-12 sm:pl-14 lg:col-span-7">
                <div className="flex items-center gap-4"><Award className="text-ember" size={32} aria-hidden="true" /><span className="font-hero text-5xl font-extrabold text-white/10">{String(i + 1).padStart(2, '0')}</span></div>
                <h2 className="mt-4 text-3xl font-bold leading-tight">{c.title}</h2>
                <p className="mt-2 text-ember">{c.org}</p>
                <p className="lead mt-5">{c.text}</p>
                {c.number ? (
                  <p className="mt-6 inline-flex items-center gap-3 border border-white/15 bg-charcoal px-4 py-3 font-mono text-sm"><FileText size={16} className="text-fire" aria-hidden="true" />Certificate No. {c.number}</p>
                ) : (<p className="mt-6 text-xs text-silver/50">Membership number — to be supplied by the company if it is to be shown.</p>)}
              </div>
              <Placeholder className="m-6 min-h-56 lg:col-span-5 lg:m-8">Original certificate scan — to be added to /public/certificates/</Placeholder>
            </article>
          ))}
          <p className="pt-4 text-xs text-silver/55">Credentials are shown as stated in the company profile. Certificate numbers are copied exactly from the profile and should be checked against the originals before publishing.</p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
