const { default: mongoose } = require("mongoose")
const { type } = require("os")

let userSechma = new mongoose.Schema({
  name: { type: String, require: true },  // matches the JSON key

  email: {
    required: true,
    unique: true,
    type: String
  },
  password: {
    type: String,
    required: true,

    minlength: 8
  },
  role: {
    type: String,
    default: "user",
    enum: ["user", "admin"]
  },
  bio: {
    type: String,

  },
  gender: { type: String },
  
  contact_info: {
    type: String,
    minlength: 10
  },

})

module.exports = mongoose.model("user", userSechma)