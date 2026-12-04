# Week 9 – Advanced CI/CD Pipeline and Deployment Strategies

## Project Overview

This project demonstrates an advanced CI/CD pipeline using Jenkins, Docker, Docker Compose, and Docker Swarm.

The application contains an Nginx frontend, Node.js backend, MySQL database, and Redis service.

## Technologies Used

- Jenkins – CI/CD automation
- Git and GitHub – Source code management
- Docker – Containerization
- Docker Compose – Multi-container management
- Docker Hub – Docker image registry
- Docker Swarm – Deployment and rolling updates
- Node.js and Express – Backend application
- Nginx – Frontend web server
- MySQL – Database
- Redis – In-memory data service

## CI/CD Pipeline

The Jenkins pipeline contains these stages:

1. Checkout – Fetch source code from GitHub.
2. Registry Login – Authenticate with Docker Hub.
3. Build – Build Docker images.
4. Test – Run automated tests using Jest.
5. Package – Tag Docker images.
6. Push – Push images to Docker Hub.

## Docker Images

The following images were built and pushed to Docker Hub:

- `shubhmohare/week4-backend:1.0`
- `shubhmohare/week4-web:1.0`

## Application Deployment

Start the application locally:

```bash
docker compose up --build -d
docker compose ps
```

Frontend:
http://localhost:8081

Backend health:
http://localhost:3000/health

Backend API:
http://localhost:3000/api/status

## Docker Swarm Deployment

Initialized a local Docker Swarm cluster and deployed the backend service with two replicas.

```bash
docker service create --name week9-backend --replicas 2 --publish published=3001,target=3000 docker-week4-backend:1.0
```

Verify the service:

```bash
docker service ls
curl http://localhost:3001/health
```

## Rolling Update

Created backend image version 1.1 and updated the Swarm service.

```bash
docker build -t docker-week4-backend:1.1 ./backend

docker service update --image docker-week4-backend:1.1 --update-parallelism 1 --update-delay 10s week9-backend
```

Verified the new application version through the health endpoint.

## Rollback Strategy

Demonstrated rollback using Docker Swarm:

```bash
docker service rollback week9-backend
```

Verified that the previous version was restored.

## Blue-Green Deployment

Studied the Blue-Green deployment strategy.

Blue-Green deployment uses two separate environments:
- Blue – Current production version.
- Green – New application version.

After testing the new version in Green, traffic can be switched to it. If problems occur, traffic can be switched back to Blue.

This strategy was studied as part of the deployment concepts.

## Automated Testing

Jest automated tests were executed successfully.

Test result:
- 1 test suite passed.
- 1 test passed.

## Screenshots

Deployment and implementation screenshots are available in the `screenshots/` directory.

## Results

- Configured Jenkins CI/CD pipeline.
- Built and tested Docker images.
- Pushed images to Docker Hub.
- Deployed the backend using Docker Swarm.
- Ran two backend replicas.
- Demonstrated rolling update from version 1.0 to 1.1.
- Successfully demonstrated rollback.
- Studied Blue-Green deployment.

## Author

**Shubham Mohare**

GitHub: https://github.com/ShubhMohare

Project: https://github.com/ShubhMohare/week9-advanced-cicd-pipeline
