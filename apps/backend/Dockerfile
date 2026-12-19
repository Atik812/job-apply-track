# ==================================
# Stage 1: Builder
# ==================================

FROM oven/bun:1.4.5 AS builder

WORKDIR /app

COPY package.json bun.lock ./

COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
COPY packages/db/package.json ./packages/db/

RUN bun install --frozen-lockfile

COPY packages/db ./packages/db

WORKDIR /app/packages/db

RUN DATABASE_URL="postgresql://build:build@localhost:5432/build" \
    bunx --bun prisma generate


# ==================================
# Stage 2: Production Runtime
# ==================================

FROM oven/bun:1.4.5 AS runtime

WORKDIR /app

COPY package.json bun.lock ./

COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
COPY packages/db/package.json ./packages/db/

RUN bun install --frozen-lockfile --omit dev \
    --filter './apps/backend' \
    --filter './packages/db'

COPY packages/db ./packages/db

COPY --from=builder /app/packages/db/generated ./packages/db/generated

COPY apps/backend ./apps/backend

WORKDIR /app/apps/backend

ENV NODE_ENV=production

USER bun

EXPOSE 4000

CMD ["bun", "index.ts"]