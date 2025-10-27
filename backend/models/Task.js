const mongoose = require("mongoose");

// Creating Schema with the given fields name in the requirement
const taskSchema = new mongoose.Schema({
  firstName: String,
  phone: String,
  notes: String,
  // Getting the reference from Agent Schema
  // This allows using Mongoose’s .populate('agent') later to replace the ObjectId with the actual Agent document (name, email, etc.) when querying.
  agent: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent' },
}, { timestamps: true });
// adding timestamp later to get the createdAt and updatedAt time

module.exports = mongoose.model("Task", taskSchema);
