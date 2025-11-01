const mongoose = require("mongoose");
require("dotenv").config();

const mongoUri = process.env.MONGODB;

const initializeDatabase = () => {
  mongoose
    .connect(mongoUri)
    .then(() => {
      console.log("Connected Successfully.");
    })
    .catch((err) => {
      console.log("Failed to connect", err);
    });
};

module.exports = { initializeDatabase };
