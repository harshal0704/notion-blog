import { NextApiResponse } from 'next'

export default async function getNotionAsset(
  res: NextApiResponse,
  assetUrl: string,
  blockId: string
): Promise<{
  signedUrls: string[]
}> {
  // The official Notion API returns signed URLs directly in block responses.
  // The assetUrl passed here is already a signed URL from the block data,
  // so we just return it as-is.
  return { signedUrls: [assetUrl] }
}
