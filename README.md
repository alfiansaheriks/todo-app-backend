# 📝 Todo App Backend

A **RESTful API** for a Todo application built with **Express.js**, **TypeScript**, and **PostgreSQL**.

---

## 🚀 Features

- ✅ Create, read, update, and delete tasks
- 🕒 Mark tasks as complete/incomplete
- 💪 Type-safe with TypeScript
- 🐳 Containerized with Docker
- 🗄️ PostgreSQL database with proper migrations
- ⚙️ Error handling middleware
- 🌐 Environment-based configuration

---

## 📦 Prerequisites

Before starting, make sure you have:

- [Node.js](https://nodejs.org/) — **v18+** recommended
- [Bun](https://bun.sh/) — **v1.0.0+**
- [Docker](https://www.docker.com/) — _(optional, for containerization)_
- [Docker Compose](https://docs.docker.com/compose/) — _(optional, for development)_

---

## 🧭 Getting Started

### 🐳 With Docker (Recommended)

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/todo-app-backend.git
   cd todo-app-backend
   ```

2. **Copy the example environment file**

   ```bash
   cp .env.example .env
   ```

3. **Start the application and database**

   ```bash
   docker-compose up --build
   ```

4. The API will be available at  
   👉 **http://localhost:4000**

---

### 💻 Without Docker

1. **Install dependencies**

   ```bash
   bun install
   ```

2. **Set up your PostgreSQL database**  
   Update your `.env` file with the correct database credentials.

3. **Initialize the database**

   ```bash
   bun run init-db
   ```

4. **Start the development server**
   ```bash
   bun run dev
   ```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
PORT=4000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=todo_app
```

---

## 📡 API Endpoints

| Method | Endpoint         | Description       |
| :----- | :--------------- | :---------------- |
| GET    | `/api/tasks`     | Get all tasks     |
| GET    | `/api/tasks/:id` | Get a single task |
| POST   | `/api/tasks`     | Create a new task |
| PUT    | `/api/tasks/:id` | Update a task     |
| DELETE | `/api/tasks/:id` | Delete a task     |

---

## 🧑‍💻 Development Commands

| Command         | Description              |
| :-------------- | :----------------------- |
| `bun run dev`   | Start development server |
| `bun run build` | Build the project        |
| `bun run start` | Run in production mode   |

---

## 📁 Project Structure

```
src/
├── config/        # Configuration files
├── controllers/   # Route controllers
├── middleware/    # Express middleware
├── repositories/  # Database operations
├── routes/        # Route definitions
├── services/      # Business logic
└── types/         # TypeScript types
```
