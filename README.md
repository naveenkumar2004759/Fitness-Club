# FITNEZZ — Fitness Club Landing Page

## Project Overview

**FITNEZZ** is a responsive fitness club landing page built with the Next.js App Router and Tailwind CSS. It showcases club facilities, training programs, an interactive trainers carousel, member testimonials, a fitness blog bento grid, scroll-reveal animations, a scroll-triggered sticky navbar, a scroll-to-top button, and a footer contact form backed by a Next.js API route that stores submissions in a local JSON file (`data/contacts.json`).

### Key Features
- **Scroll-Triggered Sticky Navbar**: Hidden at the top of the page, slides into view once scrolled past `40px`, and remains sticky until page refresh.
- **Full-Viewport Hero & Layered Visuals**: Responsive hero section with custom CSS animations, dot-grid background accents, and layered studio photography.
- **Interactive Trainers Carousel**: Horizontal card slider with previous/next controls, snap scrolling, and progress dots.
- **Contact Form & JSON Persistence**: `POST /api/contact` validates submissions and appends entries to `data/contacts.json`.
- **End-to-End Test Suite**: Playwright tests verifying desktop (`1280×800`) and tablet (`768×1024`) layouts, scroll behavior, carousel navigation, and form submission.

---

## Technologies Used

- **Framework**: Next.js `16.5.2` (App Router, Turbopack, React Compiler)
- **UI Library**: React `19.3.1` & React DOM `19.3.1`
- **Styling**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Typography**: Google Fonts (`Plus Jakarta Sans`)
- **Testing**: Playwright (`@playwright/test` `^1.66.0`)
- **Runtime Storage**: Node.js `fs/promises` writing to `data/contacts.json`

---

## Installation Instructions

1. Ensure **Node.js** (v18.18+ or v20+ recommended) and **npm** are installed.
2. Install project dependencies:

```bash
npm install
```

3. *(Optional)* Install the Chromium browser binary if you plan to run Playwright E2E tests:

```bash
npx playwright install chromium
```

---

## Development Command

Start the local development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run the Playwright E2E test suite:

```bash
npx playwright test
```

---

## Build Command

Create an optimized production build:

```bash
npm run build
```

Start the production server locally after building:

```bash
npm run start
```

---

## Deployment Instructions

### Option 1: Node.js / VM / Docker Hosting (Recommended for Local JSON Storage)
Because `/api/contact` writes to `data/contacts.json` on disk, deploy to a persistent Node.js host (VPS, EC2, Railway with persistent volume, or self-hosted server):

1. Install dependencies and build:
   ```bash
   npm ci
   npm run build
   ```
2. Start the production server:
   ```bash
   npm run start
   ```
3. Ensure the Node.js process has read/write permissions for the `data/` directory.

### Option 2: Vercel / Serverless Platforms
1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel (or run `vercel --prod`).
2. **Important**: Replace the file-system storage in `app/api/contact/route.js` with a managed database (e.g., PostgreSQL, Supabase, MongoDB, or Firestore) or email service before deploying to serverless environments, as serverless filesystems are ephemeral/read-only.

---

## Dependencies

### Production Dependencies
| Package | Version | Purpose |
| --- | --- | --- |
| `next` | `16.5.2` | Full-stack React framework (App Router, API routes, SSR/SSG) |
| `react` | `19.3.1` | Core UI component library |
| `react-dom` | `19.3.1` | React DOM renderer |

### Development Dependencies
| Package | Version | Purpose |
| --- | --- | --- |
| `tailwindcss` | `4.3.3` | Utility-first CSS framework |
| `@tailwindcss/turbopack` | `4.3.3` | Tailwind CSS Turbopack loader |
| `babel-plugin-react-compiler` | `1.0.0` | React Compiler optimization plugin |
| `@playwright/test` | `^1.66.0` | End-to-end browser testing framework |

---

## Assumptions

- **Browser Connectivity**: End users have internet access so the browser can load `Plus Jakarta Sans` from `fonts.googleapis.com` and render the embedded Google Maps `<iframe>` in the footer.
- **Node.js Writable Filesystem**: Local development and traditional Node.js deployments allow reading and writing `data/contacts.json` inside the project directory.
- **Modern Browser Support**: Target browsers support CSS `backdrop-filter`, `IntersectionObserver`, and CSS Grid/Flexbox.
- **Static Media Assets**: All photography assets referenced by components reside locally under `public/images/`.

---

## Known Limitations

- **Ephemeral / Non-Concurrent Contact Storage**: `app/api/contact/route.js` reads and rewrites `data/contacts.json` directly on disk. This does not scale to concurrent production traffic and will not persist on read-only or ephemeral serverless platforms (e.g., Vercel Functions).
- **No Spam / Rate-Limiting Protection**: `/api/contact` validates required fields (`name`, `email`, `message`) but does not enforce email-format regex, CAPTCHA, or rate limiting.
- **Static Content & Anchor-Only Navigation**: Facilities, services, trainers, testimonials, and blog entries are statically defined in components; blog cards, topic pills, and support links currently navigate to on-page anchors rather than separate detail pages.
- **Playwright Browser Requirement**: Running `npx playwright test` requires Chromium to be installed via `npx playwright install chromium` and uses mocked `/api/contact` responses in the contact form test to avoid polluting `data/contacts.json`.
