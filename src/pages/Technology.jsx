import * as Icons from 'lucide-react'
import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import { CtaBand, PageHero } from '../components/ui'
import { Placeholder, Tag } from '../components/blocks'
import { TECH } from '../data/content'
import { dim } from '../data/imageSizes'

const CAPS = [
  ['Fire protection system design', 'Layouts and system concepts for each discipline.'],
  ['Engineering drawings', 'Layouts, schematics, details and shop drawings.'],
  ['Technical coordination', '3D coordination and clash detection with other services.'],
]

export default function Technology() {
  return (
    <>
      <Seo title="Design & Technology" path="/design-technology/" description="AutoCAD drafting, hydraulic calculations and Revit 3D modelling — the engineering tools behind our fire protection designs." />
      <PageHero eyebrow="Design & technology" title="Engineered on precise tools." lead="Advanced design tools and engineering expertise to deliver accurate, efficient and reliable solutions." img="/images/technology/autocad-illustration.webp" opacity="opacity-60" />

      {TECH.map((t, i) => {
        const Icon = Icons[t.icon] || Icons.Box
        const flip = i % 2 === 1
        return (
          <section key={t.id} id={t.id} className={`section relative overflow-hidden ${i % 2 ? 'theme-dark' : 'blueprint theme-light'}`}>
            <div className="wrap grid items-center gap-14 lg:grid-cols-12">
              <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                <div data-clip className="relative overflow-hidden hairline"><img src={t.img} alt={`${t.title} — ${t.source === 'profile' ? 'company profile visual' : 'illustrative visual'}`} loading="lazy" {...dim(t.img)} className="aspect-[3/2] w-full object-cover" /><Tag source={t.source} /></div>
                <Placeholder className="mt-4 min-h-24">{t.placeholder}</Placeholder>
              </div>
              <div className="lg:col-span-5" data-stagger>
                <span className="font-hero text-7xl font-extrabold text-white/10">{String(i + 1).padStart(2, '0')}</span>
                <Icon className="mt-2 text-ember" size={34} aria-hidden="true" />
                <h2 className="mt-4 text-4xl font-bold sm:text-5xl">{t.title}</h2>
                <p className="eyebrow mt-4">{t.tag}</p>
                <p className="lead mt-6">{t.text}</p>
                <ul className="mt-7 m-0 list-none space-y-3 p-0">
                  {t.points.map((p) => (<li key={p} className="flex items-center gap-3 text-sm text-silver/85"><Check size={16} className="shrink-0 text-fire" aria-hidden="true" />{p}</li>))}
                </ul>
              </div>
            </div>
          </section>
        )
      })}

      <section className="section theme-light">
        <div className="wrap">
          <p className="eyebrow" data-reveal>Capability summary</p>
          <div data-stagger className="mt-8 grid gap-px bg-white/10 md:grid-cols-3">
            {CAPS.map(([t, d], i) => (<div key={t} className="bg-charcoal p-9"><span className="font-heading text-sm tracking-[0.2em] text-fire">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-3 text-sm text-silver/70">{d}</p></div>))}
          </div>
          <p className="mt-6 text-xs text-silver/55">The Revit view is from the company profile; the AutoCAD and hydraulic visuals are illustrations. Real drawing screenshots, calculation reports and model views will replace the placeholders when supplied by the company.</p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
