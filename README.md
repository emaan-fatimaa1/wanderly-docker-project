# 🌍 Wanderly – Dockerized Web Application

A responsive travel-themed web application containerized using Docker and served through Nginx.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=flat&logo=nginx&logoColor=white)

## 📌 Project Overview

Wanderly is a responsive travel-themed web application designed to showcase destinations through an attractive and user-friendly interface.

The application is containerized using Docker and served through an Nginx web server. Docker Compose is used to manage the application container, making the deployment process simple and consistent.


## 🛠️ Technologies Used

- **HTML5** – For structuring the web application.
- **CSS3** – For styling and responsive design.
- **JavaScript** – For interactive functionality.
- **Docker** – For containerizing the application.
- **Docker Compose** – For defining and managing the application container.
- **Nginx** – For serving the web application.
- **Git & GitHub** – For version control and source code management.


## ⚙️ Project Features

- Responsive travel-themed web application.
- Dockerfile for building a custom application image.
- Nginx configured to serve the application.
- Docker Compose for defining and managing the container.
- Port mapping to access the application locally.
- Docker health check to monitor container status.
- Docker image published on Docker Hub.


## 🐳 Docker Architecture

The application follows a simple Docker-based deployment architecture.

```text
       User Browser
            |
            | http://localhost:8080
            |
            ▼
     Docker Container
            |
            ▼
       Nginx Server
            |
            ▼
     Application Files
```

**How it works:**

1. The application files are packaged into a Docker image using the Dockerfile.
2. Docker Compose creates and manages the application container.
3. Nginx serves the application inside the container.
4. Port mapping (`8080:80`) allows users to access the application through their browser.
5. Docker health check monitors the container's health status.

## 🧪 Additional Docker Practice

During this project, I also practiced:

- Docker container lifecycle management.
- Docker image building, tagging and versioning.
- Bind mounts and volume mapping.
- Docker networking and container communication.
- Environment variables and restart policies.
- Container inspection and log monitoring.
- Health checks and troubleshooting.
- Docker Hub authentication, image pushing and pulling.


## 🚀 Getting Started

### Prerequisites

Make sure the following tools are installed:

- Docker Desktop
- Git

### Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/emaan-fatimaa1/wanderly-docker-project.git
```

**2. Navigate to the project directory**

```bash
cd wanderly-docker-project
```

**3. Build and start the container**

```bash
docker compose up -d --build
```

**4. Access the application**

Open your browser and visit:

```text
http://localhost:8080
```

### Stop the Application

To stop and remove the running container:

```bash
docker compose down
```



## 🐳 Docker Hub Image

The Docker image is published on Docker Hub and can be pulled using the following command.

**Pull the image:**

```bash
docker pull emaanfatimaaa/wanderly:latest
```

**Docker Hub Repository:** [emaanfatimaaa/wanderly](https://hub.docker.com/repository/docker/emaanfatimaaa/wanderly/general)


## 📸 Screenshots

### Application Preview

![Wanderly Application](screenshots/Screenshot%202026-11-30%20184852.png)

### Docker Hub Repository

![Docker Hub Repository](screenshots/Screenshot%202026-11-30%20183142.png)

### Docker Image Publishing

![Docker Push](screenshots/Screenshot%202026-11-30%20184954.png)
