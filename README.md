<p align="center">
  <img src="./public/logo.png" width="88" height="88" alt="Code Snippet Manager Logo" />
</p>

<h1 align="center">Code Snippet Manager</h1>

<p align="center">
  Store, benchmark, study, and share reusable code snippets in a fast, keyboard-first library.
</p>

<p align="center">
  <a href="https://rayulumukku.com/projects/code-snippet-manager/">Live Application</a> ·
  <a href="#core-features">Features</a> ·
  <a href="#design--identity-system">Design System</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#project-structure">Structure</a>
</p>

---

<p align="center">
  <img src="./public/og-image.png" width="760" alt="Code Snippet Manager Preview Banner" />
</p>

## Overview

Code Snippet Manager is a single-page web client built with **React 19**, **Vite 7**, and **Tailwind CSS 3**. Designed for both everyday software engineering workflows and computer science study, it pairs syntax-highlighted snippet storage and curated collections with structural complexity analysis, interactive Big-O active-recall quizzes, revision diffing, and terminal-ready exports.

---

## Core Features

| Area | Capabilities |
|---|---|
| **Command Palette** (`Cmd/Ctrl + K`) | Instant keyboard overlay (`CommandPalette.jsx`) across snippet titles, tags, languages, routes, theme switching, and developer utilities. |
| **Complexity & Health Analyzer** | Static analysis (`codeMetrics.js`, `CodeMetricsModal.jsx`) computing total/blank/comment LOC, documentation ratio, cyclomatic complexity, difficulty tier, and estimated study time. |
| **Active-Recall Quiz Mode** | Auto-generated quizzes (`quizGenerator.js`, `StudentQuizModal.jsx`) covering asymptotic time/space complexity, runtime edge cases, and paradigm identification with answer explanations. |
| **Curated Collections & Pinning** | Group snippets into public or private collections (`Collections.jsx`, `CollectionDetail.jsx`) and surface featured snippets via clean icon-only pin controls (`PinnedBadge.jsx`, `PinnedSection.jsx`). |
| **Version History & Diffing** | Git-style snapshot drawer (`VersionHistoryDrawer.jsx`) with side-by-side Split View, Unified View (`CodeDiffView.jsx`), and owner rollback restore. |
| **Code Editor & Auto-Formatter** | Tab-indented editor (`SnippetEditor.jsx`) with `Alt + Shift + F` code/JSON formatting, starter algorithm templates, and client-side profanity/safety validation (`obscenity`). |
| **Cheat Sheet Reference** (`Cmd/Ctrl + Shift + C`) | Built-in quick reference (`CheatSheetModal.jsx`) covering Big-O complexity tables, JavaScript/Python idioms, Git workflows, and HTTP status codes. |
| **Multi-Format Export & Embeds** | Export snippets as native source files, Markdown blocks, JSON payloads (`ExportModal.jsx`), responsive HTML iframes, or direct cURL one-liners (`ShareEmbedModal.jsx`). |
| **Weighted Search & Favorites** | Debounced multi-filter search (`Search.jsx`, `TagFilter.jsx`, `SearchHighlight.jsx`) with persistent term highlighting, recent history, and user bookmarks (`FavoriteButton.jsx`). |

---

## Design & Identity System

- **Zero-Gradient High-Contrast Palette:**
  - **Light Mode:** White (`#FFFFFF`) canvas with electric violet (`#7E3BED`) primary actions, `#000000` ink, and crisp hairline borders (`black/[0.08]`).
  - **Dark Mode:** True black (`#000000`) canvas with `#0F0F10` / `#0A0A0A` surfaces, acid lime (`#C6FF34`) primary highlights, `#7E3BED` secondary accents, and crisp `white/[0.1]` hairlines.
- **Modular Brackets Brand Mark:**
  - Inline theme-adaptive SVG mark (`BrandLogo.jsx`) rendered cleanly across Navbar, Footer, Loader, Login, and Register views.
  - Full static web-icon kit in `public/`: scalable `favicon.svg`, multi-resolution `favicon.ico` (`16`/`32`/`48`), `apple-touch-icon.png`, PWA icons (`192`/`512`), `site.webmanifest`, and a 1200x630 Open Graph preview (`og-image.png`) formatted for WhatsApp, Discord, Slack, X, and LinkedIn unfurls.
- **Typography & Micro-Interactions:** Inter and Fira Code pairing with `tabular-nums` alignment on counts/pagination and restrained `cubic-bezier(0.22, 1, 0.36, 1)` transitions.

---

## Tech Stack

- **UI & Routing:** React `19.2`, React Router DOM `7.10`, React Icons `5.5`
- **Styling:** Tailwind CSS `3.4`, PostCSS, custom utility layer (`src/index.css`)
- **Code Highlighting & HTTP:** `react-syntax-highlighter` (Prism `oneDark`), Axios `1.13`
- **Build & Tooling:** Vite `7.2`, ESLint `9.39`, Vitest `5.1`, Testing Library, jsdom

---

## Getting Started

### Prerequisites

- Node.js `18+`
- Running instance of the [Code Snippet Manager Backend](https://github.com/rayulumukku/Code-Snippet-Manager-Backend) (or compatible API server)

### Installation

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/rayulumukku/Code-Snippet-Manager-Frontend.git
   cd Code-Snippet-Manager-Frontend
   npm install
   ```

2. Create a `.env` file configured with your API endpoint:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

### Scripts

```bash
npm run dev       # Start Vite dev server with HMR at /projects/code-snippet-manager/
npm run build     # Build optimized production assets to dist/
npm test          # Execute Vitest suite (10 test files, 71 tests)
npm run lint      # Run ESLint across the repository
npm run preview   # Serve the production build locally
```

---

## Project Structure

```text
Code-Snippet-Manager-Frontend/
|-- public/
|   |-- favicon.svg               # Vector favicon (Modular Brackets tile)
|   |-- favicon.ico               # Multi-size 16/32/48 ICO fallback
|   |-- favicon.png               # 192px PNG icon
|   |-- apple-touch-icon.png      # 180px iOS home screen icon
|   |-- logo.png                  # 512px PNG brand mark
|   |-- og-image.png              # 1200x630 Open Graph share card
|   `-- site.webmanifest          # PWA manifest scoped to base path
|-- src/
|   |-- components/
|   |   |-- BrandLogo.jsx         # Theme-adaptive inline SVG brand mark
|   |   |-- CheatSheetModal.jsx   # Complexity, idiom, and Git quick reference
|   |   |-- CodeDiffView.jsx      # Split & unified revision diff engine
|   |   |-- CodeExecutor.jsx      # Client-side snippet execution runner
|   |   |-- CodeMetricsModal.jsx  # LOC & cyclomatic complexity metrics
|   |   |-- CommandPalette.jsx    # Cmd/Ctrl+K global spotlight menu
|   |   |-- ExportModal.jsx       # File, Markdown, JSON, and cURL exports
|   |   |-- FavoriteButton.jsx    # Stateful bookmark toggle
|   |   |-- Footer.jsx / Navbar.jsx
|   |   |-- LazySyntaxHighlighter.jsx
|   |   |-- Pagination.jsx        # Sliding numeric pagination bar
|   |   |-- PinnedBadge.jsx / PinnedSection.jsx
|   |   |-- ShareEmbedModal.jsx   # Share links, badges, and iframe code
|   |   |-- SnippetCard.jsx       # Feed card with borderless language label & pin tooltip
|   |   |-- StructuredData.jsx    # Schema.org JSON-LD injection
|   |   |-- StudentQuizModal.jsx  # Active-recall quiz dialog
|   |   |-- TagChip.jsx / TagFilter.jsx / TagInput.jsx
|   |   `-- VersionHistoryDrawer.jsx
|   |-- context/                  # AuthContext, ThemeContext, ToastContext
|   |-- pages/                    # Home, Search, SnippetDetail, SnippetEditor, Collections, Profile, Login, Register, NotFound
|   |-- services/                 # Axios API client (api.js)
|   `-- utils/                    # codeMetrics, commandRegistry, exportUtils, quizGenerator, searchHistory
|-- tests/                        # Vitest routing, search, pagination, modal, and tool suites
|-- index.html                    # Base HTML shell with favicons & Open Graph tags
|-- tailwind.config.js            # Palette & motion tokens
|-- vercel.json                   # Deployment headers and Cloudflare subpath rewrite
`-- vite.config.js                # Vite base path (/projects/code-snippet-manager/) & manual chunks
```

---

## Deployment & Routing

Built cleanly under base path `/projects/code-snippet-manager/`. The SPA fallback rule in `vercel.json`:

```json
{
  "source": "/projects/code-snippet-manager/(.*)",
  "destination": "/index.html"
}
```

maintains direct integration with the external Cloudflare portfolio proxy and must remain intact across deployments.
