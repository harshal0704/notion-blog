import Link from 'next/link'
import Header from '../components/header'
import Features from '../components/features'
import sharedStyles from '../styles/shared.module.css'
import homeStyles from '../styles/home.module.css'

const Home = () => {
  return (
    <>
      <Header titlePre="Home" />
      <main className={`${sharedStyles.layout} ${sharedStyles.pageWrapper}`}>
        <div className={homeStyles.hero}>
          <div className={homeStyles.heroBadge}>
            Powered by Notion & Next.js
          </div>
          <h1 className={homeStyles.heroTitle}>
            A modern blog
            <br />
            <span className={homeStyles.heroGradient}>built with Notion</span>
          </h1>
          <p className={homeStyles.heroDescription}>
            Write in Notion, publish instantly. Blazing fast static blog with
            Incremental Static Regeneration, dark mode, and beautiful design.
          </p>
          <div className={homeStyles.heroActions}>
            <Link href="/blog">
              <a className={homeStyles.heroButton}>Read the Blog</a>
            </Link>
            <a
              href="https://github.com/ijjk/notion-blog"
              target="_blank"
              rel="noopener noreferrer"
              className={homeStyles.heroButtonSecondary}
            >
              View Source
            </a>
          </div>
        </div>

        <div className={homeStyles.featuresSection}>
          <Features />
        </div>

        <div className={homeStyles.howItWorks}>
          <h2>How it works</h2>
          <div className={homeStyles.steps}>
            <div className={homeStyles.step}>
              <div className={homeStyles.stepNumber}>1</div>
              <h3>Write in Notion</h3>
              <p>
                Create your blog posts as pages in a Notion database. No code
                required.
              </p>
            </div>
            <div className={homeStyles.step}>
              <div className={homeStyles.stepNumber}>2</div>
              <h3>Connect & Deploy</h3>
              <p>
                Set your Notion token and database ID. Deploy to Vercel in one
                click.
              </p>
            </div>
            <div className={homeStyles.step}>
              <div className={homeStyles.stepNumber}>3</div>
              <h3>Auto-Regenerate</h3>
              <p>
                Update a post in Notion and your site regenerates in seconds.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default Home
