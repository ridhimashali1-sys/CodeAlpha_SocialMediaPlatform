const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log("MongoDB Error:");
    console.log(err.message);
  });

// Test Route
app.get("/", (req, res) => {
  res.send(
    "Social Media Backend Running 🚀"
  );
});

// User Routes
app.use(
  "/api/users",
  userRoutes
);

// Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on ${PORT}`
  );
});