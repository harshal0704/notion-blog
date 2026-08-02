const fetch = require('node-fetch')
const {
  BLOG_INDEX_ID: pageId,
  NOTION_TOKEN,
  NOTION_API_ENDPOINT,
} = require('./server-constants')

const headers = {
  Authorization: `Bearer ${NOTION_TOKEN}`,
  'Content-Type': 'application/json',
  'Notion-Version': '2022-06-28',
}

async function main() {
  console.log('Creating database on page:', pageId)

  const dbRes = await fetch(`${NOTION_API_ENDPOINT}/databases`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      parent: { type: 'page_id', page_id: pageId },
      title: [{ type: 'text', text: { content: 'Posts' } }],
      properties: {
        Page: { title: {} },
        Slug: { rich_text: {} },
        Published: { checkbox: {} },
        Date: { date: {} },
        Authors: { people: {} },
      },
    }),
  })

  if (!dbRes.ok) {
    const err = await dbRes.text()
    throw new Error(`Failed to create database: ${dbRes.status} ${err}`)
  }

  const db = await dbRes.json()
  console.log('Database created:', db.id)

  const pages = [
    { title: 'Draft Post', slug: 'draft-post', published: false },
    { title: 'First Post', slug: 'first-post', published: true },
    { title: 'Second Post', slug: 'second-post', published: true },
  ]

  for (const p of pages) {
    const pageRes = await fetch(`${NOTION_API_ENDPOINT}/pages`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        parent: { database_id: db.id },
        properties: {
          Page: { title: [{ text: { content: p.title } }] },
          Slug: { rich_text: [{ text: { content: p.slug } }] },
          Published: { checkbox: p.published },
          Date: { date: { start: new Date().toISOString() } },
        },
      }),
    })

    if (!pageRes.ok) {
      const err = await pageRes.text()
      throw new Error(
        `Failed to create page "${p.title}": ${pageRes.status} ${err}`
      )
    }
    console.log('Created page:', p.title)
  }

  console.log('Done! Database ID:', db.id)
  console.log(
    'Your BLOG_INDEX_ID should be the page ID this database was created on:'
  )
}

module.exports = main
