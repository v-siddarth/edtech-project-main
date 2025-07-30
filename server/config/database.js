const mongoose = require("mongoose");
require("dotenv").config();

const MONGODB_URL = "mongodb+srv://siddarthgadge4209:vijay207@cluster0.ucq4it8.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

exports.connect = () => {
  mongoose
    .connect(MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("DB Connection Success"))
    .catch((err) => {
      console.log("DB Connection Failed");
      console.error(err);
      process.exit(1);
    });
};
