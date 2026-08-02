import { notionFetch } from './rpc'

export default async function getNotionUsers(ids: string[]) {
  const users: any = {}

  for (const id of ids) {
    try {
      const user = await notionFetch(`/users/${id}`)
      const { name } = user
      users[id] = { full_name: name || '' }
    } catch (err) {
      console.warn(`Failed to fetch user ${id}`)
      users[id] = { full_name: '' }
    }
  }

  return { users }
}
