require("dotenv").config();
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const connectDB = require("./config/db"); // import DB config

const authRoutes = require("./routes/auth");
const agentRoutes = require("./routes/agents");
const taskRoutes = require("./routes/tasks");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/tasks", taskRoutes);

// ensure upload folder exists
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

// connect to DB and start server
connectDB().then(() => {
  app.listen(process.env.PORT || 5000, () => 
    console.log(`Server running on port ${process.env.PORT || 5000}`)
  );
});
