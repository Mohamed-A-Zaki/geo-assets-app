# syntax=docker/dockerfile:1

# Build context: repository root (monorepo). See docker-compose.yml.
FROM node:24-alpine AS base
WORKDIR /app
ENV CI=true

# Build tools for native modules such as argon2 on Alpine.
RUN apk add --no-cache libc6-compat python3 make g++

# Root manifests and every workspace manifest needed by npm ci.
COPY package.json package-lock.json turbo.json tsconfig.json ./
COPY apps/api/package.json ./apps/api/package.json
COPY apps/web/package.json ./apps/web/package.json
COPY packages ./packages

RUN npm ci

# Application sources. Bind mounts replace them during development.
COPY apps ./apps

FROM base AS development
ENV NODE_ENV=development
EXPOSE 3000
CMD ["npm", "run", "dev", "--workspace", "@geo/api"]
