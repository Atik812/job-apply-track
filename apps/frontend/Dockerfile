# ==================================
# Stage 1: Build React Application
# ==================================

FROM oven/bun:1.4.5 AS builder

WORKDIR /app

# Copy workspace configuration
COPY package.json bun.lock ./

# Copy workspace package files
COPY apps/frontend/package.json ./apps/frontend/
COPY apps/backend/package.json ./apps/backend/
COPY packages/db/package.json ./packages/db/

# Install dependencies
RUN bun install --frozen-lockfile

# Copy frontend source code
COPY apps/frontend ./apps/frontend

WORKDIR /app/apps/frontend

# Generate production build
RUN bun run build

# Verify generated HTML
RUN test -f dist/index.html


# ==================================
# Stage 2: Nginx Runtime
# ==================================

FROM nginx:alpine AS runtime

# Remove default nginx files
RUN rm -rf /usr/share/nginx/html/*

# Copy custom nginx configuration
COPY apps/frontend/nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled frontend
COPY --from=builder /app/apps/frontend/dist/ /usr/share/nginx/html/

EXPOSE 51732

CMD ["nginx", "-g", "daemon off;"]