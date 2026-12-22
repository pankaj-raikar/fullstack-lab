# Program - 2: Express.js Form Handling (GET & POST)

## Aim

Write a Node.js program using the Express framework to accept user **Name**, **Branch**, and **Semester** from a web page and display the information as below:

- a) Handle both `GET` and `POST` methods
- b) Branch should be <u>underlined</u>
- c) Name should be in **bold** face

## Setup

Inside `prg2/`:

```bash
npm init -y
npm install express
```

## Run and Test

Start the server:

```bash
node server.js
```

Open in a browser:

```text
http://localhost:3000
```

Submit both forms:
- **GET** (`/submit-get`) — data appears in the URL query string (`req.query`).
- **POST** (`/submit-post`) — data is sent in the request body (`req.body`).

## Project Structure

```text
prg2/
├── index.html
├── server.js
├── package.json
└── README.md
```

## Viva Questions & Answers

1. **What is the main difference between `GET` and `POST`?**
   `GET` appends form data to the URL as a query string (visible, length-limited, used for fetching data). `POST` sends data in the HTTP request body (hidden from URL, suitable for sensitive or state-changing data).

2. **Where does Express store `GET` and `POST` form data?**
   `GET` data is available in `req.query`; `POST` form data is available in `req.body`.

3. **Why is `express.urlencoded({ extended: true })` required?**
   It parses URL-encoded form submissions (from HTML `<form method="post">`) so the fields can be read from `req.body`.

4. **What does `express.static(path.join(__dirname))` do?**
   It serves static files (like `index.html`) directly from the project directory.

5. **How do you make text bold and underlined in HTML?**
   `<b>` (or `<strong>`) for bold text, and `<u>` for underlined text.

6. **Which method is safer for sending passwords or form submissions?**
   `POST` (combined with HTTPS), because data is not exposed in browser URLs, history, or server logs.

