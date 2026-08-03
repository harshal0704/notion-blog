import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#0a0a0f" />
        <meta name="author" content="Harshal Patel" />
        <meta
          name="keywords"
          content="Harshal Patel, creative developer, problem solver, technical tutorials, systems thinking, AI pipelines, real-time systems, zero-knowledge privacy, IIT Bhilai"
        />

        {/* Open Graph */}
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Harshal Patel - Logs" />

        {/* Twitter */}
        <meta name="twitter:site" content="@HarshalSanjayP7" />
        <meta name="twitter:creator" content="@HarshalSanjayP7" />

        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />

        {/* RSS Feed */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Harshal Patel - Logs"
          href="/atom"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
