# Program - 6: Inventory Management System (React + Node/Express + Axios)

## Aim

Build a full-stack inventory management app demonstrating connectivity between a **React** front-end (`axios`) and a **Node.js / Express** back-end (`cors`) running on two separate ports.

## Run (Use Two Terminals)

### Terminal 1 — Back-end (`http://localhost:8000`)

```bash
cd prg6/inventory-backend
npm install express cors
node myinventory.js
```

### Terminal 2 — Front-end (`http://localhost:3000`)

```bash
cd prg6/react-front-end
npm install
npm install axios
npm start
```

## Endpoints

- `GET http://localhost:8000/` — Fetch all inventory items
- `POST http://localhost:8000/add` — Add a new item (`{ id, prodname, qty, price }`)

> **Fixes over manual:** Used `useEffect` in `Display_Inventory` to avoid infinite re-fetch loops, and matched the `prodname` field name between backend and frontend so Product Name displays properly.

## Structure

```text
prg6/
├── inventory-backend/
│   ├── myinventory.js
│   └── package.json
├── react-front-end/
│   ├── public/index.html
│   ├── src/
│   │   ├── to_inventory.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Viva Questions & Answers

1. **What is CORS and why do we need it here?**
   Cross-Origin Resource Sharing (`cors`) allows a frontend on one origin (`http://localhost:3000`) to make API requests to a backend on a different origin/port (`http://localhost:8000`). Without it, browsers block the request for security.

2. **What is `axios`?**
   A promise-based HTTP client library used in React/JavaScript to send `GET`, `POST`, `PUT`, and `DELETE` requests to a backend API and automatically parse JSON responses.

3. **Why should API calls be placed inside `useEffect()` instead of directly inside the component body?**
   Calling `axios.get()` directly during render triggers `setState()`, which causes a re-render and creates an infinite loop of API requests. `useEffect` runs only when mounted or when its dependency array changes.

4. **What is the difference between `axios` and `fetch()`?**
   `axios` automatically parses JSON responses, throws errors on HTTP 4xx/5xx status codes, and supports simpler request syntax. With `fetch()`, you manually call `response.json()` and check `response.ok`.

5. **Why do we use `useState` in this program?**
   To store the inventory list returned by the backend and form input values (`id`, `prodname`, `qty`, `price`), updating the UI whenever they change.

6. **What happens if the backend server (`myinventory.js`) is stopped while React is running?**
   The frontend's `axios` requests fail with a network error and cannot fetch or add inventory items.

