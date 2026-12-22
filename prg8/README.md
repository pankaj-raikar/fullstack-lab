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
