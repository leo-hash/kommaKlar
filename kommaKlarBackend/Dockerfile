# Base stage
FROM node:lts-alpine AS base
LABEL authors="leo"

# Set the working directory
WORKDIR /kommaKlarBackend

# Copy package.json and install dependencies
COPY package.json /kommaKlarBackend
RUN npm install

# Copy the application source code
COPY . /kommaKlarBackend

# TODO: KISS -> production later
#ARG NODE_ENV=development
#ENV NODE_ENV=${NODE_ENV}

# Set default environment to production
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

## Install development dependencies only in development mode
#RUN if [ "$NODE_ENV" = "development" ]; then npm install --only=dev; fi

# Expose the application port
EXPOSE 3000

# Start the application in the appropriate mode
CMD ["sh", "-c", "node server.js"]
