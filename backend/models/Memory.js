const mongoose = require("mongoose");

const memorySchema = new mongoose.Schema({

  name: String,

  email: String,

  className: String,

  eventName: String,

  desc: String,

  media: String,

  mediaType: String,

  status: {

    type: String,

    default: "Pending"

  }

},

{

  timestamps: true

});

module.exports = mongoose.model(

  "Memory",

  memorySchema

);