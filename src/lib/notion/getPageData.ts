import { notionFetch, values, transformBlock } from './rpc'

export default async function getPageData(pageId: string) {
  try {
    const allBlocks: any[] = []
    let cursor: string | undefined = undefined

    // Fetch all blocks recursively
    do {
      const path = `/blocks/${pageId}/children${
        cursor ? `?start_cursor=${cursor}` : ''
      }`
      const data = await notionFetch(path)

      for (const block of data.results || []) {
        allBlocks.push(transformBlock(block))

        // Fetch child blocks if has_children
        if (block.has_children) {
          const children = await fetchChildBlocks(block.id)
          allBlocks.push(...children)
        }
      }

      cursor = data.has_more ? data.next_cursor : undefined
    } while (cursor)

    // Remove the first 3 blocks if they are page/editor/collection_view (matching original behavior)
    if (allBlocks[0] && allBlocks[0].value.content) {
      allBlocks.splice(0, 3)
    }

    return { blocks: allBlocks }
  } catch (err) {
    console.error(`Failed to load pageData for ${pageId}`, err)
    return { blocks: [] }
  }
}

async function fetchChildBlocks(blockId: string): Promise<any[]> {
  const blocks: any[] = []
  let cursor: string | undefined = undefined

  do {
    const path = `/blocks/${blockId}/children${
      cursor ? `?start_cursor=${cursor}` : ''
    }`
    const data = await notionFetch(path)

    for (const block of data.results || []) {
      blocks.push(transformBlock(block))

      if (block.has_children) {
        const children = await fetchChildBlocks(block.id)
        blocks.push(...children)
      }
    }

    cursor = data.has_more ? data.next_cursor : undefined
  } while (cursor)

  return blocks
}

export async function loadPageChunk({
  pageId,
  limit = 30,
  cursor = { stack: [] },
  chunkNumber = 0,
  verticalColumns = false,
}: any) {
  return getPageData(pageId)
}
