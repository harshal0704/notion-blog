# Notion Blog

A modern, fast blog powered by [Notion](https://notion.so) as your CMS and [Next.js](https://nextjs.org) for static generation.

![Deploy with Vercel](https://vercel.com/button)

## Features

- **Write in Notion** - Create and edit posts directly in Notion
- **Instant Publishing** - Changes auto-regenerate in seconds via ISR
- **Dark Mode** - Automatic light/dark theme based on system preference
- **Blazing Fast** - Static generation with Incremental Static Regeneration
- **Syntax Highlighting** - Code blocks with language detection and copy button
- **Reading Progress** - Visual progress bar on blog posts
- **Responsive** - Looks great on desktop, tablet, and mobile
- **RSS Feed** - Auto-generated Atom feed at `/atom`

## Quick Start

### 1. Create a Notion Integration

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click **New integration**
3. Name it (e.g., "My Blog")
4. Select your workspace
5. Under **Capabilities**, enable **Read content**
6. Copy the **Internal Integration Secret** (starts with `ntn_` or `secret_`)

### 2. Create a Blog Database in Notion

1. Create a new page in Notion (this will be your blog index)
2. Open the page, click **...** menu → **Connections** → add your integration
3. On the page, create a database with these columns:

| Column Name | Type     |
| ----------- | -------- |
| Page        | Title    |
| Slug        | Text     |
| Published   | Checkbox |
| Date        | Date     |
| Authors     | People   |

4. Copy the **page ID** from the URL:
   ```
   https://notion.so/My-Blog-Index-<THIS_32_CHARACTER_STRING>
   ```

### 3. Set Up Environment Variables

Create a `.env` file in the project root:

```env
NOTION_TOKEN=ntn_your_integration_secret_here
BLOG_INDEX_ID=your_32_character_page_id_here
```

Or set them in your terminal:

```bash
export NOTION_TOKEN='ntn_...'
export BLOG_INDEX_ID='...'
```

### 4. Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your blog.

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Add environment variables:
   - `NOTION_TOKEN` - Your Notion integration secret
   - `BLOG_INDEX_ID` - Your blog index page ID
5. Click **Deploy**

Every time you update a post in Notion, the site automatically regenerates.

## Project Structure

```
notion-blog/
├── public/                  # Static assets (images, favicon)
├── src/
│   ├── components/          # React components
│   │   ├── header.tsx       # Sticky navigation header
│   │   ├── footer.tsx       # Multi-column footer
│   │   ├── code.tsx         # Syntax-highlighted code blocks
│   │   ├── features.tsx     # Feature grid component
│   │   └── heading.tsx      # Anchor-wrapped headings
│   ├── lib/
│   │   └── notion/          # Notion API integration
│   │       ├── rpc.ts       # Official Notion API client
│   │       ├── getBlogIndex.ts   # Fetches all posts
│   │       ├── getPageData.ts    # Fetches single post content
│   │       └── ...
│   ├── pages/               # Next.js pages
│   │   ├── index.tsx        # Homepage
│   │   ├── blog/
│   │   │   ├── index.tsx    # Blog listing
│   │   │   └── [slug].tsx   # Individual blog posts
│   │   └── contact.tsx      # Contact page
│   └── styles/              # CSS modules
│       ├── global.css       # Global styles + dark mode
│       ├── blog.module.css  # Blog styles
│       └── ...
├── scripts/
│   └── create-table.js      # Creates the Notion database
└── .env                     # Environment variables (git-ignored)
```

## Customization

### Colors

Edit the CSS custom properties in `src/styles/global.css`:

```css
:root {
  --accent: #6366f1; /* Primary accent color */
  --bg-primary: #ffffff; /* Light mode background */
  --text-primary: #0f172a; /* Light mode text */
}

@media (prefers-color-scheme: dark) {
  :root {
    --accent: #818cf8;
    --bg-primary: #0f172a;
    --text-primary: #f1f5f9;
  }
}
```

### Typography

The site uses [Inter](https://fonts.google.com/specimen/Inter) by default. To change it:

1. Update the Google Fonts link in `src/pages/_document.tsx`
2. Update `--font-sans` in `src/styles/global.css`

### Homepage

Edit `src/pages/index.tsx` to customize the hero section and feature list.

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run format       # Format code with Prettier
```

## Create Database

If you need to recreate the Notion database:

```bash
NOTION_TOKEN='ntn_...' BLOG_INDEX_ID='...' node scripts/create-table.js
```

## Tech Stack

- [Next.js 11](https://nextjs.org) - React framework
- [React 17](https://reactjs.org) - UI library
- [TypeScript](https://typescriptlang.org) - Type safety
- [Notion API](https://developers.notion.com) - Content management
- [Prism.js](https://prismjs.com) - Syntax highlighting
- [KaTeX](https://katex.org) - Math rendering

## License

MIT
