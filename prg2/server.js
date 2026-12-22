const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files (index.html)
app.use(express.static(path.join(__dirname)));

// Parse URL-encoded form data (for POST requests)
app.use(express.urlencoded({ extended: true }));

// GET method handler
app.get('/submit-get', (req, res) => {
  const { name, branch, semester } = req.query;

  res.send(`
    <h2>Student Information (GET)</h2>
    <p>Name: <b>${name}</b></p>
    <p>Branch: <u>${branch}</u></p>
    <p>Semester: ${semester}</p>
    <br>
    <a href="/">Go Back</a>
  `);
});

// POST method handler
app.post('/submit-post', (req, res) => {
  const { name, branch, semester } = req.body;

  res.send(`
    <h2>Student Information (POST)</h2>
    <p>Name: <b>${name}</b></p>
    <p>Branch: <u>${branch}</u></p>
    <p>Semester: ${semester}</p>
    <br>
    <a href="/">Go Back</a>
  `);
});

app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
