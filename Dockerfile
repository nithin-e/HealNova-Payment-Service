# ---------- Stage 1: Build ----------
FROM node:22-alpine AS builder


WORKDIR /app


COPY package*.json ./

RUN npm ci


COPY . .


RUN npm run build


# ---------- Stage 2: Runtime ----------
FROM node:22-alpine AS runner


ENV NODE_ENV=production

WORKDIR /app


COPY package*.json ./

RUN npm ci --omit=dev


COPY --from=builder /app/dist ./dist


EXPOSE 9000

CMD ["node", "dist/server.js"]
