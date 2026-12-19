# ========================================
# Stage 1: Install dependencies
# ========================================

FROM oven/bun:1.4.5 AS dependencies

WORKDIR /app

COPY package.json bun.lock ./

COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
COPY packages/db/package.json ./packages/db/

RUN bun install --frozen-lockfile


# ========================================
# Stage 2: Build React frontend
# ========================================

FROM dependencies AS frontend-builder

COPY apps/frontend ./apps/frontend

WORKDIR /app/apps/frontend

RUN bun run build

RUN test -f dist/index.html


# ========================================
# Stage 3: Generate Prisma Client
# ========================================

FROM dependencies AS prisma-builder

COPY packages/db ./packages/db

WORKDIR /app/packages/db

RUN DATABASE_URL="postgresql://build:build@localhost:5432/build" \
    bunx --bun prisma generate


# ========================================
# Stage 4: Production runtime
# ========================================

FROM oven/bun:1.4.5 AS runtime

WORKDIR /app

COPY package.json bun.lock ./

COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
COPY packages/db/package.json ./packages/db/

RUN bun install --frozen-lockfile --omit dev \
    --filter './apps/backend' \
    --filter './packages/db'

# Copy database package

COPY packages/db ./packages/db

# Copy generated Prisma Client

COPY --from=prisma-builder \
    /app/packages/db/generated \
    ./packages/db/generated

# Copy backend source code

COPY apps/backend ./apps/backend

# Copy compiled React application

COPY --from=frontend-builder \
    /app/apps/frontend/dist \
    ./apps/backend/dist

WORKDIR /app/apps/backend

ENV NODE_ENV=production

ENV SERVE_FRONTEND=true

ENV PORT=4000

USER bun

EXPOSE 4000

CMD ["bun", "index.ts"]