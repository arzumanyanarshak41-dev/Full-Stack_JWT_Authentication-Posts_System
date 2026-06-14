const { required } = require("joi");
const { Schema, model } = require("mongoose");
const bcrypt = require("bcryptjs");
const usersModel = new Schema({
  name: {
    type: String,
    required: true,
  },
  avatar: {
    type: Number,
    default: 0,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});
usersModel.pre("save", async function () {
  const hashPassword = await bcrypt.hash(this.password, 10);
  this.password = hashPassword;
});

module.exports = model("users", usersModel);
