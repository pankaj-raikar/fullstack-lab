# Program - 10: Single Page Application (SPA) with React Router

## Aim

Build a **Single Page Application (SPA)** with client-side routing using **`react-router-dom`** (`BrowserRouter`, `Routes`, `Route`, `Link`) to navigate between Home, About, and Contact without a full page reload.

*(Note: The manual's printed heading has a copy-paste typo mentioning Fibonacci generators; the objective and code are for React Router.)*

## Setup & Run

```bash
npx create-react-app multi-page-app
cd multi-page-app
npm install react-router-dom
npm start
```

Opens at `http://localhost:3000`.

## Routes

- `/` — `Home`
- `/about` — `About`
- `/contact` — `Contact`

## Structure

```text
prg10/
├── public/index.html
├── src/
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   └── Contact.js
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```
