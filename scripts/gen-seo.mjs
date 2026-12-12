// Generates public/sitemap.xml and public/robots.txt from VITE_SITE_URL (set in .env).
// The final domain is not decided yet: while VITE_SITE_URL is empty, no sitemap is written
// (sitemap URLs must be absolute) and robots.txt carries no Sitemap line.
import { writeFileSync, existsSync, rmSync } from 'node:fs'
const url = (process.env.VITE_SITE_URL || '').replace(/\/$/, '')
const routes = ['/', '/about/', '/services/', '/industries/', '/engineering-process/', '/design-technology/', '/codes-standards/', '/clients-projects/', '/certifications/', '/contact/', '/privacy-policy/']
if (url) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${url}${r}</loc></url>`).join('\n')}\n</urlset>\n`
  writeFileSync('public/sitemap.xml', sitemap)
  writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`)
  console.log('SEO files generated for', url)
} else {
  if (existsSync('public/sitemap.xml')) rmSync('public/sitemap.xml')
  writeFileSync('public/robots.txt', 'User-agent: *\nAllow: /\n')
  console.log('VITE_SITE_URL not set: robots.txt written without sitemap; set it in .env once the domain is final.')
}
