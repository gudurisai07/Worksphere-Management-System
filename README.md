# WorkSphere Management System

A full-stack **WorkSphere Employee & HR Management System** built with **Spring Boot (Java 21)** and **React + Vite**.

## Overview

WorkSphere provides role-based workflows for **HR Admins** and **Managers** to manage employee records, profiles, and onboarding:

- **HR Dashboard & Admin Portal**: View and manage employee records, search/filter employees, and oversee manager accounts.
- **Manager Registration & Login**: Account registration and authentication flows, including Google Auth modal support and EmailJS notifications.
- **Employee Management**: Create, update, search, and delete employee profiles with image upload and photo cropping powered by **Cloudinary**.
- **API Documentation**: Interactive OpenAPI / Swagger UI via `springdoc-openapi`.

## Tech Stack

### Backend (`Employee/`)
- **Java 21** & **Spring Boot 4.1.1** (`spring-boot-starter-webmvc`, `spring-boot-starter-data-jpa`)
- **PostgreSQL / MySQL** (`postgresql`, `mysql-connector-j`)
- **Cloudinary SDK** (`cloudinary-http5`) for image upload & storage
- **Springdoc OpenAPI** (`3.1.0`) for Swagger UI
- **Lombok** & **Docker** (`Dockerfile`)

### Frontend (`employee-frontend/`)
- **React 19** (`19.2.0`) & **Vite 7** (`7.0.0`)
- **Axios** (`1.15.1`) for API communication
- **EmailJS** (`@emailjs/browser`)

## Project Structure

```text
Worksphere-Management-System/
├── Employee/                         # Spring Boot backend
│   ├── Dockerfile
│   ├── pom.xml
│   ├── mvnw / mvnw.cmd
│   ├── run.bat
│   └── src/main/
│       ├── java/com/project/Employee/
│       │   ├── config/               # Cloudinary, CORS, Database config
│       │   ├── controller/           # Employee, HR Admin, Manager Account, Upload, Home
│       │   ├── entity/               # HrAdmin, Manager, ManagerAccount
│       │   ├── exception/            # Global exception handling
│       │   ├── repository/           # JPA repositories
│       │   └── service/              # Business logic
│       └── resources/
│           └── application.properties
└── employee-frontend/                # React + Vite frontend
    ├── package.json
    ├── vite.config.js
    ├── .env.example
    └── src/
        ├── api/
        ├── components/               # HRDashboard, EmployeeManagementView, EmployeeForm, etc.
        ├── services/
        ├── utils/
        └── App.jsx
```

## Getting Started

### 1. Run the Backend (`Employee/`)

Configure database and Cloudinary environment variables (`SPRING_DATASOURCE_URL` / `DATABASE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`), then run:

```bash
cd Employee
./mvnw spring-boot:run
```

On Windows:

```cmd
cd Employee
mvnw.cmd spring-boot:run
```

The backend runs on port `7777` by default (`PORT` env var overrides it). Swagger UI is available at `/swagger-ui.html`.

### 2. Run the Frontend (`employee-frontend/`)

```bash
cd employee-frontend
cp .env.example .env
npm install
npm run dev
```

For production builds:

```bash
npm run build
```
