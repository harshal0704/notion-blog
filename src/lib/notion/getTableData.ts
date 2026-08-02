import Slugger from 'github-slugger'
import { getDatabase, queryDatabase } from './queryCollection'
import { normalizeSlug } from '../blog-helpers'
import { richTextToInternal, transformPageProperties } from './rpc'

export default async function loadTable(collectionBlock: any, isPosts = false) {
  const slugger = new Slugger()

  const { value } = collectionBlock
  let table: any = {}

  // Get the database schema
  const db = await getDatabase(value.collection_id)
  const schema = db.properties || {}

  // Query all pages in the database
  const pages = await queryDatabase(value.collection_id)

  for (const page of pages.results || []) {
    const row: any = {}
    const props = page.properties || {}

    // Get the page ID for content
    if (page.object === 'page') {
      row.id = page.id
    }

    // Map each schema property to the row
    for (const [key, prop] of Object.entries(schema) as any) {
      const pageProp = props[key]

      if (!pageProp) {
        row[key] = null
        continue
      }

      const { type } = pageProp

      switch (type) {
        case 'title':
          row[key] = pageProp.title?.[0]?.plain_text || null
          break
        case 'rich_text':
          row[key] = pageProp.rich_text?.[0]?.plain_text || null
          break
        case 'number':
          row[key] = pageProp.number
          break
        case 'select':
          row[key] = pageProp.select?.name || null
          break
        case 'multi_select':
          row[key] = pageProp.multi_select?.map((s: any) => s.name) || []
          break
        case 'date': {
          if (pageProp.date?.start) {
            const startDate = new Date(pageProp.date.start).getTime()
            row[key] = startDate
          } else {
            row[key] = null
          }
          break
        }
        case 'checkbox':
          row[key] = pageProp.checkbox ? 'Yes' : 'No'
          break
        case 'url':
          row[key] = pageProp.url
          break
        case 'email':
          row[key] = pageProp.email
          break
        case 'phone_number':
          row[key] = pageProp.phone_number
          break
        case 'people':
          row[key] = pageProp.people?.map((p: any) => p.id) || []
          break
        case 'relation':
          row[key] = pageProp.relation?.map((r: any) => r.id) || []
          break
        case 'rollup':
          row[key] = pageProp.rollup
          break
        case 'formula':
          row[key] = pageProp.formula
          break
        case 'status':
          row[key] = pageProp.status?.name || null
          break
        case 'created_time':
          row[key] = new Date(pageProp.created_time).getTime()
          break
        case 'last_edited_time':
          row[key] = new Date(pageProp.last_edited_time).getTime()
          break
        case 'created_by':
          row[key] = pageProp.created_by?.id
          break
        case 'last_edited_by':
          row[key] = pageProp.last_edited_by?.id
          break
        default:
          row[key] = pageProp[type]
          break
      }
    }

    // auto-generate slug from title
    row.Slug = normalizeSlug(row.Slug || slugger.slug(row.Page || ''))

    const key = row.Slug
    if (isPosts && !key) continue

    if (key) {
      table[key] = row
    } else {
      if (!Array.isArray(table)) table = []
      table.push(row)
    }
  }
  return table
}
