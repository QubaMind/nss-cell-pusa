# Backend Dockerfile (production)
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY backend/package.json ./backend/
COPY shared/package.json ./shared/
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile
COPY backend ./backend
COPY shared ./shared
WORKDIR /app/backend
RUN pnpm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/backend/dist ./dist
COPY --from=builder /app/backend/package.json ./
RUN npm install -g pnpm && pnpm install --prod
ENV NODE_ENV=production
EXPOSE 5000
CMD ["node", "dist/index.js"]
