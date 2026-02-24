const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend working!");
});

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch((err) => console.log(err));