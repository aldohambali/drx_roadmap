# Use a Node.js base image. A lightweight version like 'alpine' is a good practice.
FROM node:18-alpine

# Set the working directory inside the container. All subsequent commands will be run from here.
WORKDIR /usr/src/app

# Copy the package.json and package-lock.json files. This is a best practice to leverage Docker's build cache.
# If these files don't change, Docker won't re-run the 'npm install' step.
COPY package*.json ./

# Install project dependencies.
RUN npm install

# Copy the rest of the application's source code into the container.
COPY . .

# Expose the port that the app will run on.
EXPOSE 3000

# Specify the command to run the application.
CMD ["npm", "start"]