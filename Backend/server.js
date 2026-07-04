const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns = require("dns");

dns.setServers([
  "1.1.1.1",
  "8.8.8.8"
]);

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// TEST ROUTE FIRST
app.get("/", (req, res) => {
  res.send("Server Running Perfect");
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

// DB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("DB Error:", err));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});