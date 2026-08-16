FROM node:22-alpine

WORKDIR /app

# Copy package manifests first to leverage Docker layer caching
COPY package*.json ./

# Install all dependencies (including devDependencies like tsx)
RUN npm ci

# Copy configuration and source files
COPY tsconfig.json ./
COPY src/ ./src/

EXPOSE 5000

# Start development mode using tsx watch
CMD ["npm", "run", "dev"]