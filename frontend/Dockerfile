# Movie Explorer — frontend image (multi-stage: build with Node, serve with nginx).

# --- Build stage ---------------------------------------------------------------
FROM node:20-alpine AS build
WORKDIR /app

# Install dependencies from the lockfile for reproducible builds.
COPY package.json package-lock.json ./
RUN npm ci

# Copy sources and run the full pipeline: lint + unit tests + type-check + bundle.
# (The `build` npm script chains all of these — see package.json.)
COPY . .
RUN npm run build

# --- Serve stage ---------------------------------------------------------------
FROM nginx:1.27-alpine AS serve

# SPA routing + reverse-proxy of /api to the backend service.
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
