const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, "Content is required"],
  },
  lead: {
    type: mongoose.Schema.Types.ObjectId,
    required: [true, "Lead is required"],
    ref: "Lead",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: [true, "Created by is required"],
    ref: "User",
  },
});

module.exports = mongoose.model("Note", noteSchema);
