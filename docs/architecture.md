# Architecture

Code is grouped by domain, not by file type.
This page works for any framework with a router.
The [worked example](#worked-example-this-repo) shows it in this repo.

## Layers

| Layer | Holds | May import |
| --- | --- | --- |
| `<routing>/` | Thin route files: URL, route config, page metadata, composition | modules (public entries), `shared/`, `content/` |
| `src/modules/<domain>/` | Everything one domain owns | itself, `shared/`, `content/` |
| `src/shared/` | App shell, plus code that two or more domains use | `shared/`, `content/` |
| `src/content/` | Authored content and site-wide settings | types from `shared/` |

```mermaid
graph TD
  routing["routing layer"] -->|index / server| A["module A"]
  routing -->|index / server| B["module B"]
  routing --> shared
  routing --> content
  A --> shared
  A --> content
  B --> shared
  B --> content
  shared --> content
  content -.->|types only| shared
```

There is no arrow between module A and module B.

## Routing layer

| Framework | Routing layer |
| --- | --- |
| Next.js (App Router) | `app/` |
| TanStack Router / Start | `src/routes/` |
| Nuxt 4 | `app/pages/` |
| React Router (framework mode) | `app/routes.ts` and the route modules it names |

- A route file calls modules and sets route config.
- Logic that can be tested without the router belongs in a module.
- Keep `modules/` and `shared/` outside the routing folder.

## Modules

- One module per domain, named with the project's own domain word.
- A module name must differ from every folder name used inside modules (`components`, `libs`).
- Create a folder only when there is a file for it.

```text
src/modules/<domain>/
  index.ts      public entry, safe for the client
  server.ts     public entry, server only (optional)
  pages/        whole screens that a route renders
  components/
  hooks/
  libs/         logic without UI
  constants/    data that only this domain uses
```

- Inside a module, use relative imports.
- Export only what a route uses.
- Everything not exported is free to change.

### Public entries

| Entry | Export | When |
| --- | --- | --- |
| `index.ts` | Anything that can run in the browser | Always |
| `server.ts` | Secrets, file system, database, server data loading | Only when the module has server-only code |

- Mark `server.ts` so a client import fails the build (Next.js: `import "server-only"`).
- An app without server code uses only `index.ts`.

## `shared/` and `content/`

- Code starts in its module.
- Move it to `shared/` when a second domain needs it.
- The app shell (layout, navigation, theme) is in `shared/` from the start.
- `shared/` knows no domain: it never imports a module.
- `content/` holds MDX entries and settings, not logic.
- Data that one domain uses goes in that module's `constants/`.

## Communication between modules

Modules never import each other.
When one screen needs two domains, the route combines them.

### Pass data

The receiving module declares the shape it needs in its own props.
It does not import the type from the other module.

```tsx
// route
import { getWritingStats } from "@/modules/editorial/server";
import { StatsPage } from "@/modules/stats";

export default function Route() {
  return <StatsPage writing={getWritingStats()} />;
}

// modules/stats/pages/StatsPage.tsx
export default function StatsPage(props: {
  writing: { posts: number; words: number; minutes: number };
}) {
  /* ... */
}
```

The type checker verifies in the route that both shapes match.

### Pass UI

The receiving module leaves a slot. The route fills it.

```tsx
// route
import { LatestPosts } from "@/modules/editorial";
import { HomePage } from "@/modules/profile";

export default function Route() {
  return <HomePage latestPosts={<LatestPosts /* props */ />} />;
}

// modules/profile/pages/HomePage.tsx
export default function HomePage({ latestPosts }: { latestPosts: React.ReactNode }) {
  return <main>{latestPosts}</main>;
}
```

### App-wide state

State that every domain reads, such as the theme, lives in `shared/` and is provided once by the app shell.

## Server and client

Applies to frameworks with server components.

- Pages and static parts are server components.
- Only interactive files declare `"use client"`.
- Context providers are in one client file that the root layout renders.

## Tests

- Tests sit next to the code as `*.test.ts`.
- Pass outside dependencies in as arguments (`fetch`, a content source), so a test needs no mocks of modules.
- Without alias support in the test runner, files a test imports at runtime use relative imports.

## Enforce with lint

Rules that only live in a document break.
This ESLint flat config reads module names from `src/modules/`, so a new module needs no edit.

```js
// eslint.config.mjs
import { readdirSync } from "node:fs";

const modules = readdirSync("src/modules", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const restrict = (files, regex, message, ignores = []) => ({
  files: [files],
  ignores,
  rules: {
    "no-restricted-imports": ["error", { patterns: [{ regex, message }] }],
  },
});

export default [
  // Add your framework's config and TypeScript parser here.
  ...modules.flatMap((name) => {
    const others = modules.filter((other) => other !== name).join("|");
    if (!others) return [];
    return restrict(
      `src/modules/${name}/**`,
      `^(@/modules/|(\\.\\./)+(modules/)?)(${others})(/|$)`,
      "A module never imports another module. Combine them in the routing layer.",
    );
  }),
  restrict(
    "src/{shared,content}/**",
    "^(@/|(\\.\\./)+)modules(/|$)",
    "shared and content never import a module.",
  ),
  restrict(
    "src/**",
    "^(@/|\\.{1,2}/(.*/)?)modules/[^/]+/(?!server$)",
    "Import a module through its index or server entry.",
    ["src/{modules,shared,content}/**"],
  ),
];
```

- The config assumes `@/` points to `src/`.
- Route files must be under `src/`; widen the last `files` pattern if they are not.
- [`no-restricted-imports`](https://eslint.org/docs/latest/rules/no-restricted-imports) checks static imports only, not `import()`.
- In Nuxt, keep module code out of the auto-import folders, because auto-imports have no `import` line to check.

## New project checklist

1. Write down the domains and their names.
2. Create `src/modules/<domain>/index.ts` for each one.
3. Create `src/shared/` and `src/content/`.
4. Set the `@/` alias to `src/`.
5. Add the lint config and run it in CI.
6. Add one deliberate cross-module import, confirm lint fails, then remove it.
7. Record the rule as a decision, for example [ADR 0001](adr/0001-routes-compose-independent-modules.md).

## Worked example: this repo

Next.js App Router, so the routing layer is `src/app/`.

| Module | `index.ts` | `server.ts` |
| --- | --- | --- |
| `editorial` | `LatestPosts`, `EntryListPage` | entry queries, detail route, feed, sitemap, writing stats |
| `profile` | `AboutPage`, `HomePage` | none |
| `stats` | `StatsPage` | GitHub summary and contribution activity |
| `utilities` | `UtilitiesPage` | none |

| Route | Composition |
| --- | --- |
| `/` | `editorial` latest posts go into the `profile` home page as UI |
| `/stats` | `editorial` writing numbers go into the `stats` page as data |
| `/about` | `content/` page text and the `profile` about page |

- Domain words come from [`GLOSSARY.md`](../GLOSSARY.md).
- `shared/` holds the app shell, theme context, metadata, date and scroll helpers.
- Lint config: [`eslint.config.mjs`](../eslint.config.mjs), with a fixed list of module names.

## Known gaps

- `profile` and `stats` import some of their own files through `@/modules/...` instead of relative paths.
- This repo's lint config needs a manual edit for each new module.
- Lint does not stop `modules/` or `shared/` from importing the routing layer.
- Lint does not check `import()`.
