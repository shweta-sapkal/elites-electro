import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import { Button, CtaBand, IllustrativeNote, PageHero } from '../components/ui'
import { dim } from '../data/imageSizes'
import { Marquee, MarqueeServiceCard, Tag } from '../components/blocks'
import { SERVICES } from '../data/content'

export default function Services() {
  return (
    <>
      <Seo title="Fire Protection Engineering Services" path="/services/" description="Fire pump rooms, hydrant systems, automatic sprinklers, detection and alarm, HVWS & MVWS, foam, gas suppression, hydraulic calculations and shop drawings." />
      <PageHero eyebrow="Services" title="Comprehensive fire protection engineering." lead="End-to-end engineering services for fire protection and detection systems that support safety, compliance and peace of mind." img="/images/company/hero-sprinkler.webp" />

      <section className="overflow-hidden pb-6 pt-4" aria-label="Services showcase">
        <Marquee duration={85} label="Engineering services">
          {SERVICES.map((s, i) => (<MarqueeServiceCard key={s.id} s={s} i={i} />))}
        </Marquee>
      </section>

      <nav aria-label="Service index" className="sticky top-[4.75rem] z-30 mt-10 hidden border-y border-white/10 bg-charcoal/90 backdrop-blur lg:block">
        <ul className="wrap m-0 flex list-none gap-6 overflow-x-auto p-0 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-silver/70 [scrollbar-width:none]">
          {SERVICES.map((s, i) => (<li key={s.id} className="shrink-0"><a href={`#${s.id}`} className="hover:text-ember">{String(i + 1).padStart(2, '0')} {s.title}</a></li>))}
        </ul>
      </nav>

      <div className="wrap space-y-24 py-24 sm:space-y-32 sm:py-32">
        {SERVICES.map((s, i) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-40 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}>
              <div data-clip className="relative aspect-[3/2] overflow-hidden bg-graphite">
                <img src={s.img} alt={`${s.title} — ${s.source === 'profile' ? 'company profile visual' : 'illustrative visual'}`} loading="lazy" {...dim(s.img)} className="h-full w-full object-cover" />
                <Tag source={s.source} />
                <span className="font-hero absolute bottom-3 left-5 text-7xl font-extrabold text-white/85">{String(i + 1).padStart(2, '0')}</span>
              </div>
            </div>
            <div className="lg:col-span-6" data-stagger>
              <p className="eyebrow">Service {String(i + 1).padStart(2, '0')}</p>
              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">{s.title}</h2>
              <p className="eyebrow mt-8 mb-3" style={{ fontSize: '.65rem' }}>Engineering scope</p>
              <p className="lead">{s.body}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow mb-3" style={{ fontSize: '.65rem' }}>Key deliverables</p>
                  <ul className="m-0 list-none space-y-2.5 p-0">{s.deliverables.map((a) => (<li key={a} className="flex items-start gap-3 text-sm text-silver/85"><Check size={16} className="mt-0.5 shrink-0 text-fire" aria-hidden="true" />{a}</li>))}</ul>
                </div>
                <div>
                  <p className="eyebrow mb-3" style={{ fontSize: '.65rem' }}>Relevant applications</p>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{s.applications.map((a) => (<li key={a} className="border border-white/15 px-2.5 py-1 text-xs text-silver/85">{a}</li>))}</ul>
                </div>
              </div>
              <div className="mt-9"><Button to={`/contact/?service=${encodeURIComponent(s.title)}`}>Enquire about this service</Button></div>
            </div>
          </section>
        ))}
        <IllustrativeNote>Images labelled “Company profile” are taken from the company profile; the rest are original illustrations created for this website. None is a photograph of the company’s completed projects.</IllustrativeNote>
      </div>
      <CtaBand />
    </>
  )
}
