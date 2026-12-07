# Sridevi Tours & Travels

A bilingual travel and digital-services website for Sridevi Tours & Travels in Chagallu, Andhra Pradesh.

Built with Next.js, React, and TypeScript, the site supports English and Telugu, light and dark themes, travel and application-service enquiries, and direct WhatsApp, phone, email, and Google Maps hand-offs.

## Features

- English and Telugu routes (`/en` and `/te`) with automatic locale redirects
- Light and dark themes with a pre-paint theme script
- Cinematic first-visit intro, with reduced-motion support
- Flight, train, bus, and temple darshanam travel services
- Passport, PAN, GCC medical/PCC, printing, bill payment, job application, resume, EAMCET, counselling, and other online services
- Service-detail dialogs and validated enquiry forms
- WhatsApp and encoded email/Gmail enquiry hand-offs
- Responsive navigation and mobile layouts
- Accessible skip links, native dialogs, and reduced-motion handling
- Verified business details and a typed service catalogue

## Technology

- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- GSAP
- Zod
- Lucide React
- Vitest and Testing Library
- Playwright

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm

### Install

```bash
npm install
```

### Environment

Create a `.env.local` file when a custom site URL is needed:

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

`NEXT_PUBLIC_SITE_URL` defaults to `http://localhost:3000`. It is used for metadata and canonical URLs.

Reserved future environment variables are not required by the current implementation:

```dotenv
# DATABASE_URL=
# AUTH_SECRET=
```

`AUTH_SECRET`, when used in a future authenticated phase, must be at least 32 characters.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Locale-less paths are redirected to a supported locale based on the saved `NEXT_LOCALE` cookie or browser `Accept-Language` header.

## Routes

<<<<<<< HEAD
| Route | Page |
| --- | --- |
| `/en`, `/te` | Home |
| `/en/services`, `/te/services` | Travel and digital services |
| `/en/about`, `/te/about` | About the business and proprietor |
| `/en/location`, `/te/location` | Office address, hours, and map |
| `/en/contact`, `/te/contact` | Contact channels and enquiry form |
=======
| Route                          | Page                              |
| ------------------------------ | --------------------------------- |
| `/en`, `/te`                   | Home                              |
| `/en/services`, `/te/services` | Travel and digital services       |
| `/en/about`, `/te/about`       | About the business and proprietor |
| `/en/location`, `/te/location` | Office address, hours, and map    |
| `/en/contact`, `/te/contact`   | Contact channels and enquiry form |
>>>>>>> f6247a7 (Fix UI and improve enquiry form)

Unknown locale paths use the locale-aware fallback page.

## Scripts

<<<<<<< HEAD
| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate Next.js types and run TypeScript checks |
| `npm test` | Run Vitest once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run format` | Format the workspace with Prettier |
| `npm run format:check` | Check formatting |
| `npm run check` | Run typecheck, lint, tests, and production build |
| `npm run icons` | Generate provisional app icons |
| `npm run test:browser` | Run the browser verification script |
=======
| Command                | Purpose                                          |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Start the Next.js development server             |
| `npm run build`        | Create a production build                        |
| `npm run start`        | Serve the production build                       |
| `npm run lint`         | Run ESLint                                       |
| `npm run typecheck`    | Generate Next.js types and run TypeScript checks |
| `npm test`             | Run Vitest once                                  |
| `npm run test:watch`   | Run Vitest in watch mode                         |
| `npm run format`       | Format the workspace with Prettier               |
| `npm run format:check` | Check formatting                                 |
| `npm run check`        | Run typecheck, lint, tests, and production build |
| `npm run icons`        | Generate provisional app icons                   |
| `npm run test:browser` | Run the browser verification script              |
>>>>>>> f6247a7 (Fix UI and improve enquiry form)

For the normal code-quality pass:

```bash
npm run check
```

## Testing

Unit and component tests use Vitest and Testing Library:

```bash
npm test
```

Browser-oriented verification can be run while the development server is available:

```bash
npm run dev
npm run test:browser
```

## Project Structure

```text
src/
  app/                 Locale routes and Next.js app metadata
  components/          Shared UI, layout, home, service, and contact components
  config/              Verified site facts and typed service catalogue
  design/              Design tokens
  features/            Enquiries, intro, service dialogs, bookings, and theme
  i18n/                Locale configuration and dictionaries
  lib/                 Shared utilities
  server/              Server-only configuration
public/
  brand/               Approved and provisional brand assets
  art/                 Public art assets
  media/               Reserved photography slots
docs/
  Architecture and implementation reference documents
scripts/
  Icon, asset, and browser verification utilities
artifacts/
  Audit and visual-regression outputs
```

More detail is available in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Business Data

The primary verified business details live in [src/config/site.ts](src/config/site.ts). Update these only after owner confirmation.

- Proprietor: V. Srinivasarao
- Address: Main Road, Near Bus Stand, Chagallu, Andhra Pradesh 534342
- Call: `9347626862`
- WhatsApp: `9666270662`
- Email: `sridevitravels1011@gmail.com`
- Hours: 9:00 AM to 9:00 PM, every day

Government-related services are application assistance only. Approval and processing timelines belong to the issuing authority, not the office.

## Enquiry and Booking Behavior

<<<<<<< HEAD
Enquiries are handed to WhatsApp or an encoded mail compose link. The interface reports that an enquiry is ready for hand-off; it does not claim that a message or booking was sent until the visitor completes the action in the external app.
=======
Enquiries are handed to WhatsApp or an encoded mail compose link. The interface reports that an enquiry is ready for hand-off; it does not claim that a message or booking was sent until the visitor completes the action in the external app. Drafts remain saved after the app opens and are cleared only after the visitor confirms sending or explicitly clears that service's form.
>>>>>>> f6247a7 (Fix UI and improve enquiry form)

The application does not currently include a live enquiry API, database, authentication system, server-side booking system, or notification service. The related domain boundaries and future implementation paths are documented in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Assets

Theme logos and asset status are documented in [docs/ASSETS.md](docs/ASSETS.md).

- Light and dark approved logos are stored under `public/brand/`
- The favicon and app icon are currently provisional
- The current intro and hero artwork uses art-directed vectors
- Photography slots are ready for licensed replacement images

When adding photography or replacing provisional assets, follow the licence, sizing, and placement guidance in [docs/ASSETS.md](docs/ASSETS.md).

## Production Build

```bash
npm run build
npm run start
```

Set `NEXT_PUBLIC_SITE_URL` to the final deployed origin before building for accurate metadata and canonical URLs.
