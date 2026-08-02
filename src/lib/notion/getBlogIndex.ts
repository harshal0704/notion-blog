import { Sema } from 'async-sema'
import getTableData from './getTableData'
import { getPostPreview } from './getPostPreview'
import { readFile, writeFile } from '../fs-helpers'
import { BLOG_INDEX_ID, BLOG_INDEX_CACHE } from './server-constants'
import { notionFetch, transformBlock } from './rpc'

export default async function getBlogIndex(previews = true) {
  let postsTable: any = null
  const useCache = process.env.USE_CACHE === 'true'
  const cacheFile = `${BLOG_INDEX_CACHE}${previews ? '_previews' : ''}`

  if (useCache) {
    try {
      postsTable = JSON.parse(await readFile(cacheFile, 'utf8'))
    } catch (_) {
      /* not fatal */
    }
  }

  if (!postsTable) {
    try {
      // Get all children of the blog index page
      const childrenData = await notionFetch(
        `/blocks/${BLOG_INDEX_ID}/children`
      )

      // Find the database (collection_view) block
      const tableBlock = (childrenData.results || []).find(
        (block: any) =>
          block.type === 'child_database' || block.type === 'table'
      )

      if (!tableBlock) {
        throw new Error('No database found on blog index page')
      }

      // Get the database details for schema
      const dbData = await notionFetch(`/databases/${tableBlock.id}`)

      // Create a mock collection block with the info getTableData needs
      const mockCollectionBlock = {
        value: {
          id: tableBlock.id,
          collection_id: tableBlock.id,
          view_ids: [tableBlock.id],
          type:
            tableBlock.type === 'child_database' ? 'collection_view' : 'table',
        },
      }

      postsTable = await getTableData(mockCollectionBlock, true)
    } catch (err) {
      console.warn(
        `Failed to load Notion posts, have you run the create-table script?`,
        err
      )
      return {}
    }

    // only get 10 most recent post's previews
    const postsKeys = Object.keys(postsTable).splice(0, 10)

    const sema = new Sema(3, { capacity: postsKeys.length })

    if (previews) {
      await Promise.all(
        postsKeys
          .sort((a, b) => {
            const postA = postsTable[a]
            const postB = postsTable[b]
            const timeA = postA.Date
            const timeB = postB.Date
            return Math.sign(timeB - timeA)
          })
          .map(async (postKey) => {
            await sema.acquire()
            const post = postsTable[postKey]
            post.preview = post.id
              ? await getPostPreview(postsTable[postKey].id)
              : []
            sema.release()
          })
      )
    }

    if (useCache) {
      writeFile(cacheFile, JSON.stringify(postsTable), 'utf8').catch(() => {})
    }
  }

  return postsTable
}
