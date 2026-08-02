import { notionFetch } from './rpc'

export default async function queryCollection({
  collectionId,
  collectionViewId,
  loader = {},
  query = {},
}: any) {
  const data = await notionFetch(`/databases/${collectionId}/query`, {
    method: 'POST',
    body: {
      page_size: 100,
    },
  })

  // Transform to match internal format expected by getTableData
  const recordMap: any = {
    block: {},
    collection: {},
  }

  // Add the collection info (schema will be passed separately)
  recordMap.collection[collectionId] = {
    value: {
      id: collectionId,
      schema: {}, // Will be populated from database response
    },
  }

  // Transform each page to internal block format
  for (const page of data.results || []) {
    recordMap.block[page.id] = {
      value: {
        id: page.id,
        type: 'page',
        parent_id: collectionId,
        properties: page.properties || {},
        content: undefined,
      },
    }
  }

  return {
    recordMap,
    result: {
      type: 'reducer',
      reducer: {
        type: 'results',
        total: data.results?.length || 0,
      },
    },
  }
}

// Query a database and return raw results
export async function queryDatabase(databaseId: string, filter?: any) {
  return notionFetch(`/databases/${databaseId}/query`, {
    method: 'POST',
    body: {
      page_size: 100,
      filter,
    },
  })
}

// Get database schema
export async function getDatabase(databaseId: string) {
  return notionFetch(`/databases/${databaseId}`)
}
