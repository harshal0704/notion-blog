import { notionFetch, transformBlock } from './rpc'

const nonPreviewTypes = new Set([
  'editor',
  'page',
  'collection_view',
  'child_database',
])

export async function getPostPreview(pageId: string) {
  let blocks: any[] = []
  let dividerIndex = 0

  try {
    // Get first few blocks of the page
    const data = await notionFetch(`/blocks/${pageId}/children`)
    blocks = (data.results || []).map((block: any) => transformBlock(block))

    for (let i = 0; i < blocks.length; i++) {
      if (blocks[i].value.type === 'divider') {
        dividerIndex = i
        break
      }
    }

    blocks = blocks
      .splice(0, dividerIndex)
      .filter(
        ({ value: { type, properties } }: any) =>
          !nonPreviewTypes.has(type) && properties && properties.title
      )
      .map((block: any) => block.value.properties.title)

    return blocks
  } catch (err) {
    console.error(`Failed to load preview for page ${pageId}`, err)
    return []
  }
}
