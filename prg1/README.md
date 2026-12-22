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
