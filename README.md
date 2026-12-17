# My Portfolio

The portfolio site of Vaibhav Kumar: Home, Work, About and Contact in a single React component, with the scroll motion modelled on the Arpeggio template.

## What's here

| File | What it is |
|---|---|
| `portfolio.jsx` | The whole site as one client component (`"use client"`, default export `PortfolioSite`). Content, styles and motion all live inside it. Needs `react` and `lucide-react`. |
| `portfolio-preview.html` | A single-file build of the same site with reduced-size copies of the photos built in, so it opens with a double-click. For previewing only; it isn't meant to be deployed as the site. |

## Run it in a Next.js app

1. Start, or open, a Next.js project that uses the App Router.
2. `npm install lucide-react`
3. Copy `portfolio.jsx` into the project and render it from `app/page.jsx`:

   ```jsx
   import PortfolioSite from "../portfolio";

   export default function Page() {
     return <PortfolioSite />;
   }
   ```

Inter and Playfair Display load from Google Fonts inside the component, so there is no font setup.
