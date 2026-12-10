# syntax=docker/dockerfile:1

# Build context: repository root (monorepo). See docker-compose.yml.
FROM node:24-alpine AS base
WORKDIR /app
ENV CI=true

RUN apk add --no-cache libc6-compat python3 make g++

COPY package.json package-lock.json turbo.json tsconfig.json ./
COPY apps/api/package.json ./apps/api/package.json
COPY apps/web/package.json ./apps/web/package.json
COPY packages ./packages

RUN npm ci

COPY apps ./apps

FROM base AS development
ENV NODE_ENV=development
EXPOSE 5173
CMD ["npm", "run", "dev", "--workspace", "@geo/web", "--", "--host", "0.0.0.0", "--port", "5173"]
