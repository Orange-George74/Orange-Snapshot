# Orange Pulse - Network Dashboard

## Overview

Orange Pulse is a real-time network analytics dashboard for Orange Web3, an Avalanche L1 blockchain. The application displays live blockchain statistics including transactions, TPS, active addresses, and recent blocks. It features both a simple static HTML/CSS/JS frontend (served from `client/public/`) and a React-based dashboard with charts and data visualization.

The system includes automated daily snapshot updates that fetch network statistics from the Avalanche API and capture screenshots from related web properties.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Dual Frontend Approach:**
- **Static Site** (`client/public/`): Simple HTML/CSS/JS dashboard that reads from `snapshot.json` for quick loading and minimal dependencies
- **React App** (`client/src/`): Full-featured dashboard built with React, Vite, TanStack Query, and Recharts for data visualization

**UI Framework:**
- Shadcn/ui component library with Radix UI primitives
- Tailwind CSS for styling with custom orange-themed color palette (#F97316 primary)
- Framer Motion for animations
- Lucide React for icons

**State Management:**
- TanStack Query for server state with automatic refetching (5-30 second intervals)
- React hooks for local component state

### Backend Architecture

**Express.js Server:**
- RESTful API endpoints defined in `shared/routes.ts`
- Three main endpoints: `/api/stats`, `/api/stats/latest`, `/api/blocks`
- In-memory storage with mock data seeding (no persistent database required for demo)
- Vite dev server integration for HMR during development

**Build System:**
- Vite for frontend bundling
- esbuild for server bundling with dependency optimization
- TypeScript throughout with strict mode

### Data Flow

**Snapshot System:**
- `snapshot.js`: Fetches network stats from Avalanche API (`build.avax.network`)
- `update-snapshot.js`: Captures screenshots from Orange Play, Vibe Coding List, and Orange Mainnet using Puppeteer
- `daily-scheduler.js`: Runs updates at midnight UTC daily
- Data stored in `client/public/snapshot.json`

### Shared Code Pattern

The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Drizzle ORM table definitions and Zod schemas for type safety
- `routes.ts`: API route definitions with type-safe request/response schemas

## External Dependencies

### Third-Party APIs
- **Avalanche Network API**: `https://build.avax.network/api/stats/l1/orange/overview` for blockchain statistics

### Screenshot Sources
- Orange Play: `https://play.orangeweb3.com/tournament`
- Vibe Coding List: `https://www.vibecodinglist.com`
- Orange Mainnet: `https://subnets.avax.network/orange`

### Database
- PostgreSQL configured via Drizzle ORM (schema in `shared/schema.ts`)
- Currently using in-memory storage for demo purposes
- Database URL expected in `DATABASE_URL` environment variable when using persistent storage

### Key NPM Packages
- **Frontend**: React, Wouter (routing), Recharts, Framer Motion, date-fns
- **Backend**: Express, Drizzle ORM, Puppeteer (for screenshots)
- **Shared**: Zod (validation), drizzle-zod (schema generation)