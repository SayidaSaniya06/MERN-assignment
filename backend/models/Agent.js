const mongoose = require("mongoose");

// Agent Schema creation
const agentSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  countryCode: String,
  mobile: String,
  password: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model("Agent", agentSchema);
