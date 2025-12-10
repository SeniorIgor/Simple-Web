FROM node:24-bookworm-slim

# Set working directory
WORKDIR /app

# Copy dependency files first (best practice for caching)
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of your source code
COPY . .

# Build your application
RUN npm run build

# Start your app
CMD ["npm", "run", "start"]