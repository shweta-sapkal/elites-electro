import Seo from '../components/Seo'
import { CtaBand, PageHero, SectionHeading } from '../components/ui'
import { StandardCard } from '../components/Cards'
import { STANDARDS } from '../data/content'

export default function Standards() {
  const india = STANDARDS.filter((s) => s.group === 'india')
  const intl = STANDARDS.filter((s) => s.group === 'international')
  return (
    <>
      <Seo title="Codes & Standards" path="/codes-standards/" description="Fire protection designs referenced to NBC, applicable IS codes, NFPA and FM Global standards." />
      <PageHero eyebrow="Codes & standards" title="Engineering excellence. Code compliant. Life safe." lead="Designs are prepared with reference to applicable national and international codes and recognised industry practice." img="/images/technology/profile-codes-standards.webp" opacity="opacity-60" />

      <section className="section blueprint theme-light">
        <div className="wrap">
          <SectionHeading eyebrow="Indian standards" title="National Building Code and Indian Standards." />
          <div data-stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {india.map((s, i) => (<StandardCard key={s.code} s={s} i={i} />))}
          </div>
        </div>
      </section>

      <section className="section theme-dark">
        <div className="wrap">
          <SectionHeading eyebrow="International standards" title="Global practice and property-loss prevention." />
          <div data-stagger className="mt-14 grid gap-5 md:grid-cols-2">
            {intl.map((s, i) => (<StandardCard key={s.code} s={s} i={india.length + i} />))}
          </div>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-silver/60">
            Codes are referenced during design. Requirements for any project depend on the occupancy, the edition of each code in force and the local authority, and approval is determined for each project individually. Listing a code here does not state certification or approval by any body.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
