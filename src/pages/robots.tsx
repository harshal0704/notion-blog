import { GetServerSideProps } from 'next'

const SITE_URL = 'https://logs.harshal.pro'

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml`

  res.setHeader('Content-Type', 'text/plain')
  res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate')
  res.write(robots)
  res.end()

  return { props: {} }
}

export default function Robots() {
  return null
}
