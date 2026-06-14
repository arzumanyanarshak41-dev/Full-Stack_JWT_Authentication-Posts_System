const { Schema, model } = require("mongoose");
const tokenModel = new Schema({
  refreshToken: {
    type: String,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "users",
  },
});

module.exports = model("refreshToken", tokenModel);
