import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { dim } from '../data/imageSizes'
import { asset } from '../config/site'
/** Splits text into words so GSAP can reveal them. Add data-split to the parent heading. */
export function Split({ text }) {
  return text.split(' ').map((word, i) => (
    <span className="w" key={i}>
      <span className="wi">{word}{' '}</span>
    </span>
  ))
}

export function Button({ to, href, children, variant = 'primary', magnetic = false, arrow = true, ...rest }) {
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'}`
  const mag = magnetic ? { 'data-magnetic': true } : {}
  const inner = (<>{children}{arrow && <ArrowRight size={16} aria-hidden="true" />}</>)
  if (to) return <Link to={to} className={cls} {...mag} {...rest}>{inner}</Link>
  return <a href={href} className={cls} {...mag} {...rest}>{inner}</a>
}

export function SectionHeading({ eyebrow, title, lead, align = 'left', as: Tag = 'h2' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="eyebrow mb-6" data-reveal>{eyebrow}</p>}
      <Tag data-split className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
        <Split text={title} />
      </Tag>
      {lead && <p className="lead mt-6" data-reveal>{lead}</p>}
    </div>
  )
}

/** Inner-page hero: big title over a darkened photo. */
export function PageHero({ eyebrow, title, lead, img = '/images/company/about-riser-pipes.webp', pos = 'center', opacity = 'opacity-60' }) {
  const image = img.startsWith(import.meta.env.BASE_URL) ? img : asset(img)

  return (
    <header className="theme-dark relative isolate overflow-hidden pt-40 pb-20 sm:pt-52 sm:pb-28">
      <img src={image} alt="" aria-hidden="true" {...dim(img)} className={`absolute inset-0 -z-20 h-full w-full object-cover ${opacity}`} style={{ objectPosition: pos }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/55 to-transparent" />
      <div className="wrap">
        <p className="eyebrow mb-6" data-reveal>{eyebrow}</p>
        <h1 data-split className="font-hero max-w-5xl text-[2.35rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl [overflow-wrap:anywhere]">
          <Split text={title} />
        </h1>
        {lead && <p className="lead mt-8 max-w-2xl" data-reveal>{lead}</p>}
      </div>
    </header>
  )
}

/** Closing call-to-action used on every page. */
export function CtaBand({ title = 'Planning a fire protection project?', text = 'Tell us about your building or plant. We will respond with the right engineering approach.' }) {
  return (
    <section className="theme-dark relative isolate overflow-hidden py-28 sm:py-36">
      <img src={asset('/images/company/contact-engineer.webp')} alt="" aria-hidden="true" loading="lazy" {...dim('/images/company/contact-engineer.webp')} className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/75 to-charcoal/90" />
      <div className="wrap text-center">
        <p className="eyebrow mb-6 justify-center" data-reveal>Start a project</p>
        <h2 data-split className="font-hero mx-auto max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl"><Split text={title} /></h2>
        <p className="lead mx-auto mt-6 max-w-xl" data-reveal>{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4" data-reveal>
          <Button to="/contact/" magnetic>Discuss your project</Button>
          <Button to="/services/" variant="ghost">Explore services</Button>
        </div>
      </div>
    </section>
  )
}

/** Small note used wherever a visual is illustrative rather than a real project. */
export function IllustrativeNote({ children = 'Visuals are labelled “Company profile” (from the company profile) or “Illustrative”. None is a photograph of a completed project.' }) {
  return <p className="mt-3 text-xs tracking-wide text-silver/70">{children}</p>
}
