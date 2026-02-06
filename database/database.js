const mongoose = require("mongoose");

const database = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.error("Mongodb connection ERROR =>", err.message);
    process.exit(1);
  }
};

module.exports = database;
