# Use official nginx image as base
FROM nginx:alpine

# Set maintainer label
LABEL maintainer="your-email@example.com"
LABEL description="Simple web server for Docker learning"

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy our website files to nginx html directory
COPY src/ /usr/share/nginx/html/

# Create custom nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port 80
EXPOSE 80

# Start nginx server
CMD ["nginx", "-g", "daemon off;"]