# My Portfolio

The portfolio site of Vaibhav Kumar: Home, Work, About and Contact in a single React component, with the scroll motion modelled on the Arpeggio template. Built with Next.js (App Router).

## What's here

| Path | What it is |
|---|---|
| `portfolio.jsx` | The whole site as one client component (`"use client"`, default export `PortfolioSite`). Content, styles and motion all live inside it. |
| `app/page.jsx` | Renders the site. |
| `app/layout.jsx` | The page shell: browser-tab title, description and theme colour. |
| `app/globals.css` | Removes the default page margin and sets the dark page background. |
| `portfolio-preview.html` | A single-file build of the same site with reduced-size copies of the photos built in, so it opens with a double-click. For previewing only; it isn't part of the Next.js app. |

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

For a production build, run `npm run build` and then `npm start`.

## Deploy

Import the repository on [Vercel](https://vercel.com/new). It detects Next.js, so there are no settings to change.
