# Coopamujer R.L. — Cooperative Website

Website for **Cooperativa Multisectorial Paz y Amor entre Mujeres R.L.**, a women-led rural cooperative in Pueblo Nuevo, Estelí (Nicaragua) that produces coffee, honey and hibiscus. The site content is in Spanish.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| <img src="docs/screenshots/desktop-home.webp" alt="Home page on desktop" width="640"> | <img src="docs/screenshots/mobile-home.webp" alt="Home page on mobile" width="200"> |

### Contact page

<img src="docs/screenshots/desktop-contact.webp" alt="Contact page with OpenStreetMap" width="860">

<details>
<summary>Full home page</summary>

<img src="docs/screenshots/desktop-full.webp" alt="Full home page" width="860">

</details>

## Tech stack

- React 19 and TypeScript
- Vite 8
- React Router 7
- Tailwind CSS 3, plus the theme stylesheets in `public/css`
- Zustand (cart store) and Swiper (product slider)
- OpenStreetMap embed for the map, no API key needed
- Deployed on Vercel

## Architecture

A client-side single page application with no backend. All content lives in the components.

```mermaid
flowchart TD
    main[main.tsx] --> App[App.tsx: router]
    App --> Header
    App --> Routes
    App --> Footer
    Routes -->|/| Home[HomePage]
    Routes -->|/contactanos| Contact[ContactPage]
    Home --> Sections[components/home]
    Contact --> OSM[OpenStreetMap iframe]
```

- **Layout:** `App.tsx` renders the header and footer around the active route.
- **Pages:** each route has one component in `src/pages`.
- **Sections:** the home page is composed of independent sections from `src/components/home`, in display order: banner, partners, features, products, cooperative story and ingredients.
- **Fonts:** Oswald and Roboto are served from `public/fonts` and preloaded in `index.html`.
- **Styling:** `HomePage.tsx` imports the theme stylesheets; they are bundled and apply to the whole site. Tailwind is loaded from `src/index.css`.
- **Routing on Vercel:** `vercel.json` rewrites `/contactanos` to `index.html`, so the deep link works and unknown files return 404. Add new routes there.

### Project structure

```text
├── docs/screenshots/      # README images
├── public/                # Theme CSS, fonts, images and scripts
├── src/
│   ├── components/
│   │   ├── cart/          # Cart modal
│   │   ├── home/          # Home page sections
│   │   ├── layout/        # Header, footer and shared UI
│   │   └── products/      # Product card and slider
│   ├── pages/             # Route components
│   ├── store/             # Zustand cart store
│   ├── types/             # Shared TypeScript types
│   ├── App.tsx            # Router and layout
│   └── main.tsx           # Entry point
├── vercel.json
└── vite.config.ts
```

## Lighthouse

Measured on a local production build, mobile and desktop: Accessibility, Best Practices and SEO score 100. Performance scores 96 to 100.

## Getting started

Requires Node.js 24 or newer.

```bash
npm ci
npm run dev
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Run ESLint |

## Current status

This is a demo.

- The product, about, cart and checkout pages exist in `src/pages` but their routes are disabled.
- The contact form is for demo only: it shows a confirmation and sends nothing.
- Phone numbers and part of the footer text are placeholders.
