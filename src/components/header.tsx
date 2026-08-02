import { useState, useEffect } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from '../styles/header.module.css'

interface HeaderProps {
  titlePre?: string
}

const Header = ({ titlePre }: HeaderProps) => {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [router.asPath])

  const title = titlePre ? `${titlePre} | Notion Blog` : 'Notion Blog'

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content="A modern blog powered by Notion" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:image" content="/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/og-image.png" />
      </Head>
      <header
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}
      >
        <div className={styles.headerInner}>
          <Link href="/">
            <a className={styles.logo}>
              <span className={styles.logoDot} />
              Notion Blog
            </a>
          </Link>

          <button
            className={styles.menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>

          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
            <Link href="/">
              <a className={router.pathname === '/' ? styles.active : ''}>
                Home
              </a>
            </Link>
            <Link href="/blog">
              <a className={router.pathname === '/blog' ? styles.active : ''}>
                Blog
              </a>
            </Link>
            <Link href="/contact">
              <a
                className={router.pathname === '/contact' ? styles.active : ''}
              >
                Contact
              </a>
            </Link>
            <a
              href="https://github.com/ijjk/notion-blog"
              target="_blank"
              rel="noopener noreferrer"
            >
              Source
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Header
