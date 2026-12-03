# -------- deps --------
FROM node:22.23.4-alpine AS deps
WORKDIR /app

COPY package*.json ./
RUN npm i --legacy-peer-deps


# -------- build --------
FROM node:22.23.4-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production

RUN npm run build

# Collect whichever Next.js config exists.
# This does not fail if a particular config filename is missing.
RUN mkdir -p /next-config && \
    for file in next.config.js next.config.mjs next.config.ts; do \
      if [ -f "$file" ]; then \
        cp "$file" /next-config/; \
      fi; \
    done


# -------- runner --------
FROM node:22.23.4-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

# Copy whichever next.config.* file exists.
COPY --from=builder /next-config/ ./

CMD ["npx", "next", "start", "--port", "3000"]