# Baby Agora

A super performant prototype of agora-next without a backend. Data is mocked using static JSON files, and multi-tenancy is managed via tenant configuration files.

## Features

- **Next.js 16** with App Router (latest)
- **Tailwind CSS v4** for styling
- **Bun** as the package manager and runtime
- **Static mock data** - no backend required
- **Multi-tenant architecture** - easily add new tenants

## Getting Started

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build

# Start production server
bun run start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── proposals/          # Governance proposals
│   ├── forums/             # Community discussions
│   ├── delegates/          # Delegate profiles
│   └── info/               # Governance information
├── components/             # Shared React components
│   ├── Header.tsx          # Navigation header
│   └── Hero.tsx            # Page hero sections
├── tenants/                # Tenant configurations
│   └── syndicate.json      # Syndicate tenant config
├── data/                   # Mock data (per tenant)
│   └── syndicate/
│       ├── proposals.json
│       ├── forums.json
│       ├── delegates.json
│       └── info.json
└── lib/
    └── tenant.ts           # Tenant loader utilities
```

## Adding a New Tenant

1. Create a new tenant config in `src/tenants/{tenant-id}.json`
2. Add the tenant to the `tenants` map in `src/lib/tenant.ts`
3. Create mock data in `src/data/{tenant-id}/`
4. Set `NEXT_PUBLIC_TENANT={tenant-id}` environment variable

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_TENANT` | Active tenant ID | `syndicate` |

## Current Tenant: Syndicate

The Syndicate Network Collective (SNC) is a Wyoming DUNA established as an organizational framework for community engagement, collective decision-making, and innovation.

### Pages

- `/proposals` - View and track governance proposals
- `/forums` - Community discussions and temp-checks
- `/delegates` - Browse and discover delegates
- `/info` - Governance documentation and resources
