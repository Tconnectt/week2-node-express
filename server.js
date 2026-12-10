require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});

app.use(express.static(path.join(__dirname, "public")));

app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required.",
    });
  }

  return res.json({
    message: `Hello, ${name}!`,
  });
});

app.get("/user/:id", (req, res) => {
  res.json({
    message: `User ${req.params.id} profile`,
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found.",
  });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON.",
    });
  }

  return res.status(err.status || 500).json({
    error: err.message || "Internal server error.",
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
