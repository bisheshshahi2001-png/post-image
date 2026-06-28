const mongoose = require("mongoose");

async function connectDB() {
  try {
     await mongoose.connect(process.env.MONGODB_URL);
     console.log("db connected");
  } catch (error) {
     console.error("DB connection failed:", error);
    
  }
}

module.exports = connectDB;
