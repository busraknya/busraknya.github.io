# Fieldbook

Personal site and technical blog. Next.js (App Router), TypeScript, Tailwind CSS, static export.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site is written to ./out
```

## Settings

- `NEXT_PUBLIC_SITE_URL`: final site address, used for canonical links (default `https://busraknya.github.io`).
- `NEXT_PUBLIC_BASE_PATH`: only needed if the site lives at `username.github.io/repo-name`. Leave empty otherwise.

## Deploy

The site is published to `https://busraknya.github.io` by GitHub Actions
(`.github/workflows/deploy.yml`) on every push to `main`.
One-time setup: **Settings → Pages → Source: GitHub Actions**.

To move to a custom domain later, set `NEXT_PUBLIC_SITE_URL` to the new address.

## Writing and tags

Each piece is a folder in `content/writing/<name>/` with `en.md` and/or `tr.md`.
Tags are plain names shared by both languages (for example `Kotlin`, `Markdown`), so use the same tags in both files.
Each tag gets its own page at `/en/writing/tag/<tag>/` and `/tr/writing/tag/<tag>/`.
