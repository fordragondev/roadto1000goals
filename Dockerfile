# Node dev environment for the site (no local Node install needed).
# Usage: see "Docker" in README.md.
FROM node:22-bookworm-slim

WORKDIR /app

# Install dependencies first so they are cached between source changes.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

EXPOSE 4321
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
