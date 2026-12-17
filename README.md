# FITNEZZ — Fitness Club Landing Page

## Project Overview

**FITNEZZ** is a responsive full-stack fitness club landing page built with the Next.js App Router, Tailwind CSS, MongoDB Atlas, and Nodemailer. It showcases club facilities, training programs, an interactive trainers carousel, member testimonials, a fitness blog bento grid, scroll-reveal animations, a scroll-triggered sticky navbar, a scroll-to-top button, and a footer contact form that persists inquiries in MongoDB Atlas and sends email notifications via Gmail SMTP.

### Key Features
- **Scroll-Triggered Sticky Navbar**: Hidden at the top of the page, slides into view once scrolled past `40px`, and remains sticky until page refresh.
- **Full-Viewport Hero & Layered Visuals**: Responsive hero section with custom CSS animations, dot-grid background accents, and layered studio photography.
- **Interactive Trainers Carousel**: Horizontal card slider with previous/next controls, snap scrolling, and progress dots.
- **MongoDB Atlas + Email Notifications**: `POST /api/contact` stores contact submissions in MongoDB Atlas (`fitnezz.contacts`) and sends formatted HTML/plain-text notifications via Nodemailer.
- **End-to-End Test Suite**: Playwright tests verifying desktop (`1280×800`) and tablet (`768×1024`) layouts, scroll behavior, carousel navigation, and form submission.

---

## Technologies Used

- **Framework**: Next.js `16.5.2` (App Router, Turbopack, React Compiler)
- **UI Library**: React `19.3.1` & React DOM `19.3.1`
- **Styling**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Database**: MongoDB Atlas (`mongodb` `^7.10.1`)
- **Email Service**: Nodemailer (`nodemailer` `^10.6.7`) via Gmail SMTP
- **Typography**: Google Fonts (`Plus Jakarta Sans`)
- **Testing**: Playwright (`@playwright/test` `^1.66.0`)

---

## Installation Instructions

1. Ensure **Node.js** (v18.18+ or v20+ recommended) and **npm** are installed.
2. Install project dependencies:

```bash
npm install
```

3. Configure environment variables by copying `.env.example` to `.env.local` and filling in your credentials:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=fitnezz
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-16-char-app-password
CONTACT_RECEIVER_EMAIL=your-gmail@gmail.com
```

4. *(Optional)* Install the Chromium browser binary if you plan to run Playwright E2E tests:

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

### Option 1: Vercel
1. Push the repository to GitHub, GitLab, or Bitbucket and import it into [Vercel](https://vercel.com/new).
2. Add the environment variables (`MONGODB_URI`, `MONGODB_DB`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`) in **Project Settings → Environment Variables**.
3. Ensure your MongoDB Atlas Network Access allows connections from your deployment environment (`0.0.0.0/0` or specific cloud IPs).
4. Deploy (`vercel --prod` or via automatic Git push).

### Option 2: Self-Hosted Node.js / VPS / Docker
1. Set the environment variables in `.env.local` or your process manager.
2. Install dependencies, build, and start:
   ```bash
   npm ci
   npm run build
   npm run start
   ```

---

## Dependencies

### Production Dependencies
| Package | Version | Purpose |
| --- | --- | --- |
| `next` | `16.5.2` | Full-stack React framework (App Router, API routes, SSR/SSG) |
| `react` | `19.3.1` | Core UI component library |
| `react-dom` | `19.3.1` | React DOM renderer |
| `mongodb` | `^7.10.1` | Official MongoDB driver for Atlas database persistence |
| `nodemailer` | `^10.6.7` | SMTP email transport for contact form notifications |

### Development Dependencies
| Package | Version | Purpose |
| --- | --- | --- |
| `tailwindcss` | `4.3.3` | Utility-first CSS framework |
| `@tailwindcss/turbopack` | `4.3.3` | Tailwind CSS Turbopack loader |
| `babel-plugin-react-compiler` | `1.0.0` | React Compiler optimization plugin |
| `@playwright/test` | `^1.66.0` | End-to-end browser testing framework |

---

## Assumptions

- **External Services Configured**: A valid MongoDB Atlas `MONGODB_URI` (with Network Access enabled) and Gmail App Password (`SMTP_USER` / `SMTP_PASS`) are configured in `.env.local` or hosting environment variables.
- **Browser Connectivity**: End users have internet access so the browser can load `Plus Jakarta Sans` from `fonts.googleapis.com` and render the embedded Google Maps `<iframe>` in the footer.
- **Modern Browser Support**: Target browsers support CSS `backdrop-filter`, `IntersectionObserver`, and CSS Grid/Flexbox.
- **Static Media Assets**: All photography assets referenced by components reside locally under `public/images/`.

---

## Known Limitations

- **Graceful Email Fallback**: If `SMTP_USER` or `SMTP_PASS` is missing or invalid, `POST /api/contact` still saves the submission to MongoDB Atlas and returns `201` with `emailSent: false` rather than failing the request.
- **No Spam / Rate-Limiting Protection**: `/api/contact` validates required fields (`name`, `email`, `message`) and escapes HTML in email bodies, but does not enforce strict email-format regex, CAPTCHA, or rate limiting.
- **Static Content & Anchor-Only Navigation**: Facilities, services, trainers, testimonials, and blog entries are statically defined in components; blog cards, topic pills, and support links currently navigate to on-page anchors rather than separate detail pages.
- **Playwright Browser Requirement**: Running `npx playwright test` requires Chromium via `npx playwright install chromium` and mocks `/api/contact` in the contact form test so test runs do not write to MongoDB Atlas.
