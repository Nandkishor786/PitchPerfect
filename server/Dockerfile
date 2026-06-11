# Stable Node LTS
FROM node:20-alpine

# App directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install prod deps
RUN npm install --production

# Copy source
COPY . .

# Expose backend port
EXPOSE 5000

# Start backend
CMD ["node", "src/server.js"]
