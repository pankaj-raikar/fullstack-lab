// Program - 7: MongoDB Query Selectors
// Run in mongosh after selecting your database: use companyDB

// 1. Comparison Selectors

// $gt & $lte: salary > 90000 and <= 120000
db.employees.find({ salary: { $gt: 90000, $lte: 120000 } });

// $in: department is "HR" or "Sales"
db.employees.find({ department: { $in: ["HR", "Sales"] } });

// $ne: status is not "On Leave"
db.employees.find({ status: { $ne: "On Leave" } });

// 2. Logical Selectors

// Implicit $and: department is "Engineering" AND performance_score >= 4.5
db.employees.find({ department: "Engineering", performance_score: { $gte: 4.5 } });

// $or: department is "HR" OR salary > 100000
db.employees.find({ $or: [{ department: "HR" }, { salary: { $gt: 100000 } }] });

// 3. Combining Selectors (Complex Query)

// Active employees in Engineering or Sales hired before 2024
db.employees.find({
  status: "Active",
  department: { $in: ["Engineering", "Sales"] },
  hire_date: { $lt: new Date("2024-01-01") }
});
