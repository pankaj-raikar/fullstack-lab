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
