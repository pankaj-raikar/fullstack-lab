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
