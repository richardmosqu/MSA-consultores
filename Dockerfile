# Imagen de producción para Railway. Requiere `output: 'standalone'` en next.config.ts (ya configurado).
# From https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile

FROM node:22.23.5-alpine AS base

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then corepack enable pnpm && pnpm i --frozen-lockfile; \
  else echo "Lockfile not found." && exit 1; \
  fi


# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# El build no se conecta a la base de datos (las páginas se generan en la primera visita),
# pero Payload necesita valores definidos para cargar su configuración.
ARG PAYLOAD_SECRET=build-placeholder
ARG DATABASE_URL=postgres://build:build@localhost:5432/build
ARG NEXT_PUBLIC_SERVER_URL
# Propuesta de diseño por defecto (impacto | cercana | editorial | institucional) y modo demo (1 = selector visible).
# Son NEXT_PUBLIC_*: se fijan al compilar.
ARG NEXT_PUBLIC_DESIGN
ARG NEXT_PUBLIC_DEMO
ENV PAYLOAD_SECRET=$PAYLOAD_SECRET DATABASE_URL=$DATABASE_URL NEXT_PUBLIC_SERVER_URL=$NEXT_PUBLIC_SERVER_URL \
    NEXT_PUBLIC_DESIGN=$NEXT_PUBLIC_DESIGN NEXT_PUBLIC_DEMO=$NEXT_PUBLIC_DEMO

# Next.js collects completely anonymous telemetry data about general usage.
# Learn more here: https://nextjs.org/telemetry
# Uncomment the following line in case you want to disable telemetry during the build.
ENV NEXT_TELEMETRY_DISABLED=1

RUN \
  if [ -f yarn.lock ]; then yarn run build; \
  elif [ -f package-lock.json ]; then npm run build; \
  elif [ -f pnpm-lock.yaml ]; then corepack enable pnpm && pnpm run build; \
  else echo "Lockfile not found." && exit 1; \
  fi

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Remove this line if you do not have this folder
COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000

# server.js is created by next build from the standalone output
# https://nextjs.org/docs/pages/api-reference/next-config-js/output
# Al arrancar, Payload aplica las migraciones pendientes (prodMigrations en payload.config.ts).
CMD ["sh", "-c", "HOSTNAME=0.0.0.0 node server.js"]
