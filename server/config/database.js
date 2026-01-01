const mongoose = require("mongoose");

const uri = process.env.MONGODB_URI || "mongodb+srv://Victor:vicktush123456@cluster0.zeqhewk.mongodb.net/?appName=Cluster0";

const connectDB = async () => {
  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
