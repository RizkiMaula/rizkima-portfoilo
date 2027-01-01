# Rizki Maulana's portfolio

Built with React, TypeScript, Vite, Tailwind CSS, and React Router.

## Run it

```bash
npm install
npm run dev
```

Before each commit, run `npm run lint` and `npm run build`.

## Where things go

| Folder | Contents |
| --- | --- |
| `src/data` | All text, links, and projects |
| `src/types` | Shared TypeScript types |
| `src/components/layout` | Header, footer, and page frame |
| `src/components/sections` | One file for each home page section |
| `src/components/ui` | Small reusable parts |
| `src/pages` | One file for each route in `src/main.tsx` |
| `src/hooks` | Reusable logic |

## Add a project

1. Put a screenshot in `src/assets/projects`.
2. Add an entry to `src/data/projects.ts`.

The home page and the page at `/projects/<slug>` update by themselves.
