# 66131207 LAB#03: Express JS Middleware, Router * Static Files

- **Student Name:** Wai Thura Tun
- **Student ID:** 681103001

---

## Project Overview

A modular Express.js and TypeScript REST API demonstrating a structured request-response middleware pipeline, domain-separated routing (`express.Router()`), static asset serving (`express.static()`), and centralized JSON error handling.

### Directory Structure

```text
lab03-express-architecture/
├── public/
│   ├── index.html
│   └── styles.css
├── screenshots/
├── src/
│   ├── middlewares/
│   │   ├── error.middleware.ts
│   │   ├── logger.middleware.ts
│   │   └── validator.middleware.ts
│   ├── routes/
│   │   ├── items.routes.ts
│   │   └── system.routes.ts
│   ├── types/
│   │   └── item.types.ts
│   └── index.ts
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## Installation & Run Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Wai-Thura-Tun/besd-lab3.git
   cd besd-lab3
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run in development mode (with `tsx`):**
   ```bash
   npm run dev
   ```

4. **Build and run in production mode:**
   ```bash
   npm run build
   npm start
   ```


*(Server run on `http://localhost:3000` by default.)*

---

## API Endpoints Summary

| Method | Endpoint | Headers / Body Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` or `/static` | None | Serves the static HTML landing page (`public/index.html`). |
| `GET` | `/api/v1/system/health` | None | Returns server health status, uptime in seconds, and ISO timestamp. |
| `GET` | `/api/v1/system/error-test` | None | Triggers a simulated `500` error to test `globalErrorHandler`. |
| `GET` | `/api/v1/items` | None | Retrieves all items in the in-memory store. |
| `GET` | `/api/v1/items/:id` | None | Retrieves a single item by ID (`404` if not found). |
| `POST` | `/api/v1/items` | Header: `x-student-id`<br>Body: `{ "name": string, "price": number }` | Validates headers & payload, then creates a new item (`201 Created`). |
| `DELETE` | `/api/v1/items/:id` | Header: `x-student-id` | Deletes an item by ID (`404` if not found). |

---

## Verification Test Matrix

Screenshots verifying all 7 test cases from the laboratory sheet:

### TC-01: `GET /` — Static Landing Page (`200 OK`)
![TC-01 Landing Page](./screenshots/tc01.png)

### TC-02: `GET /api/v1/system/health` — Health Check & Console Logger (`200 OK`)
![TC-02 Health Check](./screenshots/tc02.png)

### TC-03: `GET /api/v1/items` — List All Items (`200 OK`)
![TC-03 Get Items](./screenshots/tc03.png)

### TC-04: `POST /api/v1/items` — Missing `x-student-id` Header (`401 Unauthorized`)
![TC-04 Missing Header](./screenshots/tc04.png)

### TC-05: `POST /api/v1/items` — Invalid Body Payload (`400 Bad Request`)
![TC-05 Invalid Payload](./screenshots/tc05.png)

### TC-06: `POST /api/v1/items` — Create Valid Item (`201 Created`)
![TC-06 Create Item](./screenshots/tc06.png)

### TC-07: `GET /api/v1/system/error-test` — Global Error Handler (`500 Internal Server Error`)
![TC-07 Error Test](./screenshots/tc07.png)