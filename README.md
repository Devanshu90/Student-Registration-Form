# Student Registration Management System

A full-stack web application for managing student registrations. The system allows students to submit registration forms and administrators to view, search, update, approve, reject, and delete student records.

The project is built using **React, TypeScript, Node.js, Express.js, and Tailwind CSS**, following a structured backend architecture based on REST APIs and object-oriented programming principles.

## Features

### Student Registration
- Register students through an interactive form.
- Collect student details such as name, email, phone number, age, course, and address.
- Validate user input on both frontend and backend.
- Prevent duplicate email registrations.

### Student Management
- View all registered students.
- Search students by name, email, or course.
- Filter students by registration status.
- Approve or reject pending registrations.
- Edit existing student information.
- Delete student records.

### Dashboard
- View total registered students.
- Monitor approved, pending, and rejected registrations.
- View recent student registrations.

### Additional Features
- Responsive user interface.
- RESTful API architecture.
- Type-safe development using TypeScript.
- Centralized error handling.
- Modular and maintainable project structure.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Icons | Lucide React |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Language | TypeScript |
| Validation | Zod |
| Database | In-memory repository (MongoDB integration planned) |
| Development Tools | npm, Git, VS Code |

## Project Structure

```text
Student Registration Form/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   │
│   │   ├── controllers/
│   │   │   └── StudentController.ts
│   │   │
│   │   ├── domain/
│   │   │   └── Student.ts
│   │   │
│   │   ├── middlewares/
│   │   │   └── errorMiddleware.ts
│   │   │
│   │   ├── models/
│   │   │   └── Student.ts
│   │   │
│   │   ├── repositories/
│   │   │   └── StudentRepository.ts
│   │   │
│   │   ├── routes/
│   │   │   └── studentRoutes.ts
│   │   │
│   │   ├── services/
│   │   │   └── StudentService.ts
│   │   │
│   │   ├── validators/
│   │   │   └── studentValidator.ts
│   │   │
│   │   └── server.ts
│   │
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── AppLayout.tsx
│   │   │
│   │   ├── data/
│   │   │   └── mockStudents.ts
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Students.tsx
│   │   │   └── RegisterStudent.tsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   └── studentService.ts
│   │   │
│   │   ├── types/
│   │   │   └── student.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   │
│   ├── .env
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd "Student Registration Form"
```

### 2. Setup the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

Health check endpoint:

```text
http://localhost:5000/api/health
```

### 3. Setup the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open this URL in your browser to access the application.

## REST API Endpoints

The backend exposes the following RESTful API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Register a new student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update student details |
| PATCH | `/api/students/:id/status` | Update registration status |
| DELETE | `/api/students/:id` | Delete a student |
| GET | `/api/health` | Check server health |

### Registration Status

Each student registration can have one of three statuses:

- `pending` – Registration is awaiting approval.
- `approved` – Registration has been approved.
- `rejected` – Registration has been rejected.

## Backend Architecture

The backend follows a modular architecture inspired by the MVC pattern and layered design.

| Layer | Responsibility |
|---|---|
| Routes | Defines API endpoints and request validation |
| Controllers | Handles HTTP requests and responses |
| Services | Contains business logic |
| Repositories | Manages student data operations |
| Domain | Defines the Student entity and its behavior |
| Validators | Validates incoming request data |
| Middlewares | Handles errors centrally |

### Object-Oriented Programming

The project applies important OOP concepts:

- **Encapsulation:** Student properties are maintained using private fields and controlled access through methods.
- **Abstraction:** Business operations are separated from HTTP handling and data storage.
- **Inheritance:** Used where appropriate for shared behavior, such as custom error classes.
- **Polymorphism:** Can be extended through interchangeable repository implementations.

### Design Principles and Patterns

The project uses or incorporates ideas from:

- **MVC Architecture:** Separates request handling, business logic, and data management.
- **Repository Pattern:** Separates data access from business logic.
- **Dependency Injection:** Services receive their repository dependencies through constructors.
- **Service Layer:** Keeps business logic independent of HTTP controllers.
- **Singleton-like Instance Management:** Shared repository and service instances maintain in-memory data during application execution.

## Current Database Implementation

The backend currently uses an in-memory repository for storing student records.

This allows the application to demonstrate and test REST API operations without requiring a database connection.

**Note:** Student records are stored temporarily in application memory and will be lost when the backend server restarts.

MongoDB and Mongoose integration can be added in a future development phase.

## Future Improvements

- Integrate MongoDB for persistent data storage.
- Implement authentication and role-based authorization.
- Add pagination and advanced filtering.
- Add detailed student profile pages.
- Implement toast notifications for user actions.
- Improve mobile navigation and responsiveness.
- Add automated backend and frontend tests.
- Deploy the frontend and backend.

## Learning Objectives

This project is designed to provide practical experience with:

- Full-stack web development.
- TypeScript in frontend and backend applications.
- REST API development and integration.
- Object-oriented programming.
- MVC and layered architecture.
- Repository and service design patterns.
- Form validation and centralized error handling.
- React component-based development.

## Author

**Devanshu Aslaliya**

B.Tech – Computer Science and Engineering

GitHub: [Devanshu90](https://github.com/Devanshu90)

---

*Developed as a learning project to understand full-stack development, REST APIs, TypeScript, OOP concepts, and software design principles.*
