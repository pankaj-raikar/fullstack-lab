# Program - 8: MongoDB Aggregation Pipeline & Text Search

## Aim

Execute an aggregation pipeline to illustrate **text search** (`$text` + `$search` + `$meta: "textScore"`) on a `catalog` collection in MongoDB.

## Steps (Run in `mongosh`)

### Step 1: Insert Data into `catalog`

```javascript
db.catalog.insertMany([
  {
    item_id: "A001",
    name: "Classic Leather Backpack",
    description: "Durable leather backpack with multiple compartments, perfect for daily commute or light travel.",
    tags: ["leather", "backpack", "travel", "work"],
    price: 120.00,
    in_stock: true
  },
  {
    item_id: "A002",
    name: "Ergonomic Office Chair",
    description: "Adjustable office chair with lumbar support and breathable mesh, ideal for long working hours.",
    tags: ["office", "chair", "ergonomic", "comfort"],
    price: 280.00,
    in_stock: false
  },
  {
    item_id: "A003",
    name: "Durable Cotton T-Shirt",
    description: "A soft and durable t-shirt made from 100% organic cotton. Eco-friendly and comfortable.",
    tags: ["cotton", "tshirt", "organic", "eco-friendly"],
    price: 25.00,
    in_stock: true
  }
]);
```

### Step 2: Create a Text Index

*(A collection can have at most one text index.)*

```javascript
db.catalog.createIndex({
  name: "text",
  description: "text",
  tags: "text"
});
```

### Step 3: Execute the Aggregation Pipeline

```javascript
db.catalog.aggregate([
  { $match: { $text: { $search: "durable backpack" } } },
  { $project: { _id: 0, name: 1, price: 1, score: { $meta: "textScore" } } }
]);
```

### Step 4: Expected Output

```json
[
  { "name": "Classic Leather Backpack", "price": 120, "score": 1.5 },
  { "name": "Durable Cotton T-Shirt", "price": 25, "score": 0.75 }
]
```

### Extra Query: Text Search + Filter + Sort

Find in-stock items matching `"cotton"` or `"leather"`, sorted by relevance score (highest first):

```javascript
db.catalog.aggregate([
  { $match: { $text: { $search: "cotton leather" }, in_stock: true } },
  { $project: { _id: 0, name: 1, price: 1, in_stock: 1, score: { $meta: "textScore" } } },
  { $sort: { score: -1 } }
]);
```

## Structure

```text
prg8/
├── catalog.js
└── README.md
```

## Viva Questions & Answers

1. **What is an aggregation pipeline in MongoDB?**
   A sequence of data-processing stages (like `$match`, `$project`, `$sort`, `$group`) where the output of one stage flows as input to the next to filter, transform, and analyze documents.

2. **Why is a text index mandatory for `$text` search?**
   Without a text index, MongoDB throws an error when running `$text`. The index maps keywords from specified fields to documents so text searches are fast.

3. **How many text indexes can a single MongoDB collection have?**
   At most **one** text index per collection (though it can cover multiple fields like `name`, `description`, and `tags`).

4. **How does `$search: "durable backpack"` match documents?**
   By default, space-separated words act as an **OR** condition — MongoDB returns documents containing `"durable"`, `"backpack"`, or both.

5. **What is `{ $meta: "textScore" }` used for?**
   It retrieves the relevance score calculated by `$text` for each matched document. A higher score means a better match.

6. **What does the `$project` stage do?**
   It reshapes each output document by selecting which fields to include (`1`), exclude (`_id: 0`), or compute (like `score`).

