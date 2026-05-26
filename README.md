# Real Estate 3-Tier DevOps Project

## 🚀 Project Overview

This is a complete 3-tier real estate web application deployed using Docker, Docker Compose, and AWS EC2.

The application allows customers to submit property inquiries which are stored inside a MySQL database.

---

# 🛠️ Tech Stack

## Frontend
- React
- Vite
- Nginx

## Backend
- Node.js
- Express.js

## Database
- MySQL

## DevOps Tools
- Docker
- Docker Compose
- AWS EC2
- Linux

---

# 📌 Features

- Customer inquiry form
- Frontend to Backend API communication
- Backend to MySQL integration
- Dockerized multi-container architecture
- Persistent database storage
- Nginx deployment
- Real-world DevOps troubleshooting

---

# 🐳 Docker Commands

## Build Containers

```bash
docker compose up --build
```

## Stop Containers

```bash
docker compose down
```

## Check Running Containers

```bash
docker ps
```

## Check Logs

```bash
docker logs real-estate-backend
```

---

# ⚡ Problems Solved

## 1. Frontend Build Failure
Fixed missing `index.html` issue.

## 2. MySQL Connection Failure
Solved database startup timing issue.

## 3. ECONNREFUSED Error
Implemented `wait-for-it.sh` script for service dependency handling.

---

# ☁️ Deployment

Successfully deployed on AWS EC2 instance using Docker Compose.

---

# 📂 Project Structure

```bash
frontend/
backend/
docker-compose.yml
wait-for-it.sh
README.md
```

---

# 📸 Result

Customer inquiry data is successfully stored inside MySQL database.

---

# 👨‍💻 Author

Virendra Singh Jadon

LinkedIn:
www.linkedin.com/in/virendra-singh-jadon-3aa296258
