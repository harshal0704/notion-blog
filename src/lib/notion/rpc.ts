import fetch, { Response } from 'node-fetch'
import { NOTION_TOKEN, NOTION_API_ENDPOINT } from './server-constants'

const NOTION_VERSION = '2022-06-28'

export async function notionFetch(
  path: string,
  options: { method?: string; body?: any } = {}
) {
  if (!NOTION_TOKEN) {
    throw new Error('NOTION_TOKEN is not set in env')
  }
  const res = await fetch(`${NOTION_API_ENDPOINT}${path}`, {
    method: options.method || 'GET',
    headers: {
      Authorization: `Bearer ${NOTION_TOKEN}`,
      'Content-Type': 'application/json',
      'Notion-Version': NOTION_VERSION,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (res.ok) {
    return res.json()
  } else {
    throw new Error(await getError(res))
  }
}

export async function getError(res: Response) {
  return `Notion API error (${res.status}) \n${await getBodyOrNull(res)}`
}

export function getBodyOrNull(res: Response) {
  try {
    return res.text()
  } catch (err) {
    return null
  }
}

export function values(obj: any) {
  const vals: any = []
  Object.keys(obj).forEach((key) => {
    vals.push(obj[key])
  })
  return vals
}

// Transform official API rich_text to internal format
// Internal: [["text", [["b"], ["i"], ["a", "url"]]]]
// Official: [{ type: "text", text: { content: "text" }, annotations: { bold: true }, href: "url" }]
export function richTextToInternal(richText: any[]): any[] {
  if (!richText || !Array.isArray(richText)) return []
  return richText.map((item) => {
    const text = item.plain_text || item.text?.content || ''
    const annotations = item.annotations || {}
    const tags: any[] = []

    if (annotations.bold) tags.push(['b'])
    if (annotations.italic) tags.push(['i'])
    if (annotations.strikethrough) tags.push(['s'])
    if (annotations.underline) tags.push(['_'])
    if (annotations.code) tags.push(['c'])
    if (item.href) tags.push(['a', item.href])
    if (annotations.color && annotations.color !== 'default') {
      tags.push(['_'])
    }

    return tags.length > 0 ? [text, tags] : [text]
  })
}

// Transform official API block to internal format
export function transformBlock(block: any): any {
  const type = block.type
  const properties: any = {}
  let format: any = {}

  // Extract rich_text content based on block type
  const typeData = block[type] || {}

  if (typeData.rich_text) {
    properties.title = richTextToInternal(typeData.rich_text)
  }

  // Type-specific transformations
  switch (type) {
    case 'paragraph':
      properties.title = properties.title || []
      break
    case 'heading_1':
    case 'heading_2':
    case 'heading_3':
      properties.title = properties.title || []
      break
    case 'bulleted_list_item':
    case 'numbered_list_item':
      properties.title = properties.title || []
      break
    case 'to_do':
      properties.title = properties.title || []
      properties.checked = [typeData.checked ? 'Yes' : 'No']
      break
    case 'toggle':
      properties.title = properties.title || []
      break
    case 'code':
      properties.title = properties.title || []
      properties.language = [typeData.language || 'Plain Text']
      break
    case 'quote':
      properties.title = properties.title || []
      break
    case 'callout':
      properties.title = properties.title || []
      format.page_icon =
        typeData.icon?.emoji || typeData.icon?.external?.url || ''
      break
    case 'equation':
      properties.title = [[typeData.expression || '']]
      break
    case 'image':
      format.display_source = typeData.external?.url || typeData.file?.url || ''
      format.block_width = typeData.image?.width || null
      format.block_height = typeData.image?.height || null
      if (typeData.file?.url) {
        format.file_ids = [block.id]
      }
      break
    case 'video':
      format.display_source = typeData.external?.url || typeData.file?.url || ''
      if (typeData.file?.url) {
        format.file_ids = [block.id]
      }
      break
    case 'embed':
      format.display_source = typeData.url || ''
      break
    case 'bookmark':
      properties.link = [[typeData.url || '']]
      properties.title = [
        [typeData.caption?.[0]?.plain_text || typeData.url || ''],
      ]
      properties.description = [[typeData.caption?.[1]?.plain_text || '']]
      format.bookmark_icon = `https://www.google.com/s2/favicons?domain=${
        new URL(typeData.url || 'https://example.com').hostname
      }&sz=128`
      format.bookmark_cover = ''
      break
    case 'divider':
      break
    case 'table_of_contents':
      break
    case 'breadcrumb':
      break
    case 'column_list':
    case 'column':
      break
    case 'synced_block':
      break
    case 'child_page':
      properties.title = [[typeData.title || '']]
      break
    case 'child_database':
      properties.title = [[typeData.title || '']]
      break
    case 'table':
      break
    case 'table_row':
      properties.title = (typeData.cells || []).map((cell: any[]) =>
        richTextToInternal(cell)
      )
      break
    default:
      break
  }

  return {
    value: {
      id: block.id,
      type: mapBlockType(type),
      properties,
      format,
      parent_id: block.parent?.page_id || block.parent?.block_id || '',
      content: block.has_children ? [] : undefined,
      created_time: block.created_time,
      last_edited_time: block.last_edited_time,
      file_ids: format.file_ids,
    },
  }
}

// Map official API block types to internal types
function mapBlockType(type: string): string {
  const typeMap: Record<string, string> = {
    paragraph: 'text',
    heading_1: 'header',
    heading_2: 'sub_header',
    heading_3: 'sub_sub_header',
    bulleted_list_item: 'bulleted_list',
    numbered_list_item: 'numbered_list',
    to_do: 'to_do',
    toggle: 'toggle',
    code: 'code',
    quote: 'quote',
    callout: 'callout',
    equation: 'equation',
    image: 'image',
    video: 'video',
    embed: 'embed',
    bookmark: 'bookmark',
    divider: 'divider',
    table_of_contents: 'table_of_contents',
    breadcrumb: 'breadcrumb',
    column_list: 'column_list',
    column: 'column',
    synced_block: 'synced_block',
    child_page: 'page',
    child_database: 'collection_view',
    table: 'table',
    table_row: 'table_row',
  }
  return typeMap[type] || type
}

// Transform official API page properties to internal format
export function transformPageProperties(props: any): any {
  const result: any = {}

  for (const [key, prop] of Object.entries(props) as any) {
    const { type } = prop

    switch (type) {
      case 'title':
        result[key] = richTextToInternal(prop.title)
        break
      case 'rich_text':
        result[key] = richTextToInternal(prop.rich_text)
        break
      case 'number':
        result[key] = prop.number
        break
      case 'select':
        result[key] = prop.select?.name || null
        break
      case 'multi_select':
        result[key] = prop.multi_select?.map((s: any) => s.name) || []
        break
      case 'date':
        if (prop.date?.start) {
          const startDate = new Date(prop.date.start).getTime()
          result[key] = startDate
        } else {
          result[key] = null
        }
        break
      case 'checkbox':
        result[key] = prop.checkbox ? 'Yes' : 'No'
        break
      case 'url':
        result[key] = prop.url
        break
      case 'email':
        result[key] = prop.email
        break
      case 'phone_number':
        result[key] = prop.phone_number
        break
      case 'people':
        result[key] = prop.people?.map((p: any) => p.id) || []
        break
      case 'relation':
        result[key] = prop.relation?.map((r: any) => r.id) || []
        break
      case 'rollup':
        result[key] = prop.rollup
        break
      case 'formula':
        result[key] = prop.formula
        break
      case 'status':
        result[key] = prop.status?.name || null
        break
      case 'files':
        result[key] =
          prop.files?.map((f: any) => f.external?.url || f.file?.url) || []
        break
      case 'created_time':
        result[key] = new Date(prop.created_time).getTime()
        break
      case 'last_edited_time':
        result[key] = new Date(prop.last_edited_time).getTime()
        break
      case 'created_by':
        result[key] = prop.created_by?.id
        break
      case 'last_edited_by':
        result[key] = prop.last_edited_by?.id
        break
      case 'unique_id':
        result[key] = prop.unique_id
        break
      default:
        result[key] = prop[type]
        break
    }
  }

  return result
}

// Transform a full page response to internal block format
export function transformPageToBlock(page: any): any {
  const props = transformPageProperties(page.properties || {})

  return {
    value: {
      id: page.id,
      type: 'page',
      properties: props,
      format: {},
      parent_id: page.parent?.page_id || page.parent?.block_id || '',
      content: undefined,
      created_time: page.created_time,
      last_edited_time: page.last_edited_time,
    },
  }
}
