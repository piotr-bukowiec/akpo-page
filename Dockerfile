# syntax=docker/dockerfile:1

# ---- 1. Dependencies -------------------------------------------------------
FROM oven/bun:1.4 AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ---- 2. Build --------------------------------------------------------------
FROM oven/bun:1.4 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Public origin for canonical URLs, hreflang and the sitemap. Pages are prerendered,
# so it is baked in at build time (see .env.example).
ARG SITE_URL=http://localhost:3000
ENV SITE_URL=${SITE_URL}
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
