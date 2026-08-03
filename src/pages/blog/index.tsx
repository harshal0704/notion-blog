import { useEffect } from 'react'
import { useRouter } from 'next/router'

const BlogIndex = () => {
  const router = useRouter()

  useEffect(() => {
    router.replace('/')
  }, [router])

  return null
}

export default BlogIndex
