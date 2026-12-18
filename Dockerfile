# syntax=docker/dockerfile:1

# Stage 1: build the static site.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# The commit shown in the footer and reported by /health. CI passes the full SHA.
ARG GIT_SHA=dev
ENV GIT_SHA=$GIT_SHA
RUN npm run build

# Stage 2: serve it with nginx as a non-root user (UID 101) on port 8080.
FROM nginxinc/nginx-unprivileged:stable-alpine
LABEL org.opencontainers.image.title="PromptBuilder" \
      org.opencontainers.image.description="Builds specification-aligned AI prompts for teachers and students." \
      org.opencontainers.image.source="https://github.com/MrHallKSC/promptbuilder"
# "production" or "staging". Set it in the Unraid template; staging shows a banner.
ENV APP_ENV=production
# The image renders templates/*.template into conf.d when it starts, filling in ${APP_ENV}.
COPY docker/nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY docker/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
# Unraid and Docker show the container as healthy or unhealthy.
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/health || exit 1
