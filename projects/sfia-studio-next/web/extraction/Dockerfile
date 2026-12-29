FROM node:24-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends \
    libreoffice-writer \
    libreoffice-calc \
    libreoffice-impress \
    tesseract-ocr \
    tesseract-ocr-fra \
    tesseract-ocr-eng \
    poppler-utils \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY scripts/extraction-worker.ts ./scripts/extraction-worker.ts
COPY scripts/extract-stdin.ts ./scripts/extract-stdin.ts
COPY src ./src
RUN chown -R node:node /app

ENV NODE_ENV=production
ENV SFIA_EXTRACTION_WORKER_PORT=3410
ENV SFIA_EXTRACTION_INLINE=1
EXPOSE 3410

# No database URL, no Studio secrets, no host mounts.
USER node
CMD ["npx", "tsx", "scripts/extraction-worker.ts"]
