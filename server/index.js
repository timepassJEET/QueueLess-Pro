require("dotenv").config();

const tokenRoutes = require("./routes/tokenRoutes");
const authRoutes = require("./routes/authRoutes");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

console.log(process.env.MONGO_URI);
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/token", tokenRoutes);

app.get("/", (req, res) => {
  res.send("QueueLess Pro Backend Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});