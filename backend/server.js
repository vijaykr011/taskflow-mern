require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

// require("dotenv").config();

// const express = require("express");
// const connectDB = require("./config/db");
// const cors = require("cors");
// const healthRoutes = require("./routes/healthRoutes");
// const app = express();

// app.use(cors());
// app.use(express.json({ limit: "50mb" }));
// app.use("/api", healthRoutes);
// app.get("/", (req, res) => {
//   res.status(200).send("TaskFlow API is running...");
// });

// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//   await connectDB();

//   app.listen(PORT, () => {
//     console.log(`server running on port ${PORT}`);
//   });
// };

// startServer();
