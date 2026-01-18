This project is a full-stack CRUD (Create, Read, Update, Delete) web application.
The application demonstrates end-to-end functionality using:

Spring Boot (Java 17) for the backend REST API

React + TypeScript (Vite) for the frontend

GitHub Codespaces with a Dev Container for a consistent development environment

🛠️ Technology Stack
Backend

Java 17 (LTS)

Spring Boot 3

Spring Data JPA

H2 In-Memory Database

Maven

Frontend

React 18

TypeScript

Vite

Fetch API

Development Environment

GitHub Codespaces

Dev Container (.devcontainer/devcontainer.json)

Node.js 20

🚀 Running the Project Using GitHub Codespaces
1️⃣ Open in Codespaces

Fork this repository

Open the forked repository on GitHub

Click Code → Open with Codespaces → New Codespace

▶️ Steps to Start Backend and Frontend
🔹 Start Backend (Spring Boot)

Open a terminal in Codespaces and run:
cd backend
./mvnw spring-boot:run

Start Frontend (React + TypeScript):
cd frontend
npm run dev 

| Method | Endpoint          | Description             |
| ------ | ----------------- | ----------------------- |
| GET    | `/api/books`      | Retrieve all books      |
| GET    | `/api/books/{id}` | Retrieve a book by ID   |
| POST   | `/api/books`      | Create a new book       |
| PUT    | `/api/books/{id}` | Update a book (full)    |
| PATCH  | `/api/books/{id}` | Update a book (partial) |
| DELETE | `/api/books/{id}` | Delete a book           |

