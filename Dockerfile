# Use unprivileged Nginx image
FROM nginx:latest

# Copy website files
COPY . /usr/share/nginx/html/

# Expose web server port
EXPOSE 80
