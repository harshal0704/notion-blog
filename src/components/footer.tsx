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
                <span className={styles.logoText}>HP</span>
                <span className={styles.logoDot} />
                <span className={styles.logoLabel}>logs</span>
              </a>
            </Link>
            <p className={styles.footerDescription}>
              Technical tutorials and insights on creative engineering, systems
              thinking, and building things that matter.
            </p>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerHeading}>Navigate</h4>
            <nav className={styles.footerNav}>
              <Link href="/">
                <a>Home</a>
              </Link>
              <Link href="/blog">
                <a>Writing</a>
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
                href="https://harshal.pro"
                target="_blank"
                rel="noopener noreferrer"
              >
                Portfolio
              </a>
              <a
                href="https://github.com/harshal0704"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/harshalsp/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://x.com/HarshalSanjayP7"
                target="_blank"
                rel="noopener noreferrer"
              >
                X / Twitter
              </a>
              <a
                href="https://medium.com/@harshalsanjaypatel1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Medium
              </a>
            </nav>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>
            Built with Notion & Next.js. Powered by{' '}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.vercelLink}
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
