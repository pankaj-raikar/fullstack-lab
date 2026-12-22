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

## Viva Questions & Answers

1. **What is a Single Page Application (SPA)?**
   A web app that loads a single HTML page once and dynamically swaps components as the user navigates, instead of reloading a full HTML page from the server on every click.

2. **What is the role of `<BrowserRouter>`?**
   It wraps the app and uses the browser's HTML5 History API to keep the UI synchronized with the current URL.

3. **What is the difference between `<Routes>` and `<Route>`?**
   `<Routes>` is a container that inspects all its child `<Route>` elements and renders the best match for the current URL. Each `<Route>` maps a `path` to a React `element`.

4. **Why do we use `<Link to="/about">` instead of `<a href="/about">`?**
   `<a href>` triggers a full browser page reload, losing React state. `<Link>` updates the URL via client-side routing without reloading the page.

5. **What library provides routing in React?**
   `react-router-dom`.

6. **What happens if a user navigates to a path that has no matching `<Route>`?**
   Nothing renders inside `<Routes>` unless you add a fallback wildcard route like `<Route path="*" element={<NotFound />} />`.

