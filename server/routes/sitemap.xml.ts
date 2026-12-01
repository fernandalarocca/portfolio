import { projectsData } from '~/data/projects'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const baseUrl = (config.public.siteUrl || 'https://fernandalarocca.vercel.app').replace(/\/$/, '')
  const lastMod = new Date().toISOString().split('T')[0]

  const routes = [
    { pt: '/', en: '/en-US', priority: '1.0' },
    ...projectsData.map((project) => ({
      pt: `/projetos/${project.slug}`,
      en: `/en-US/projetos/${project.slug}`,
      priority: '0.8'
    }))
  ]

  const urlNodes = routes
    .flatMap((route) => [
      `  <url>
    <loc>${baseUrl}${route.pt}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route.priority}</priority>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${baseUrl}${route.pt}" />
    <xhtml:link rel="alternate" hreflang="en-US" href="${baseUrl}${route.en}" />
  </url>`,
      `  <url>
    <loc>${baseUrl}${route.en}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route.priority}</priority>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${baseUrl}${route.pt}" />
    <xhtml:link rel="alternate" hreflang="en-US" href="${baseUrl}${route.en}" />
  </url>`
    ])
    .join('\n')

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes}
</urlset>`
})
