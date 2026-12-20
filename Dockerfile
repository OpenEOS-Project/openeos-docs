# syntax=docker/dockerfile:1

############################################
# Stage 1 – Build the static Docusaurus site
############################################
FROM node:24-alpine AS build

# pnpm via corepack
RUN corepack enable && corepack prepare pnpm@11.5.0 --activate

WORKDIR /app

# Install dependencies first (better layer caching).
# DANGEROUSLY_ALLOW_ALL_BUILDS skips pnpm's interactive build-script approval
# gate (ERR_PNPM_IGNORED_BUILDS) for a clean, non-interactive CI install.
# pnpm-workspace.yaml references the patches directory (patchedDependencies),
# so it has to be present before the install.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY patches ./patches
RUN PNPM_CONFIG_DANGEROUSLY_ALLOW_ALL_BUILDS=true pnpm install --frozen-lockfile

# Copy the rest and build both locales (de + en)
COPY . .
# Target of the footer link "Quellcode (AGPL-3.0)" (AGPL-3.0 section 13)
ARG SOURCE_URL=https://github.com/OpenEOS-Project
ENV SOURCE_URL=$SOURCE_URL
# Website (legal pages) and app linked from navbar/footer; staging builds
# pass https://staging.openeos.de and https://app.staging.openeos.de
ARG WEBSITE_URL=https://openeos.de
ARG APP_URL=https://app.openeos.de
ENV WEBSITE_URL=$WEBSITE_URL
ENV APP_URL=$APP_URL
# "true" shows the Cloud-TSE "coming soon" note (hosted service without
# Cloud-TSE yet); production builds pass "true", staging "false"
ARG TSE_COMING_SOON=false
ENV TSE_COMING_SOON=$TSE_COMING_SOON
# "true"/"false" shows/hides the "coming soon" note of the automatic tax
# office notification (ELSTER); empty follows TSE_COMING_SOON
ARG KASSENMELDUNG_COMING_SOON=
ENV KASSENMELDUNG_COMING_SOON=$KASSENMELDUNG_COMING_SOON
# Call the Docusaurus binary directly to avoid pnpm's dependency-status check
RUN node ./node_modules/@docusaurus/core/bin/docusaurus.mjs build

############################################
# Stage 2 – Serve with nginx
############################################
FROM nginx:1.30-alpine AS runtime

# Security updates of the base image; drop the default site config and
# add ours
# hadolint ignore=DL3017
RUN apk upgrade --no-cache \
 && rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/openeos-docs.conf

# Static output (de at /, en at /en/)
COPY --from=build /app/build /usr/share/nginx/html
# License texts travel with the image (AGPL-3.0-or-later)
COPY --from=build /app/LICENSE /app/NOTICE /usr/share/licenses/openeos-docs/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
