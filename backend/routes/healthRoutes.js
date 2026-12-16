const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
router.get("/health", (req, res) => {
  const isDBConnected = mongoose.connection.readyState === 1;

  return res.status(isDBConnected ? 200 : 503).json({
    success: isDBConnected,
    message: isDBConnected
      ? "TaskFlow API is healthy"
      : "Database connection is unavailable",
    server: "running",
    database: isDBConnected ? "connected" : "disconnected",
    timestamp: new Date(),
  });
});

module.exports = router;
