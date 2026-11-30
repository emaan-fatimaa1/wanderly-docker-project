# Use unprivileged Nginx image
FROM nginxinc/nginx-unprivileged:latest

# Copy website files
COPY . /usr/share/nginx/html/

# Expose web server port
EXPOSE 8080