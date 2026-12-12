import { Award } from 'lucide-react'
import * as Icons from 'lucide-react'
import Seo from '../components/Seo'
import { Button, CtaBand, IllustrativeNote, SectionHeading, Split } from '../components/ui'
import { IndustryCard } from '../components/Cards'
import { LogoWall, Marquee, MarqueeServiceCard, Tag } from '../components/blocks'
import Timeline from '../components/Timeline'
import { CERTS, CLIENT_LOGOS, DELIVER, INDUSTRIES, SERVICES, STANDARDS, TECH, WHY } from '../data/content'
import { dim } from '../data/imageSizes'
import { SITE, asset } from '../config/site'
function Hero() {
  return (
    <section className="theme-dark relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-charcoal via-charcoal to-[#0f2d5c]" aria-hidden="true" />
      <div className="blueprint-fine absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="absolute -left-40 bottom-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-fire/20 blur-[140px]" aria-hidden="true" />

      <div className="wrap grid items-center gap-10 pb-16 pt-32 sm:pt-36 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-28">
        <div className="lg:col-span-6">
          {/* Original EEE logo, unchanged, on a white plate */}
          <div data-reveal className="mb-8 block w-fit rounded-md bg-white p-3 shadow-2xl shadow-black/30 sm:p-4">
            <img src={SITE.logo} alt={SITE.name} width="564" height="432" fetchPriority="high" className="h-20 w-auto sm:h-28" />
          </div>
          <p className="eyebrow mb-6" data-reveal>Fire Protection Engineering · Pune · Sangli</p>
          <h1 className="font-hero text-[clamp(2.2rem,4.9vw,4.9rem)] font-extrabold leading-[1]">
            <span className="block" data-split><Split text="ENGINEERING SAFETY." /></span>
            <span className="block text-fire" data-split><Split text="PROTECTING LIVES." /></span>
          </h1>
          <p className="lead mt-7 max-w-xl text-base sm:text-lg" data-reveal>Advanced Fire Protection Engineering for Safer Buildings and Industries — design, hydraulic calculations, drawings and execution support.</p>
          <div className="mt-9 flex flex-wrap gap-4" data-reveal>
            <Button to="/services/" magnetic>Explore our expertise</Button>
            <Button to="/contact/" variant="ghost" magnetic>Discuss your project</Button>
          </div>
        </div>

        <div className="relative lg:col-span-6" data-reveal>
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(76svh,44rem)]">
            <div className="hero-shape absolute inset-0 overflow-hidden bg-[#0f2d5c]">
              <img src={asset('/images/company/hero-sprinkler.webp')} alt="Fire sprinkler discharging water in a large warehouse — visual from the company profile" width="636" height="684" fetchPriority="high" className="h-full w-full object-cover object-[50%_20%]" />
            </div>
            <div className="hero-stripe absolute inset-0 bg-fire" aria-hidden="true" />
            <span className="absolute bottom-3 right-3 bg-charcoal/75 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-silver/90 backdrop-blur">Company profile visual</span>
          </div>
        </div>
      </div>
      <div className="h-1.5 bg-gradient-to-r from-fire via-fire to-transparent" aria-hidden="true" />
    </section>
  )
}

/* 1 — why fire safety matters (story opener) */
function WhyFireSafety() {
  return (
    <section className="section blueprint theme-light">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:order-2">
          <div data-clip className="relative aspect-[4/5] overflow-hidden"><img src={asset('/images/company/why-sprinkler-spray.webp')} alt="Sprinklers discharging water below an industrial ceiling — visual from the company profile" loading="lazy" {...dim('/images/company/why-sprinkler-spray.webp')} className="h-full w-full object-cover" /><Tag source="profile" /></div>
        </div>
        <div className="lg:col-span-7 lg:pr-10">
          <SectionHeading eyebrow="Why it matters" title="A fire does not wait for a system to be ready." />
          <div className="mt-8 space-y-5" data-stagger>
            <p className="lead">In the first minutes of a fire, the building’s own protection is all that stands between a hazard and a disaster. Water has to reach the right place, at the right pressure, exactly when it is needed.</p>
            <p className="lead">That is not luck. It is engineering — hazard analysis, calculation, careful drawings and disciplined execution. That is the work Elites Electro Engineers does.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 2 — who we are */
function Intro() {
  const stats = [[SERVICES.length, 'Engineering services'], [INDUSTRIES.length, 'Industry sectors'], [8, 'Process stages'], [CLIENT_LOGOS.length, 'Client organisations listed']]
  return (
    <section className="section theme-soft">
      <div className="wrap grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div data-clip className="relative aspect-[4/5] overflow-hidden"><img src={asset('/images/company/contact-engineer.webp')} alt="Engineer reviewing fire protection drawings beside a pump room — visual from the company profile" loading="lazy" {...dim('/images/company/contact-engineer.webp')} className="h-full w-full object-cover object-[70%_center]" /><Tag source="profile" /></div>
          <IllustrativeNote />
        </div>
        <div className="lg:col-span-7 lg:pl-10">
          <SectionHeading eyebrow="Who we are" title="Fire protection, engineered end to end." />
          <p className="lead mt-8 max-w-2xl" data-reveal>Elites Electro Engineers Pvt. Ltd. is a specialised engineering company delivering fire protection and life safety solutions for industrial, commercial, residential, healthcare and infrastructure projects — covering design, calculations, drawings and execution support.</p>
          <div className="mt-10" data-reveal><Button to="/about/">About the company</Button></div>
        </div>
      </div>
      <div className="wrap mt-20">
        <dl data-stagger className="hairline m-0 grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
          {stats.map(([n, l]) => (
            <div key={l} className="bg-graphite p-7 sm:p-9">
              <dt className="order-2 mt-2 text-xs uppercase tracking-[0.16em] text-silver/65">{l}</dt>
              <dd className="font-hero m-0 text-5xl font-extrabold sm:text-6xl"><span data-count={n} className="text-fire">{String(n).padStart(2, '0')}</span></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* 3 — engineering expertise / what we deliver */
function Deliver() {
  return (
    <section className="section theme-light">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHeading eyebrow="What we deliver" title="From calculation to commissioning." /></div>
        <ol data-stagger className="m-0 list-none p-0 lg:col-span-8">
          {DELIVER.map((d, i) => (
            <li key={d.title} className="group grid grid-cols-[3.5rem_1fr] gap-4 border-t border-white/10 py-7 transition-colors hover:bg-graphite sm:grid-cols-[5rem_1fr_1.2fr]">
              <span className="font-hero text-3xl font-extrabold text-white/20 transition-colors group-hover:text-fire">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-xl font-bold">{d.title}</h3>
              <p className="col-start-2 text-sm leading-relaxed text-silver/70 sm:col-start-3">{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* 4 — services marquee */
function Services() {
  return (
    <section className="section overflow-hidden theme-dark">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Services" title="Nine disciplines. One engineering partner." />
          <div data-reveal><Button to="/services/" variant="ghost">All services</Button></div>
        </div>
      </div>
      <div className="mt-16" data-reveal>
        <Marquee duration={80} label="Engineering services">
          {SERVICES.map((s, i) => (<MarqueeServiceCard key={s.id} s={s} i={i} />))}
        </Marquee>
      </div>
      <div className="wrap"><IllustrativeNote>Pump room, hydrant and sprinkler visuals are from the company profile; the other service visuals are original illustrations. None is a photograph of a completed project.</IllustrativeNote></div>
    </section>
  )
}

/* 5 — industries, asymmetrical */
function Industries() {
  return (
    <section className="section theme-light">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Sectors" title="Built for the buildings that cannot afford a fire." />
          <div data-reveal><Button to="/industries/" variant="ghost">All industries</Button></div>
        </div>
        <div data-stagger className="mt-16 grid gap-5 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((d, i) => (<IndustryCard key={d.id} d={d} i={i} />))}
        </div>
      </div>
    </section>
  )
}

/* 6 — process */
function Process() {
  return (
    <section className="section blueprint theme-soft">
      <div className="wrap">
        <SectionHeading eyebrow="Engineering process" title="From first requirement to commissioning support." align="center" lead="A structured eight-stage workflow, from understanding your requirement to supporting execution on site." />
        <div className="mt-20"><Timeline /></div>
        <div className="mt-14 text-center" data-reveal><Button to="/engineering-process/" variant="ghost">See inputs & outputs</Button></div>
      </div>
    </section>
  )
}

/* 7 — technology */
function Technology() {
  return (
    <section className="section theme-dark">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Design & technology" title="Precision tools behind every drawing." />
          <div data-reveal><Button to="/design-technology/" variant="ghost">Technical capability</Button></div>
        </div>
        <div data-stagger className="mt-14 grid gap-5 lg:grid-cols-3">
          {TECH.map((t) => {
            const Icon = Icons[t.icon] || Icons.Box
            return (
              <article key={t.id} className="group hairline relative overflow-hidden bg-graphite">
                <div className="zoom-img relative aspect-[3/2]">
                <img src={t.img} alt={`${t.title} — ${t.source === 'profile' ? 'company profile visual' : 'illustrative visual'}`} loading="lazy" {...dim(t.img)} />
                <Tag source={t.source} /></div>
                <div className="p-7">
                  <Icon className="text-ember" size={26} aria-hidden="true" />
                  <h3 className="mt-4 text-2xl font-bold">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver/85">{t.text}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* 8 — standards */
function Standards() {
  return (
    <section className="section theme-light">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Codes & standards" title="Designed against recognised codes." />
          <div data-reveal><Button to="/codes-standards/" variant="ghost">Standards library</Button></div>
        </div>
        <ul data-stagger className="hairline mt-14 m-0 grid list-none gap-px bg-white/10 p-0 sm:grid-cols-3 lg:grid-cols-9">
          {STANDARDS.map((s) => (
            <li key={s.code} className="group bg-charcoal p-5 transition-colors hover:bg-graphite">
              <p className="font-hero text-xl font-bold transition-colors group-hover:text-fire">{s.code}</p>
              <p className="mt-2 text-xs leading-snug text-silver/60">{s.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 9 — clients: individual logos cropped from the company profile */
function Clients() {
  return (
    <section className="section theme-soft overflow-hidden" aria-labelledby="trusted-heading">
      <div className="wrap">
        <p className="eyebrow mb-6 justify-center" data-reveal>Representative clients</p>
        <h2 id="trusted-heading" data-split className="mx-auto max-w-4xl text-center text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl"><Split text="TRUSTED BY INDUSTRY LEADERS" /></h2>
        <p className="lead mx-auto mt-6 max-w-2xl text-center" data-reveal>Building lasting relationships through quality, safety and reliable engineering solutions.</p>
      </div>
      <div className="mt-14" data-reveal><LogoWall duration={65} rows={2} /></div>
      <div className="wrap mt-10 text-center" data-reveal><Button to="/clients-projects/" variant="ghost">All clients</Button></div>
    </section>
  )
}

/* 10 — credentials */
function Certs() {
  return (
    <section className="section theme-light">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Credentials" title="Professional credentials & memberships." />
          <div data-reveal><Button to="/certifications/" variant="ghost">View credentials</Button></div>
        </div>
        <div data-stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {CERTS.map((c) => (
            <article key={c.title} className="hairline bg-graphite p-8">
              <Award className="text-ember" size={30} aria-hidden="true" />
              <h3 className="mt-6 text-xl font-bold leading-snug">{c.title}</h3>
              <p className="mt-2 text-sm text-ember">{c.org}</p>
              {c.number && <p className="mt-5 inline-block border border-white/15 px-3 py-2 font-mono text-xs text-silver">Certificate No. {c.number}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 11 — why choose Elites */
function WhyElites() {
  return (
    <section className="section theme-dark">
      <div className="wrap">
        <SectionHeading eyebrow="Why Elites" title="Six reasons clients choose us." align="center" />
        <ul data-stagger className="mt-16 m-0 grid list-none gap-px bg-white/10 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <li key={w.title} className="group bg-charcoal p-8 transition-colors hover:bg-graphite sm:p-10">
              <span className="font-hero text-4xl font-extrabold text-fire">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 text-xl font-bold">{w.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver/85">{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 12 — visual gallery */
function Gallery() {
  const items = [
    ['/images/services/profile-pump-room.webp', 'Fire pump room with red pumps and control panel', 'profile', 'lg:col-span-5 lg:row-span-2 aspect-[4/5] lg:aspect-auto'],
    ['/images/company/about-riser-pipes.webp', 'Red fire protection riser pipework and pressure gauges', 'profile', 'lg:col-span-7 aspect-[16/10]'],
    ['/images/technology/profile-bim-model.webp', '3D building model with fire protection pipework', 'profile', 'lg:col-span-4 aspect-[4/3]'],
    ['/images/services/hvws-mvws.webp', 'Water spray system around a transformer', 'illustrative', 'lg:col-span-3 aspect-[4/3]'],
  ]
  return (
    <section className="section theme-light">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Project gallery" title="The systems we design, visualised." />
          <div data-reveal><Button to="/clients-projects/#gallery" variant="ghost">Full gallery</Button></div>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {items.map(([src, alt, source, cls]) => (
            <div key={src} data-clip className={`zoom-img relative overflow-hidden bg-graphite ${cls}`}>
<img src={asset(src)} alt={`${alt} — ${source === 'profile' ? 'company profile visual' : 'illustrative visual'}`} loading="lazy" {...dim(src)} />            <Tag source={source} /></div>
          ))}
        </div>
        <IllustrativeNote>Company profile visuals are taken from the company profile; the rest are original illustrations. Verified project photographs and case studies will be added as they become available.</IllustrativeNote>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <WhyFireSafety />
      <Intro />
      <Deliver />
      <Services />
      <Industries />
      <Process />
      <Technology />
      <Standards />
      <Clients />
      <Certs />
      <WhyElites />
      <Gallery />
      <CtaBand />
    </>
  )
}
