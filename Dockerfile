# Multi-stage build for Gatsby
FROM node:24-alpine AS builder

WORKDIR /app

# Install Gatsby CLI
RUN npm install -g gatsby-cli

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Build Gatsby site
RUN npm run build

# Production stage with Nginx
FROM nginx:alpine

# Install curl for healthcheck
RUN apk add --no-cache curl

# Copy built static files
COPY --from=builder /app/public /usr/share/nginx/html

# Copy nginx configuration
COPY nginx/gatsby.conf /etc/nginx/conf.d/default.conf

# Create a health check page
RUN echo 'OK' > /usr/share/nginx/html/health

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD curl -f http://localhost/health || exit 1

CMD ["nginx", "-g", "daemon off;"]