const express = require("express");
const app = express();
const PORT = 5000;


app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Node.js backend is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
