FROM node:22-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/frontend/package.json ./apps/frontend/
COPY apps/cms/package.json ./apps/cms/

ENV NODE_ENV=development
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/cms ./apps/cms
COPY apps/shared ./apps/shared
COPY apps/frontend/package.json ./apps/frontend/
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/cms/node_modules ./apps/cms/node_modules

WORKDIR /app/apps/cms
RUN cp ../shared/locales.json config/supported-locales.json
ENV STRAPI_TELEMETRY_DISABLED=true
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
# Monorepo: pg & driver DB ada di apps/cms/node_modules, knex di root node_modules
ENV NODE_PATH=/app/apps/cms/node_modules:/app/node_modules

COPY package.json package-lock.json ./
COPY apps/frontend/package.json ./apps/frontend/
COPY apps/cms/package.json ./apps/cms/
COPY --from=builder /app/apps/cms ./apps/cms
COPY --from=builder /app/apps/shared ./apps/shared

# Install production deps for CMS workspace only (hoists pg ke node_modules yang benar)
RUN npm ci --workspace=cms --omit=dev

WORKDIR /app/apps/cms
EXPOSE 1337
CMD ["npm", "run", "start"]
