const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 IMPORT ROUTES
const authRoutes = require("./routes/authRoutes");

// 🔥 USE ROUTES
app.use("/", authRoutes);

// test route
app.get("/", (req, res) => {
  res.json({ message: "API running 🚀" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});