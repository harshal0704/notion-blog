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
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')

  useEffect(() => {
    // Check system preference or stored preference
    const stored = localStorage.getItem('theme') as 'light' | 'dark' | null
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = stored || (systemDark ? 'dark' : 'light')
    setTheme(initial)
    document.documentElement.setAttribute('data-theme', initial)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.setAttribute('data-theme', next)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [router.asPath])

  const title = titlePre ? `${titlePre} | Harshal Patel` : 'Harshal Patel'

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content="Technical tutorials and insights by Harshal Patel - Creative Developer & Problem Solver"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta
          property="og:description"
          content="Technical tutorials and insights by Harshal Patel"
        />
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
              <span className={styles.logoText}>HP</span>
              <span className={styles.logoDot} />
              <span className={styles.logoLabel}>logs</span>
            </a>
          </Link>

          <div className={styles.headerRight}>
            <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
              <Link href="/">
                <a
                  className={`${styles.navLink} ${
                    router.pathname === '/' ? styles.active : ''
                  }`}
                >
                  Home
                </a>
              </Link>
              <Link href="/blog">
                <a
                  className={`${styles.navLink} ${
                    router.pathname === '/blog' ? styles.active : ''
                  }`}
                >
                  Writing
                </a>
              </Link>
              <Link href="/contact">
                <a
                  className={`${styles.navLink} ${
                    router.pathname === '/contact' ? styles.active : ''
                  }`}
                >
                  Contact
                </a>
              </Link>
              <a
                href="https://harshal.pro"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.navLink}
              >
                Portfolio
              </a>
              <a
                href="https://github.com/harshal0704"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.navLink}
              >
                GitHub
              </a>
            </nav>

            <button
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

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
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
