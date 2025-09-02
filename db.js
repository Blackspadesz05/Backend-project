const mongoose = require("mongoose");

async function connectDB(){
  try {
    await mongoose.connect("mongodb+srv://Blackspadesz05:<password>@cluster0.08e9ock.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(" MongoDB connected");
  } catch (err) {
    console.error(" MongoDB connection failed", err);
    process.exit(1);
  }
};

module.exports = connectDB;