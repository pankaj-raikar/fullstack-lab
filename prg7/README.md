# Program - 7: MongoDB Query Selectors

## Aim

Demonstrate MongoDB **Comparison Selectors**, **Logical Selectors**, and **Combined Complex Queries** on an `employees` collection.

## Sample Insert (if collection is empty)

*(Page 40 with the manual's full `insertMany` wasn't attached, so use this quick sample to test in `mongosh`.)*

```javascript
use companyDB

db.employees.insertMany([
  { name: "Sonia Rao", department: "Engineering", salary: 110000, performance_score: 4.8, hire_date: new Date("2022-05-10"), status: "Active" },
  { name: "Arjun Singh", department: "Sales", salary: 95000, performance_score: 4.1, hire_date: new Date("2023-03-15"), status: "Active" },
  { name: "Meera Nair", department: "HR", salary: 85000, performance_score: 4.2, hire_date: new Date("2024-08-01"), status: "On Leave" }
]);
```

## 1. Comparison Selectors

### `$gt` (Greater Than) & `$lte` (Less Than or Equal To)
Find employees with salary > `90000` and <= `120000`:

```javascript
db.employees.find({ salary: { $gt: 90000, $lte: 120000 } });
```

### `$in` (In an Array)
Find employees in `"HR"` or `"Sales"`:

```javascript
db.employees.find({ department: { $in: ["HR", "Sales"] } });
```

### `$ne` (Not Equal)
Find employees whose status is not `"On Leave"`:

```javascript
db.employees.find({ status: { $ne: "On Leave" } });
```

## 2. Logical Selectors

### `$and` (Implicit)
Find `"Engineering"` employees with `performance_score` >= `4.5`:

```javascript
db.employees.find({ department: "Engineering", performance_score: { $gte: 4.5 } });
```

### `$or`
Find employees in `"HR"` OR with salary > `100000`:

```javascript
db.employees.find({ $or: [{ department: "HR" }, { salary: { $gt: 100000 } }] });
```

## 3. Combining Selectors (Complex Query)

Find **Active** employees in **Engineering** or **Sales** hired **before 2024**:

```javascript
db.employees.find({
  status: "Active",
  department: { $in: ["Engineering", "Sales"] },
  hire_date: { $lt: new Date("2024-01-01") }
});
```

## Structure

```text
prg7/
├── queries.js
└── README.md
```

## Viva Questions & Answers

1. **What is MongoDB?**
   A NoSQL, document-oriented database that stores data in flexible, JSON-like BSON documents inside collections instead of tables and rows.

2. **Name some MongoDB comparison operators.**
   `$eq` (equal), `$ne` (not equal), `$gt` (greater than), `$gte` (greater than or equal), `$lt` (less than), `$lte` (less than or equal), `$in` (matches any value in an array).

3. **What is the difference between implicit `$and` and explicit `$or`?**
   Listing multiple fields in one filter object (e.g., `{ department: "Engineering", performance_score: { $gte: 4.5 } }`) acts as an implicit `$and` (all conditions must match). `$or` takes an array of conditions and matches if **any** condition is true.

4. **What does `$in` do?**
   It matches documents where a field's value equals any value in the specified array (e.g., `{ department: { $in: ["HR", "Sales"] } }`).

5. **How do you store and compare dates in MongoDB?**
   Using `new Date("YYYY-MM-DD")`, which can then be compared with operators like `$lt`, `$lte`, `$gt`, and `$gte`.

6. **What command inserts multiple documents at once in `mongosh`?**
   `db.<collection>.insertMany([ ... ])`.

