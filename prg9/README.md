# Program - 9: Employee Management System (React + json-server + Axios)

## Aim

Build a single-page Employee Management CRUD application using **React** (`useState`, `useEffect`, `axios`) and **`json-server`** as a mock RESTful API.

## Run (Use Two Terminals)

### Terminal 1 — Back-end (`http://localhost:5000`)

```bash
cd prg9/employee-api
npx json-server --watch db.json --port 5000
```

Leave this terminal running.

### Terminal 2 — Front-end (`http://localhost:3000`)

```bash
cd prg9/employee-client
npm install
npm install axios
npm start
```

## REST Endpoints

- `GET /employees` — List all employees
- `POST /employees` — Add a new employee
- `PUT /employees/:id` — Update an employee
- `DELETE /employees/:id` — Delete an employee

## Structure

```text
prg9/
├── employee-api/
│   └── db.json
├── employee-client/
│   ├── public/index.html
│   ├── src/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Viva Questions & Answers

1. **What is `json-server`?**
   A tool that instantly turns a simple JSON file (`db.json`) into a full mock REST API supporting `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` without writing backend code.

2. **What does the `--watch` flag do in `npx json-server --watch db.json --port 5000`?**
   It watches `db.json` for changes and automatically persists API writes (`POST`, `PUT`, `DELETE`) back to the file.

3. **What is a RESTful API?**
   An architectural style for web APIs that uses standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) on resource URLs (like `/employees` and `/employees/:id`).

4. **How does CRUD map to HTTP methods?**
   **C**reate → `POST`, **R**ead → `GET`, **U**pdate → `PUT`/`PATCH`, **D**elete → `DELETE`.

5. **Why do we use `useEffect` with an empty dependency array `[]`?**
   So `loadEmployees()` runs only **once** when the component mounts, rather than on every re-render.

6. **How does the app know whether submitting the form should create or update an employee?**
   Using the `editingId` state: if `editingId` is `null`, it calls `axios.post()` to add; otherwise it calls `axios.put(\`${API_URL}/${editingId}\`)` to update.

