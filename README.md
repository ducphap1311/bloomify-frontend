# Bloomify

**Bloomify is a music streaming web app: search songs, build playlists, keep the tracks you love and pick up where you left off.**

**Live app: [bloomify.hoducphap.click](https://bloomify.hoducphap.click)**

[![Bloomify — Your music, all in one place](https://bloomify.hoducphap.click/opengraph-image)](https://bloomify.hoducphap.click)

This repository is the frontend. The API lives in [bloomify-backend](https://github.com/ducphap1311/bloomify-backend).

## Features

- **Listen:** search the catalog and play songs with a persistent player (queue, shuffle, repeat, seek, volume, full screen).
- **Playlists:** create playlists, add and remove songs, and reorder them by drag and drop, with the playing queue kept in sync.
- **Liked Songs and history:** save favorites, filter and reorder them, and browse your recently played songs.
- **Accounts:** sign up with email or Google, reset a forgotten password with an emailed code, upload an avatar and manage your profile.
- **Plans:** Free and Premium plans, with checkout and subscription management through Stripe.
- **Support chat:** realtime chat with the Bloomify team.
- **AI Assistant:** streamed answers to questions about plans, billing, playlists and your account, right inside the chat widget. Ask it for a playlist and it builds one, shows what it is doing, and puts the result in the chat as a card you can play.
- **Everywhere:** responsive layout from phone to desktop, with light and dark themes.

## Tech stack

| Area        | Tools                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| Framework   | [Next.js 16](https://nextjs.org) (App Router, Turbopack), React 19, TypeScript                                           |
| UI          | Tailwind CSS v4, [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com), lucide-react, sonner, next-themes |
| Data        | TanStack Query v5, axios, socket.io-client, Server-Sent Events via `eventsource-parser`                                  |
| Forms       | React Hook Form, Zod                                                                                                     |
| Interaction | dnd-kit (sortable lists), cmdk (search), react-markdown with remark-gfm                                                  |
| Tooling     | ESLint, Prettier, Husky, lint-staged, commitlint (Conventional Commits)                                                  |
| Delivery    | Docker, GitHub Actions, GitHub Container Registry, VPS                                                                   |

## How it works

- **Auth:** the access token is kept in memory only. It is minted from an httpOnly refresh cookie (`POST /auth/refresh`) and refreshed again when a request returns 401.
- **Server state:** TanStack Query handles caching, with optimistic updates for likes, playlist edits and reordering.
- **Realtime:** the support chat runs over socket.io, with reconnect and offline handling.
- **AI Assistant:** answers stream over Server-Sent Events, are rendered as Markdown, and respect a daily question quota per plan.
- **SEO:** the Metadata API, a generated Open Graph image, `sitemap.xml`, `robots.txt` and JSON-LD structured data.

## Getting started

### Prerequisites

- Node.js 20.9 or later (CI and the Docker image use Node 24)
- Yarn 1
- A running [bloomify-backend](https://github.com/ducphap1311/bloomify-backend) API

### Run locally

```bash
git clone https://github.com/ducphap1311/bloomify-frontend.git
cd bloomify-frontend
yarn install
cp .env.example .env
yarn dev
```

Fill in `.env` using the comments in `.env.example`, then open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command          | Description                                  |
| ---------------- | -------------------------------------------- |
| `yarn dev`       | Start the dev server                         |
| `yarn build`     | Build for production                         |
| `yarn start`     | Serve the production build                   |
| `yarn lint`      | Run ESLint                                   |
| `yarn typecheck` | Run the TypeScript compiler without emitting |

## Project structure

```text
src/
├── app/          Routes, layouts, metadata, sitemap and robots (App Router)
├── views/        Page-level screens composed from components
├── components/   Shared UI, including shadcn/ui primitives in components/ui
├── contexts/     React providers (player, chat, AI assistant, ...)
├── hooks/        Data and UI hooks built on TanStack Query
├── services/     HTTP client, auth token handling, chat transport, assistant stream
├── dataSources/  Static data and pure helpers per feature
├── forms/        Form default values, props and Zod validation schemas
├── wrappers/     Auth and guest route guards
├── constants/    Endpoints, routes, SEO constants
├── lib/          Utilities and error helpers
└── types/        Shared TypeScript types
```

## Deployment

Every push to `main` runs the [CI workflow](.github/workflows/ci.yml):

1. Lint, typecheck and build.
2. Build a Docker image (Next.js standalone output) and push it to `ghcr.io/ducphap1311/bloomify-frontend`.
3. Pull the new image on the VPS and restart the `frontend` service with Docker Compose.

The build-time environment comes from the `FE_ENV` repository secret.

## Contributing

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org) and are checked by commitlint. Husky runs ESLint and Prettier on staged files before each commit.

## Author

Built by Ho Duc Phap ([ducphap1311](https://github.com/ducphap1311)).
