import Seo from '../components/Seo'
import { CtaBand, IllustrativeNote, PageHero } from '../components/ui'
import { IndustryCard } from '../components/Cards'
import { INDUSTRIES } from '../data/content'
import { asset } from '../config/site'

export default function Industries() {
  return (
    <>
      <Seo title="Industries We Serve" path="/industries/" description="Fire protection engineering for manufacturing plants, warehouses, commercial buildings, residential projects, hospitals, educational institutions, data centers and hotels." />
      <PageHero eyebrow="Industries" title="Fire protection across diverse sectors." lead="Different buildings carry different risks. We match the engineering approach to the occupancy and the hazard."img={asset('/images/services/profile-sprinkler-hall.webp')} opacity="opacity-60" />
      <section className="section theme-light">
        <div className="wrap">
          <div data-stagger className="grid gap-5 pt-6 md:grid-cols-2">
            {INDUSTRIES.map((d, i) => (<IndustryCard key={d.id} d={d} i={i} detailed />))}
          </div>
          <IllustrativeNote>Industry photographs are taken from the company profile and are not photographs of completed projects. “Relevant systems” are general indications for each sector; the actual scope for any project is set by risk assessment and the applicable codes.</IllustrativeNote>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
