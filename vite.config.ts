import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { profile } from './src/data/profile.ts'

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Builds search and social metadata from src/data/profile.ts so it never drifts
 * from the site: canonical + Open Graph/Twitter tags, Person structured data,
 * a no-JavaScript fallback, robots.txt and sitemap.xml.
 */
function seo(): Plugin {
  const url = profile.siteUrl.replace(/\/$/, '')
  const title = `${profile.name} — ${profile.role}`
  const description = `${profile.name} — ${profile.role} with ${profile.stats[0].value} years of experience in architecture, engineering leadership, cloud modernization and intelligent automation.`
  const image = `${url}/og-image.jpg`
  const current = profile.career[0]
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: current.role,
    url,
    image,
    worksFor: { '@type': 'Organization', name: current.company },
    address: { '@type': 'PostalAddress', addressCountry: 'US' },
    sameAs: [profile.linkedin, profile.github].filter(Boolean),
    knowsAbout: profile.technologyGroups.filter(group => group.title !== 'Research & learning').flatMap(group => group.tags),
    alumniOf: profile.education.map(e => ({ '@type': 'EducationalOrganization', name: e.place })),
  }
  const head = [
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:url" content="${url}/" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(profile.tagline)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${profile.name}, ${profile.role} — the personal motor park portfolio`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(profile.tagline)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
  const noscript = `<noscript>
      <main style="max-width:720px;margin:40px auto;padding:0 20px;font:16px/1.6 system-ui,sans-serif">
        <h1>${esc(profile.name)} — ${esc(profile.role)}</h1>
        <p>${esc(profile.tagline)}</p>
        <h2>${esc(profile.aboutHeading)}</h2>
        ${profile.about.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
        <h2>Career journey</h2>
        ${profile.career.map(job => `<h3>${esc(job.company)} — ${esc(job.role)} (${esc(job.period)})</h3><p>${esc(job.chapter)}</p><ul>${job.points.map(point => `<li>${esc(point)}</li>`).join('')}</ul>`).join('')}
        <h3>T-Mobile engineering domains</h3>
        ${profile.telecomDomains.map(domain => `<h4>${esc(domain.name)}</h4><ul>${domain.platforms.map(p => `<li>${p.url ? `<a href="${esc(p.url)}">${esc(p.name)}</a>` : esc(p.name)} — ${esc(p.description)}</li>`).join('')}</ul>`).join('')}
        <h2>Architecture and technical expertise</h2>
        <ul>${profile.whatIDo.map(entry => `<li><strong>${esc(entry.title)}</strong> — ${esc(entry.body)}</li>`).join('')}</ul>
        <ul>${profile.technologyGroups.map(group => `<li>${esc(group.title)}: ${esc(group.tags.join(', '))}</li>`).join('')}</ul>
        <h2>Engineering leadership</h2>
        <p>${esc(profile.leadershipIntro)}</p>
        <ul>${profile.leadership.map(entry => `<li><strong>${esc(entry.title)}</strong> — ${esc(entry.body)}</li>`).join('')}</ul>
        <ol>${profile.leadershipFramework.map(step => `<li>${esc(step.title)}: ${esc(step.body)}</li>`).join('')}</ol>
        <p>${esc(profile.leadershipStatement)}</p>
        <h2>Innovation and research</h2>
        <ul>${profile.products.map(p => `<li><strong>${p.url ? `<a href="${esc(p.url)}">${esc(p.title)}</a>` : esc(p.title)}</strong> — ${esc(p.body)} (${esc(p.status)})</li>`).join('')}</ul>
        <h2>Enterprise case studies</h2>
        <ul>${profile.work.map(w => `<li><strong>${esc(w.title)}</strong> (${esc(w.org)}): ${esc(w.body)} ${esc(w.decision)} ${esc(w.outcome)}${w.url ? ` <a href="${esc(w.url)}">Public platform</a>` : ''}</li>`).join('')}</ul>
        <h2>${esc(profile.futureHeading)}</h2>
        <p>${esc(profile.future)}</p><p>${esc(profile.visionStatement)}</p>
        <ul>${profile.researchAreas.map(area => `<li>${esc(area.title)} — ${esc(area.status)}</li>`).join('')}</ul>
        <ol>${profile.roadmap.map(step => `<li>${esc(step.title)}: ${esc(step.body)}</li>`).join('')}</ol>
        <p>${esc(profile.personalStatement)}</p>
        <h2>Education</h2>
        <ul>${profile.education.map(e => `<li>${esc(e.degree)} — ${esc(e.place)}, ${esc(e.country)}</li>`).join('')}</ul>
        <p>Continuous learning: ${esc(profile.learning.join(', '))}</p>
        <h2>${esc(profile.contactHeading)}</h2>
        <p>${esc(profile.contact)}</p>
        <p><a href="${esc(profile.linkedin)}">LinkedIn</a> · <a href="${esc(profile.github)}">GitHub</a></p>
        <p>${esc(profile.resumeNote)}</p>
      </main>
    </noscript>`
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      return html
        .replace(/<title>.*<\/title>/, `<title>${esc(title)}</title>`)
        .replace('<!-- seo -->', head)
        .replace('<!-- noscript -->', noscript)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`,
      })
      const today = new Date().toISOString().slice(0, 10)
      const pages = ['/', '/profile']
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
          .map((path) => `  <url><loc>${url}${path}</loc><lastmod>${today}</lastmod></url>`)
          .join('\n')}\n</urlset>\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seo()],
  server: { allowedHosts: ['terminal.local'] },
})
