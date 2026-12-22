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
