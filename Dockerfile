FROM node:24-alpine AS deps

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

FROM node:24-alpine AS builder

WORKDIR /app

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_SONG_WATCH_URL
ARG NEXT_PUBLIC_DOWNLOAD_SERVICE_URL
ARG NEXT_PUBLIC_SONG_IMAGE_HOSTNAME
ARG NEXT_PUBLIC_AVATAR_IMAGE_HOSTNAME
ARG NEXT_PUBLIC_AVATAR_IMAGE_PATHNAME
ARG NEXT_PUBLIC_GOOGLE_AVATAR_IMAGE_HOSTNAME
ARG NEXT_PUBLIC_S3_AVATAR_IMAGE_HOSTNAME
ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID

ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules

COPY . . 

RUN yarn build

FROM node:24-alpine AS runner

WORKDIR /app

ENV HOSTNAME=0.0.0.0 

COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node

EXPOSE 3000

CMD ["node", "server.js"]