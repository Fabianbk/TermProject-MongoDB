"use strict";
const mongoose = require("mongoose");  // <- เรียกใช้ mongoose lib
const dotenv = require("dotenv");
dotenv.config();
const app = require("./app");

// Connect to DB
mongoose.connect(`mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@localhost:27017/${process.env.DB_NAME}?authSource=admin`)
  .then(() => {
    console.log("DB connection successful!");
  })
  .catch((err) => {
    console.log("DB connection error:", err);
  });

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`App listening on ${port}...`);
});