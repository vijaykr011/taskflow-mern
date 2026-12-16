const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/healthRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: "50mb" }));

// Routes
app.use("/api", healthRoutes);

// Default route
app.get("/", (req, res) => {
  res.status(200).send("TaskFlow API is running...");
});

app.get("/test", (req, res) => {
  res.status(200).json({ success: true, message: "Test route is working!" });
});

module.exports = app;
