const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  id: { type: Number},
  mobile: { type:Number},
  email:{type:String},
  name:{type:String}
});

module.exports = mongoose.model("Profile", ProfileSchema);