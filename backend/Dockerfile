# 1. Base image (Node installed already)
FROM node:20-alpine

# 2. Create app folder inside container
WORKDIR /app

# 3. Copy package files first (for caching)
COPY package*.json ./

# 4. Install dependencies inside container
RUN npm install

# 5. Copy all your code
COPY . .

# 6. Expose port (same as your app)
EXPOSE 3000

# 7. Start the app
CMD ["npm", "start"]
