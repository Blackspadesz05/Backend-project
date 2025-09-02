const mongoose = require("mongoose");

const GroupSchema = new mongoose.Schema({
  groupname: { type: String, required: true, unique: true },
  grouppassword:{type:String,rquired:true},
  ownername:{type:String,required:true},
  members:{type:Array}

});

module.exports = mongoose.model("Group", GroupSchema);