<!-- b280dbf4-e06a-4a8d-a640-82e12806fee3 61501f27-8e39-4416-9c28-e20f7ec65ec2 -->
# Baby Agora - Minimal Agora Prototype

## Architecture Overview

Create a streamlined Next.js 15 app with Bun that mirrors agora-next's structure but removes all backend dependencies. Data will come from static JSON files, and multi-tenancy will be controlled via simple config files.

## Key Decisions

- **Next.js 15** with App Router (latest stable)
- **Tailwind CSS v4** for styling (simplified config from agora-next)
- **No external packages** for state/data - just React built-ins and static imports
- **Tenant system**: JSON config files in `src/tenants/` instead of TypeScript classes
- **Mock data**: Static JSON files in `src/data/` for proposals, delegates, forums, info

## File Structure

```
baby-agora/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (redirects to /proposals)
│   │   ├── proposals/page.tsx
│   │   ├── forums/page.tsx
│   │   ├── delegates/page.tsx
│   │   └── info/page.tsx
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   └── [page-specific components]
│   ├── tenants/
│   │   └── syndicate.json
│   ├── data/
│   │   └── syndicate/
│   │       ├── proposals.json
│   │       ├── delegates.json
│   │       ├── forums.json
│   │       └── info.json
│   └── lib/
│       └── tenant.ts (simple tenant loader)
├── public/
│   └── [tenant assets]
├── tailwind.config.ts
└── package.json
```

## Implementation Steps

### 1. Initialize Project

- Run `bun create next-app` with TypeScript and Tailwind
- Remove unnecessary boilerplate

### 2. Set Up Tenant System

- Create `src/tenants/syndicate.json` with UI config (colors, logo, pages, toggles)
- Create `src/lib/tenant.ts` to load tenant config from env var
- Port the CSS variable theming system from agora-next's [layout.tsx](../agora-next/src/app/layout.tsx)

### 3. Create Layout and Header

- Port the root layout with CSS variable injection
- Create a simplified Header component with navigation links

### 4. Scaffold Page Routes

- `/proposals` - List view with mock proposal data
- `/forums` - Forum topics list
- `/delegates` - Delegate cards grid/list
- `/info` - Information page with about section

### 5. Add Mock Data

- Create JSON files for Syndicate tenant's proposals, delegates, forum topics
- Structure to match agora-next's data shapes for easy future migration

### To-dos

- [x] Initialize Next.js 15 + Tailwind project with Bun
- [x] Create tenant config system with syndicate.json
- [x] Build root layout with theming and Header component
- [x] Create placeholder pages for /proposals, /forums, /delegates, /info
- [x] Add static JSON mock data for Syndicate tenant