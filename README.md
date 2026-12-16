# Legal Case Management System - LCMS

This is a web application for lawyers and clients to manage legal cases, track hearing dates, view live case analytics, and monitor case progress.

---

## Project Overview

### Problem
Law firms and solo practitioners often track cases, client records, and court hearing dates on paper or in scattered spreadsheets. This makes it easy to miss upcoming deadlines, lose case notes, and leave clients without an easy way to check the status of their cases.

### Solution
LCMS provides a centralized, role-based web platform with separate dashboards and permissions for **Lawyers** and **Clients**:

- **Lawyers** can:
  - View all cases assigned to them, filter/search cases, and view analytics charts
  - Create new cases (assigning a client, case type, filed date, optional hearing date, and description)
  - Edit case details and quickly update case status (`Open`, `In Progress`, `Closed`)
  - Delete cases when needed
- **Clients** can:
  - View all cases assigned to them along with the assigned lawyer
  - Track case statuses and upcoming hearing dates from their personal dashboard
- **Public Pages & Live Analytics**:
  - Home page displays live system-wide statistics (`GET /api/stats`) such as total cases, registered lawyers, registered clients, and resolved rate
  - Includes About, Contact, Login, and Registration pages with role selection (`lawyer` or `client`)

### Supported Case Values
- **Case Types:** `Civil`, `Criminal`, `Labour`, `Corporate`
- **Case Statuses:** `Open`, `In Progress`, `Closed`

---

## Project Structure

```text
LCMS/
├── LegalCaseBackend/                 
│   ├── pom.xml                      
│   ├── mvnw / mvnw.cmd                
│   └── src/
│       ├── main/java/com/lcms/
│       │   ├── LcmsApplication.java  
│       │   ├── controller/            
│       │   ├── model/                 
│       │   ├── repository/            
│       │   ├── service/               
│       │   └── view/                 
│       ├── main/resources/
│       │   └── application.properties 
│       └── test/java/com/lcms/        
├── LegalCaseFrontend/LegalCaseFrontend/                
│   ├── .env                           
│   ├── package.json                   
│   ├── public/                        
│   └── src/
│       ├── App.jsx                   
│       ├── index.jsx              
│       ├── components/               
│       ├── pages/                     
│       ├── styles/                 
│       └── utils/                     
```

---

## Technologies Used

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React 18 (`^18.2.0`), React Router DOM (`^6.22.0`) | Single-page application UI & client-side routing |
| **Charts** | Recharts (`^3.11.3`) | Interactive dashboard case visualizations |
| **Build Tooling** | Create React App (`react-scripts 5.0.1`) | Development server, proxy, and production bundling |
| **Backend** | Java 17, Spring Boot `3.3.5` | REST API server and dependency injection |
| **Persistence** | Spring Data JPA, Hibernate | ORM entities (`users`, `cases`) and database queries |
| **Validation & Security** | Jakarta Bean Validation, Spring Security Crypto (`BCryptPasswordEncoder`) | Request DTO validation and BCrypt password hashing |
| **Database** | PostgreSQL | Relational data storage (`lcms_db`) |
| **Communication** | HTTP REST, JSON | Frontend-to-backend data exchange |
| **Testing** | Spring Boot Starter Test (JUnit 5 / MockMvc) | Backend controller and context tests |

---

## Configuration

### 1. Database & Backend (`LegalCaseBackend/src/main/resources/application.properties`)

```properties
server.port=8081

spring.datasource.url=jdbc:postgresql://localhost:5432/lcms_db
spring.datasource.username=postgres
spring.datasource.password=12345

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

spring.jpa.open-in-view=false
```

- **Database name:** `lcms_db` on `localhost:5432`
- **Credentials:** Update `spring.datasource.username` and `spring.datasource.password` to match your local PostgreSQL setup before starting the backend.
- **Schema creation:** `spring.jpa.hibernate.ddl-auto=update` automatically creates/updates the `users` and `cases` tables on startup.
- **Sample data seeding:** `DataSeeder` automatically populates sample lawyers, clients, and legal cases on first startup when the `users` table is empty.
- **CORS:** `WebConfig.java` allows `/api/**` requests (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`) from `http://localhost:3000`.

### 2. Frontend (`LegalCaseFrontend/LegalCaseFrontend/.env` and `LegalCaseFrontend/LegalCaseFrontend/package.json`)

- **Port:** `.env` sets `PORT=3000`.
- **API Proxy:** `package.json` configures `"proxy": "http://localhost:8081"`, so all frontend `fetch("/api/...")` calls in `src/utils/api.jsx` automatically forward to the Spring Boot backend during development.

---

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/register` | Register a new `lawyer` or `client` account |
| `POST` | `/api/login` | Authenticate user with email, password, and role |
| `GET` | `/api/users` | List users (optional `?role=lawyer` or `?role=client`) |
| `GET` | `/api/cases` | List cases (optional `?lawyerId=` or `?clientId=`) |
| `GET` | `/api/cases/{id}` | Get details for a single case |
| `POST` | `/api/cases` | Create a new legal case |
| `PUT` | `/api/cases/{id}` | Update full case details |
| `PATCH` | `/api/cases/{id}/status` | Update only the status of a case |
| `DELETE` | `/api/cases/{id}` | Delete a case |
| `GET` | `/api/stats` | Get live aggregate case and user statistics |

---

## How to Run Both Applications

### Prerequisites
- **Java 17** (JDK 17+)
- **PostgreSQL** (running locally on port `5432`)
- **Node.js & npm** (Node 18+ recommended)

### Step 1: Create the PostgreSQL Database
Open `psql` or pgAdmin and run:

```sql
CREATE DATABASE lcms_db;
```

### Step 2: Run the Backend (`LegalCaseBackend`)
Open a terminal in `LegalCaseBackend/` and start the Spring Boot server using the included Maven Wrapper:

**Windows (PowerShell / CMD):**
```powershell
cd LegalCaseBackend
.\mvnw.cmd spring-boot:run
```

The backend API will start on **`http://localhost:8081`**. On first run, `DataSeeder` will automatically insert users and sample cases.

To run backend tests:
```powershell
.\mvnw.cmd test
```

### Step 3: Run the Frontend (`LegalCaseFrontend/LegalCaseFrontend`)
Open a second terminal in `LegalCaseFrontend/LegalCaseFrontend/`, install dependencies, and start the React development server:

```powershell
cd LegalCaseFrontend\LegalCaseFrontend
npm install
npm start
```

The frontend will start on **`http://localhost:3000`** and proxy API requests to `http://localhost:8081`.

To create a production build:
```powershell
npm run build
```

---

## Accounts

| Role | Email | Password |
|------|-------|----------|
| **Lawyer** | `arnold.lawyer@gmail.com`   | `Lawyer123`   |
| **Lawyer** | `alice.lawyer@lextrack.rw`  | `password123` |
| **Client** | `eric.client@lextrack.rw`   | `password123` |
| **Client** | `diane.client@lextrack.rw`  | `password123` |

---

## Author

**NTWARI Arnold Bruce** — Web Technology Final Project Exam
