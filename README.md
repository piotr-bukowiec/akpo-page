# AKPO Konstrukcje Aluminiowe – company website

Single-page business-card site in four languages (pl, fr, en, de).

**Stack:** Next.js 16 (App Router, Cache Components, standalone output) · TypeScript (strict) · bun · Tailwind CSS 4 · shadcn/ui (Radix) · next-intl · next-themes · Embla · yet-another-react-lightbox · motion · usehooks-ts · libphonenumber-js · lucide-react · react-icons · flag-icons · sharp.

> ⚠️ **Translations need native review.** `messages/pl.json` is the source of truth. The **fr, en and de** texts are initial translations prepared from Polish and **must be reviewed by native speakers** before going live. Taglines are intentionally different per language (`hero.eyebrow`, `hero.title`).

---

## Running locally

```bash
bun install
cp .env.example .env   # optional – the defaults work for local development
bun run dev            # http://localhost:3000 → redirects to /pl (or your browser language)
```

## Configuration (environment variables)

No public domain or URL is hard-coded; everything deployment-specific comes from env variables. All of them are documented in [`.env.example`](.env.example). `.env` is ignored by git and Docker.

| Variable            | Default                 | Read at        | Purpose                                                                                                                                     |
| ------------------- | ----------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`          | `http://localhost:3000` | **build**      | Public origin for canonical URLs, `hreflang`, Open Graph, `sitemap.xml`, `robots.txt`. Pages are prerendered, so rebuild after changing it. |
| `DOMAIN_LOCALE_MAP` | empty (disabled)        | runtime        | Domain → locale mapping, e.g. `example.pl=pl,example.fr=fr`. Restart to apply.                                                              |
| `PORT`              | `3000`                  | docker compose | Host port; always bound to `127.0.0.1`.                                                                                                     |

Useful scripts:

| Command                                                 | What it does                                                                |
| ------------------------------------------------------- | --------------------------------------------------------------------------- |
| `bun run build` / `bun run start`                       | Production build / server                                                   |
| `bun run lint` · `bun run typecheck` · `bun run format` | ESLint · TypeScript · Prettier                                              |
| `bun run i18n:check`                                    | Verifies fr/en/de have exactly the same keys as pl                          |
| `bun run images`                                        | Regenerates `src/assets/images/*` from the scraped legacy sites (see below) |
| `bun run catalogs:placeholders`                         | Re-creates the placeholder PDFs in `public/catalogs/`                       |

## Docker

```bash
docker compose up -d --build     # http://127.0.0.1:3000 (or ${PORT} from .env)
```

Compose reads `.env`: `SITE_URL` is passed as a build arg, `DOMAIN_LOCALE_MAP` as a runtime variable. The port is published on **127.0.0.1 only**, so the site is not reachable from other machines.

Without compose:

```bash
docker build -t akpo-page --build-arg SITE_URL=https://example.com .
docker run -p 127.0.0.1:3000:3000 -e DOMAIN_LOCALE_MAP="example.pl=pl,example.fr=fr" akpo-page
```

The image is a multi-stage build on `oven/bun` (deps → build → slim runtime that contains only the Next.js standalone output and runs as the non-root `bun` user).

To go public later, put a reverse proxy (nginx, Traefik, Caddy …) on the same host in front of `127.0.0.1:3000` for TLS, set `SITE_URL` and `DOMAIN_LOCALE_MAP`, and rebuild. The proxy must forward the original `Host` (or `X-Forwarded-Host`) header – domain-based language detection uses it.

---

## Editing content

### Texts / translations – `messages/{locale}.json`

All user-facing text lives here; components contain no hard-coded strings. Keys are typed from `pl.json`, so a typo in a key is a TypeScript error. After adding a key to `pl.json`, add it to the other three files and run `bun run i18n:check`.

### Company data – `src/config/company.ts`

Legal name and form, address, NIP/REGON/KRS, share capital, Google Maps link, social profiles and **all contacts**, grouped by country/department. Values in `[square brackets]` are placeholders still to be filled in:

- `legalForm` – `[Legal form – Sp. z o.o. / Sp. z o.o. Sp.k.]`
- `registry.krs` – `[KRS – to fill]`
- `registry.shareCapital` – `[Share capital – to fill]` (set to `undefined` to hide the row)

NIP and REGON come from the old website.

**Phone numbers** are entered once, in E.164 (`{ number: "+48122715223", ext: "22" }`). The displayed format, the `tel:` link (`tel:+48122715223,22` – the comma makes the phone dial the extension after a pause) and the mobile/landline icon are derived from it with libphonenumber-js (`src/lib/phone.ts`).

**Contact tiles** – each group's label is in `messages/*.json → contact.groups.<id>`. Country tiles (`country: "pl" | "fr"`) are ordered and highlighted by `markets`: on `/fr` the France tile comes first with an accent, on `/pl`, `/en`, `/de` the Polish head office does.

### Projects – `src/data/projects.ts`

Each project: `{ id, images: [{ src, altKey }], titleKey, descriptionKey? }`, where `src` is an image imported from `src/assets/images/projects/`. Texts live in `messages/*.json → projects.<id>` (`title`, `alt1…`, optional `description`). To rename a project edit only `projects.<id>.title`. To add a description, add `projects.<id>.description` in every locale and set `descriptionKey: "<id>.description"`.

Titles are currently placeholders (“Realizacja 1…5”).

### Catalogues – `src/data/catalogs.ts` + `public/catalogs/`

PDFs are served statically from `public/catalogs/`. The files there now are **small placeholder PDFs** – replace them with the real catalogues (keep the file names, or update `catalogs.ts`). File size is read at build time and shown automatically. Each catalogue can have a per-locale file (`files`) and a `fallback`.

### Partners – `src/data/partners.ts`

Name, website and logo. Logos are shown in grayscale and switch to colour on hover; in dark mode they are inverted until hovered. **Hydro** (formerly Sapa) has no logo yet and is shown as a text wordmark – add `src/assets/images/partners/hydro.webp`, import it in `partners.ts` and set `logo` to show it.

### Images

Content images live in `src/assets/images/` (webp) and are **imported** in code (`import hero from "@/assets/images/hero/hero.webp"`), then rendered with `next/image` (AVIF/WebP, responsive `sizes`). Static imports give hashed URLs cached for a year (`immutable`), intrinsic sizes and blur placeholders automatically, and a missing file fails the build instead of showing a broken image. Only files that must keep a fixed URL stay in `public/` (`images/og.jpg`, `flags/`, `catalogs/`).

- To **add a new image**: put it in `src/assets/images/…` (or add an entry to the `jobs` list in `scripts/prepare-images.ts` and run `bun run images`), then import it where it is used.
- The script reads the scraped legacy sites (`site-pl/`, `site-fr/`). They are only needed to regenerate images and are excluded from the Docker build.

---

## Languages and domains

- Locales: `pl` (default), `fr`, `en`, `de`. URLs are always prefixed: `/pl`, `/fr`, `/en`, `/de`. Every locale is prerendered at build time.
- **Domain → locale mapping: the `DOMAIN_LOCALE_MAP` env variable** (parsed in `src/config/domains.ts`), e.g.

  ```bash
  DOMAIN_LOCALE_MAP=example.pl=pl,example.fr=fr
  ```

  `www.` and ports are ignored; invalid entries are skipped with an error in the server log. Unset or empty (the default) disables domain detection. Locales without a domain are reachable via the language switcher.

- Locale resolution for a URL **without** a locale prefix (`src/proxy.ts`):
  1. domain, if `DOMAIN_LOCALE_MAP` is set (`example.fr/` → `/fr`)
  2. `NEXT_LOCALE` cookie (set when the visitor switches language)
  3. `Accept-Language` header
  4. `pl`

  A URL with a prefix (`example.fr/en`) is always served as requested.

- SEO: per-locale title/description/Open Graph, `hreflang` alternates for all locales plus `x-default`, `sitemap.xml`, `robots.txt` and schema.org `LocalBusiness` data. All absolute URLs use `SITE_URL`.

---

## Project structure

```
messages/                 pl.json (source of truth), fr.json, en.json, de.json
src/assets/images/        optimised webp content images (generated, statically imported)
public/images/og.jpg      Open Graph image (fixed URL)
public/catalogs/          downloadable PDFs
public/flags/             flag SVGs (from flag-icons)
scripts/                  image pipeline, placeholder PDFs, i18n key check
src/app/[locale]/         root layout, page, not-found
src/app/sitemap.ts, robots.ts
src/components/ui/        shadcn/ui primitives
src/components/shared/    Section, SectionHeader, Lightbox, CopyButton, Logo, Flag, SocialLinks …
src/components/layout/    Navbar, LanguageSwitcher, ThemeToggle, MobileNav, Footer
src/components/sections/  Hero, About, Offer/ServiceCard, Cnc, Process, Projects/Gallery, Catalogs, Contact/ContactCard
src/config/               company.ts, domains.ts, site.ts
src/data/                 projects.ts, services.ts, catalogs.ts, partners.ts
src/i18n/                 routing, navigation, request config
src/proxy.ts              domain + locale detection
```

## Notes

- The shadcn `Carousel`, `Sheet` and `Dialog` components were adjusted so their accessible labels (“Previous slide”, “Close”) come from translations instead of hard-coded English.
- LinkedIn is not available in Simple Icons (removed at the brand's request), so its icon comes from `react-icons/fa6`.
- The logo is the best raster from the old site (312 × 73 px). In dark mode it is shown as a white monochrome version via CSS. A vector (SVG) logo would improve sharpness.
