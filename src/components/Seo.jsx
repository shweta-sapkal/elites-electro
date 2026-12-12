import { Head } from 'vite-react-ssg'
import { SITE } from '../config/site'

export default function Seo({ title, description, path = '/' }) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | Fire Protection Engineering`
  const desc = description || SITE.description
  const url = `${SITE.url}${path}`
  const og = `${SITE.url}${SITE.ogImage}`
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {SITE.url && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {SITE.url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={og} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
