# Use Node.js 20 to satisfy Next.js requirements
FROM node:20-alpine

# Install curl for the mandatory healthcheck (Requirement 1)
RUN apk add --no-cache curl

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Build the Next.js application
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Start the application
CMD ["npm", "start"]