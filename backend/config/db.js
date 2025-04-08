const mongoose = require("mongoose");

const connectDB = (url) => {
  try {
    mongoose.connect(url);
    console.log("mongodb connected");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
