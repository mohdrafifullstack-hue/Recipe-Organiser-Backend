const mongoose = require("mongoose");
require("dotenv").config();
const inititalizeDatabase = async () => {
  await mongoose
    .connect(process.env.MONGODB)
    .then(() => {
      console.log("Database connect");
    })
    .catch((erorr) => {
      console.log(`Failed to connect database ${erorr}`);
    });
};

module.exports = { inititalizeDatabase };
