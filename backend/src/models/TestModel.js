const mongoose = require("mongoose");

const TestSchema = new mongoose.Schema({
  message: {
    type: String,
    default: "Hello from DB",
  },
});

module.exports = mongoose.model("Test", TestSchema);
