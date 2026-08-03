import { useMemo } from 'react'
import Link from 'next/link'
import Header from '../components/header'
import { textBlock } from '../lib/notion/renderers'
import getBlogIndex from '../lib/notion/getBlogIndex'
import getNotionUsers from '../lib/notion/getNotionUsers'
import { getBlogLink, getDateStr } from '../lib/blog-helpers'
import sharedStyles from '../styles/shared.module.css'
import blogStyles from '../styles/blog.module.css'

export async function getStaticProps({ preview }) {
  const postsTable = await getBlogIndex()

  const posts: any[] = []
  const neededAuthors = new Set<string>()

  for (const slug of Object.keys(postsTable)) {
    const post = postsTable[slug]
    if (post && (post.Published === 'Yes' || preview)) {
      for (const author of post.Authors || []) {
        neededAuthors.add(author)
      }
      posts.push({ slug, ...post })
    }
  }

  const { users } = await getNotionUsers([...neededAuthors])

  for (const post of posts) {
    post.authors = (post.Authors || [])
      .map((id: string) => users[id]?.full_name || '')
      .filter(Boolean)
  }

  return {
    props: {
      preview: preview || false,
      posts: posts
        .sort((a, b) => (b.Date || 0) - (a.Date || 0))
        .map(
          ({
            slug,
            id,
            Page,
            Date,
            authors,
            preview: postPreview,
            Published,
          }) => ({
            slug,
            id,
            title: Page,
            date: Date,
            authors,
            published: Published,
            preview: postPreview || null,
          })
        ),
    },
    revalidate: 10,
  }
}

const HomePage = ({ preview, posts }) => {
  return (
    <>
      <Header />
      <main className={`${sharedStyles.layout} ${sharedStyles.pageWrapper}`}>
        <div className={blogStyles.blogIndex}>
          <div className={blogStyles.blogHeader}>
            <h1 className={blogStyles.blogTitle}>Writing</h1>
            <p className={blogStyles.blogSubtitle}>
              Technical tutorials and insights on creative engineering, systems
              thinking, and building things that matter.
            </p>
          </div>

          {preview && (
            <div className={blogStyles.previewAlertContainer}>
              <div className={blogStyles.previewAlert}>
                <b>Note:</b> Viewing in preview mode
                <Link href="/api/clear-preview?slug=">
                  <button className={blogStyles.escapePreview}>
                    Exit Preview
                  </button>
                </Link>
              </div>
            </div>
          )}

          {!posts || posts.length === 0 ? (
            <div className={blogStyles.noPosts}>
              <div className={blogStyles.noPostsIcon}>
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </div>
              <p>There are no posts yet</p>
            </div>
          ) : (
            <div className={blogStyles.postList}>
              {posts.map((post, idx) => (
                <Link key={post.slug} href={getBlogLink(post.slug)}>
                  <a
                    className={blogStyles.postPreview}
                    style={{ animationDelay: `${idx * 60}ms` }}
                  >
                    <div className={blogStyles.postMeta}>
                      <span className={blogStyles.postDate}>
                        {getDateStr(post.date)}
                      </span>
                      {post.authors && post.authors.length > 0 && (
                        <>
                          <span className={blogStyles.postMetaDot} />
                          <span>{post.authors.join(', ')}</span>
                        </>
                      )}
                      <span className={blogStyles.postMetaDot} />
                      <span
                        className={`${blogStyles.statusBadge} ${
                          post.published === 'Yes'
                            ? blogStyles.statusPublished
                            : blogStyles.statusDraft
                        }`}
                      >
                        {post.published === 'Yes' ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <h2 className={blogStyles.postTitle}>{post.title}</h2>
                    {post.preview && post.preview.length > 0 && (
                      <div className={blogStyles.postPreviewContent}>
                        {post.preview.map((block: any, i: number) => (
                          <span key={i}>
                            {textBlock(
                              block,
                              true,
                              `${post.slug}-preview-${i}`
                            )}
                          </span>
                        ))}
                      </div>
                    )}
                  </a>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default HomePage
