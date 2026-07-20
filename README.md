# ACM UEMJ Student Chapter Website

A modern, visually stunning, and highly responsive single-page React marketing application for the ACM UEMJ Student Chapter at University of Engineering and Management, Jaipur.

## Features

- **Dark-Mode-First Aesthetics:** Sleek, immersive color schemes with neomorphism and ambient highlights.
- **Interactive Visuals:** 2D interactive canvas particles, high-performance card slider carousel, and tab-filtered view layouts.
- **Typing Integrity:** Built with TypeScript, ensuring strict type safety and modular readability.
- **Zod & Hook Form:** Contact mechanisms with client-side syntax checking and submission guards.
- **Liquid Typography:** Built using custom tokens designed under Tailwind CSS v4.

## Getting Started

### Prerequisites

- Node.js (version 18 or above recommended)
- npm or yarn

### Installation Steps

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local Vite development server:
   ```bash
   npm run dev
   ```
3. Create a production build bundle:
   ```bash
   npm run build
   ```

## Folder Architecture

```text
├── src/
│   ├── components/
│   │   ├── layout/       # Navbar, Footer structural components
│   │   ├── sections/     # Hero, About, Announcement, Events, Team, Contact sections
│   │   └── ui/           # Button, Card, GradientText, AnimatedCounter primitives
│   ├── data/             # Static configurations, team roster, event details
│   ├── pages/            # Home, EventsPage, TeamPage, ContactPage layouts
│   ├── index.css         # Tailwind v4 globals & custom animation classes
│   ├── App.tsx           # Route boundaries & layout wrapping
│   └── main.tsx          # Client boot entry point
```

## Modular Customization

- To adjust the team members or leaders, customize the list exported in `src/data/team.ts`.
- To insert new computing events or seminars, append records to `src/data/events.ts`.
- Helplines, WhatsApp CTA group coordinates, and map location configurations can be configured inside `src/data/siteConfig.ts`.
