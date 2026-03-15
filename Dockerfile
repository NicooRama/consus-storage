# Stage 1 – builder
FROM node:18-alpine AS builder

RUN apk add --no-cache git

ARG BITBUCKET_TOKEN
ARG BRANCH=master

WORKDIR /build

RUN git clone --branch ${BRANCH} --depth 1 \
    https://NicooRama:${BITBUCKET_TOKEN}@bitbucket.org/NicooRama/consus-storage.git .

RUN npm ci
RUN npm run build

# Stage 2 – production
FROM node:18-alpine AS production

WORKDIR /app

COPY --from=builder /build/package.json ./package.json
COPY --from=builder /build/package-lock.json ./package-lock.json

RUN npm ci --omit=dev --ignore-scripts

COPY --from=builder /build/dist ./dist

RUN mkdir -p public

EXPOSE 9614

CMD ["node", "dist/app.js"]
