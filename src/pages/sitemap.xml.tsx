import { GetServerSideProps } from 'next'
import getBlogIndex from '../lib/notion/getBlogIndex'

const SITE_URL = 'https://logs.harshal.pro'

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const postsTable = await getBlogIndex()

  const posts = Object.keys(postsTable)
    .filter((slug) => postsTable[slug].Published === 'Yes')
    .map((slug) => {
      const post = postsTable[slug]
      return {
        slug,
        date: post.Date
          ? new Date(post.Date).toISOString()
          : new Date().toISOString(),
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE_URL}/contact</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  ${posts
    .map(
      (post) => `  <url>
    <loc>${SITE_URL}/blog/${post.slug}</loc>
    <lastmod>${post.date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`
    )
    .join('\n')}
</urlset>`

  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate')
  res.write(sitemap)
  res.end()

  return { props: {} }
}

export default function Sitemap() {
  return null
}
