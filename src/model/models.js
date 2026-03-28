const mongoose = require("mongoose");

const Schema = new mongoose.Schema({
  username: String,
  password: String,
  email: String,
});

const newschema = mongoose.model("Mongoose", Schema);

module.exports = newschema;
