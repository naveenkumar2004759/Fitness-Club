# FITNEZZ — Fitness Club Landing Page

## Project Overview

**FITNEZZ** is a responsive frontend fitness club landing page built with the Next.js App Router and Tailwind CSS. It showcases a 2-column hero section, top facilities, company mission, services, club banner, trainers showcase, member testimonials, fitness blog bento grid, AOS-style scroll-reveal animations, a sticky navbar, a scroll-to-top button, and a frontend contact form.

### Key Features
- **Sticky Navigation Bar**: Clean sticky navbar with active section underline and mobile menu drawer.
- **Responsive Multi-Section Layout**: Hero, Top Facilities, About Company, Services, Fitness Club Banner, Our Trainers, Testimonials, Blog Bento Grid, and Dark Footer.
- **AOS Scroll-Reveal Animations**: IntersectionObserver-powered `Reveal` component with `fade-up`, `fade-right`, `fade-left`, `zoom-in`, and `zoom-up` transitions.
- **End-to-End Test Suite**: Playwright tests verifying desktop (`1280×800`) and tablet (`768×1024`) layouts, navigation, and UI interactions.

---

## Technologies Used

- **Framework**: Next.js `16.5.2` (App Router, Turbopack, React Compiler)
- **UI Library**: React `19.3.1` & React DOM `19.3.1`
- **Styling**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Typography**: Google Fonts (`Plus Jakarta Sans`)
- **Testing**: Playwright (`@playwright/test` `^1.66.0`)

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

Start the local development server:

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

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project into [Vercel](https://vercel.com/new) (or any static/Node.js hosting platform) and deploy directly—no database or environment variables are required.

---

## Dependencies

### Production Dependencies
| Package | Version | Purpose |
| --- | --- | --- |
| `next` | `16.5.2` | React framework (App Router, SSR/SSG) |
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

- **Browser Connectivity**: End users have internet access so the browser can load `Plus Jakarta Sans` from `fonts.googleapis.com`.
- **Modern Browser Support**: Target browsers support CSS `backdrop-filter`, `IntersectionObserver`, and CSS Grid/Flexbox.
- **Static Media Assets**: All photography assets referenced by components reside locally under `public/images/`.

---

## Known Limitations

- **Frontend-Only Contact Form**: The footer contact form validates required fields and displays a confirmation state in the browser without persisting submissions to a backend database or sending emails.
- **Static Content & Anchor-Only Navigation**: Facilities, services, trainers, testimonials, and blog entries are statically defined in components; blog cards, topic pills, and support links navigate to on-page anchors rather than separate detail pages.
