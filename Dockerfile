# syntax=docker/dockerfile:1

# ---- 1. Dependencies -------------------------------------------------------
FROM oven/bun:1.4 AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile --network-concurrency 8

# ---- 2. Build --------------------------------------------------------------
FROM oven/bun:1.4 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Public origin for canonical URLs, hreflang and the sitemap. Pages are prerendered,
# so it is baked in at build time (see .env.example).
ARG SITE_URL=http://localhost:3000
ENV SITE_URL=${SITE_URL}
# Required: public base URL of the object storage (Cloudflare R2) with the catalogue PDFs. NEXT_PUBLIC_*
# is inlined into the client bundle at build time, so the build fails without it.
ARG NEXT_PUBLIC_STORAGE_URL
RUN test -n "$NEXT_PUBLIC_STORAGE_URL" || (echo "NEXT_PUBLIC_STORAGE_URL build arg is required (see .env.example)" >&2 && exit 1)
ENV NEXT_PUBLIC_STORAGE_URL=${NEXT_PUBLIC_STORAGE_URL}
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

# ---- 3. Runtime (standalone output only) ----------------------------------
FROM oven/bun:1.4-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=build --chown=bun:bun /app/public ./public
COPY --from=build --chown=bun:bun /app/.next/standalone ./
COPY --from=build --chown=bun:bun /app/.next/static ./.next/static
USER bun
EXPOSE 3000
CMD ["bun", "server.js"]
