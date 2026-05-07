const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter a name"],
    },
    companyName: {
      type: String,
      required: [true, "Please enter a company name"],
    },
    email: {
      type: String,
      required: [true, "Please enter an email"],
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    phoneNumber: {
      type: String,
    },
    source: {
      type: String,
      required: [true, "Please enter a source"],
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Please assign the lead to a user"],
      ref: "User",
    },
    status: {
      type: String,
      enumL: ["New", "Contacted", "Qualified", "Proposal Sent", "Won", "Lost"],
      default: "New",
    },
    dealValue: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Lead", leadSchema);
