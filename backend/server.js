require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const categoryRoutes = require("./routes/categoryRoutes");
const impactRoutes = require("./routes/impactRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api", categoryRoutes);
app.use("/api", impactRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});