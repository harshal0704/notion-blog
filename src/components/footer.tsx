import Link from 'next/link'
import styles from '../styles/footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          <div className={styles.footerSection}>
            <Link href="/">
              <a className={styles.footerLogo}>
                <span className={styles.logoDot} />
                Notion Blog
              </a>
            </Link>
            <p className={styles.footerDescription}>
              A modern blog powered by Notion and Next.js
            </p>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerHeading}>Navigation</h4>
            <nav className={styles.footerNav}>
              <Link href="/">
                <a>Home</a>
              </Link>
              <Link href="/blog">
                <a>Blog</a>
              </Link>
              <Link href="/contact">
                <a>Contact</a>
              </Link>
            </nav>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerHeading}>Connect</h4>
            <nav className={styles.footerNav}>
              <a
                href="https://github.com/ijjk/notion-blog"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://twitter.com/_ijjk"
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter
              </a>
            </nav>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>
            Deploy your own!{' '}
            <a
              href="https://vercel.com/new/git/external?repository-url=https://github.com/ijjk/notion-blog/tree/main&project-name=notion-blog&repository-name=notion-blog"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.deployLink}
            >
              Vercel
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
