const express = require("express");   // Import express
const bodyParser = require("body-parser"); // Import body-parser
const fs = require("fs");   // Import filesystem module

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Route to serve the form
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// Route to handle form submission
app.post("/submit", (req, res) => {
  const { name, email, message } = req.body;

  // Create new object
  const newData = {
    name,
    email,
    message,
    date: new Date().toISOString()
  };

  // Read old data
  let data = [];
  if (fs.existsSync("data.json")) {
    data = JSON.parse(fs.readFileSync("data.json"));
  }

  // Add new entry
  data.push(newData);

  // Save back to file
  fs.writeFileSync("data.json", JSON.stringify(data, null, 2));

  res.send("<h2>Form Submitted Successfully!</h2><a href='/'>Go Back</a>");
});

// Start server
app.listen(5000, () => {
  console.log(`Server running on http://localhost:${5000}`);
});
