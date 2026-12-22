# Program - 1: Express.js REST API for Books (In-Memory CRUD)

## Setup

Install Express inside `prg1/`:

```bash
npm install express
```

Create the main application file named `index.js` in the project folder.

## Part 2: Server Implementation

1. **Basic Express Server:** Set up a basic server in `index.js` listening on port `3000`.
2. **Middleware:** Use `express.json()` to parse incoming JSON request bodies into `req.body`.
3. **In-Memory Database:** Store book objects (`id`, `title`, `author`, `price`, `quantity`) in a JavaScript array.
4. **Define Routes:** Create API endpoints for each CRUD operation:
   - `GET /books` — Get all books
   - `GET /books/:id` — Get a book by ID
   - `POST /books` — Add a new book
   - `PATCH /books` — Patch handler (`"in the patch method"`)
   - `PUT /books` — Put handler (`"in the put method"`)
   - `DELETE /books/:id` — Delete a book by ID
5. **Run and Test:**
   - Start the server:

     ```bash
     node index.js
     ```

   - Use an API testing tool like the **Postman** extension in VS Code to send requests (e.g., `GET http://localhost:3000/books`) and verify the responses.

> **Note:** In the `GET /books/:id` handler, the manual uses `res.status(201).send(" book not found");` (standard HTTP would be `404`).

## Sample `POST /books` Request Body

```json
{
  "title": "The Lord of the Rings",
  "author": "J.R.R. Tolkien",
  "price": 25,
  "quantity": 10
}
```

## Project Structure

```text
prg1/
├── index.js
├── package.json
└── README.md
```

## Viva Questions & Answers

1. **What is Express.js?**
   A minimal, flexible Node.js web framework used to build servers and REST APIs with simple routing and middleware support.

2. **What is the purpose of `app.use(express.json())`?**
   It is built-in middleware that parses incoming JSON request bodies and attaches the parsed object to `req.body`.

3. **What is the difference between `PUT` and `PATCH`?**
   `PUT` replaces the entire resource, whereas `PATCH` applies a partial update to specific fields.

4. **What is the difference between `req.params` and `req.body`?**
   `req.params` holds route parameters from the URL (e.g., `/books/:id`), while `req.body` holds the payload sent in the HTTP request body (usually in `POST`/`PUT`/`PATCH`).

5. **What do HTTP status codes `200`, `201`, and `404` mean?**
   `200` = OK (success), `201` = Created (new resource created), `404` = Not Found (resource does not exist).

6. **What is the limitation of an in-memory array as a data store?**
   All added or modified data is lost whenever the server restarts.

