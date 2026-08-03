import Link from 'next/link'
import Header from '../components/header'
import sharedStyles from '../styles/shared.module.css'
import homeStyles from '../styles/home.module.css'

const Home = () => {
  return (
    <>
      <Header titlePre="Home" />
      <main className={`${sharedStyles.layout} ${sharedStyles.pageWrapper}`}>
        <div className={homeStyles.hero}>
          <div className={homeStyles.heroBadge}>
            <span className={homeStyles.badgeDot} />
            Creative Developer & Problem Solver
          </div>
          <h1 className={homeStyles.heroTitle}>
            Technical tutorials
            <br />
            <span className={homeStyles.heroGradient}>and insights</span>
          </h1>
          <p className={homeStyles.heroDescription}>
            Notes on what I build and break — real-time systems, AI pipelines,
            zero-knowledge privacy, and creative engineering. Written from IIT
            Bhilai.
          </p>
          <div className={homeStyles.heroActions}>
            <Link href="/blog">
              <a className={homeStyles.heroButton}>
                Start Reading
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </Link>
            <a
              href="https://harshal.pro"
              target="_blank"
              rel="noopener noreferrer"
              className={homeStyles.heroButtonSecondary}
            >
              View Portfolio
            </a>
          </div>
        </div>

        <div className={homeStyles.statsSection}>
          <div className={homeStyles.stat}>
            <span className={homeStyles.statNumber}>8+</span>
            <span className={homeStyles.statLabel}>Shipped Projects</span>
          </div>
          <div className={homeStyles.statDivider} />
          <div className={homeStyles.stat}>
            <span className={homeStyles.statNumber}>9+</span>
            <span className={homeStyles.statLabel}>Languages Dubbed</span>
          </div>
          <div className={homeStyles.statDivider} />
          <div className={homeStyles.stat}>
            <span className={homeStyles.statNumber}>256</span>
            <span className={homeStyles.statLabel}>Bit Encryption</span>
          </div>
        </div>

        <div className={homeStyles.focusSection}>
          <h2 className={homeStyles.sectionTitle}>What I Write About</h2>
          <div className={homeStyles.focusGrid}>
            <div className={homeStyles.focusCard}>
              <div className={homeStyles.focusIcon}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3>Real-time Systems</h3>
              <p>
                WebRTC, live collaboration, and building systems that respond
                instantly.
              </p>
            </div>
            <div className={homeStyles.focusCard}>
              <div className={homeStyles.focusIcon}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h3>AI Pipelines</h3>
              <p>
                Practical AI from speech processing to financial intelligence —
                real tasks, not demos.
              </p>
            </div>
            <div className={homeStyles.focusCard}>
              <div className={homeStyles.focusIcon}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3>Zero-Knowledge Privacy</h3>
              <p>
                Client-side encryption, private storage, and systems that never
                see your data.
              </p>
            </div>
            <div className={homeStyles.focusCard}>
              <div className={homeStyles.focusIcon}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <h3>Creative Engineering</h3>
              <p>
                Spatial interfaces, 3D graphics, and making complex software
                legible through design.
              </p>
            </div>
          </div>
        </div>

        <div className={homeStyles.aboutSection}>
          <div className={homeStyles.aboutContent}>
            <h2>Learning deeply. Building publicly.</h2>
            <p>
              I&apos;m pursuing a B.Tech in Computer Science at IIT Bhilai while
              shipping products that test ideas beyond the classroom — from
              zero-knowledge storage to spatial collaboration.
            </p>
            <div className={homeStyles.techStack}>
              <span className={homeStyles.techItem}>TypeScript</span>
              <span className={homeStyles.techItem}>Python</span>
              <span className={homeStyles.techItem}>React</span>
              <span className={homeStyles.techItem}>Next.js</span>
              <span className={homeStyles.techItem}>Three.js</span>
              <span className={homeStyles.techItem}>WebRTC</span>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default Home
