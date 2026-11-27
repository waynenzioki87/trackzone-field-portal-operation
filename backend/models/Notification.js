const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  title: { type: String, required: true },
  message: { type: String, required: true },
  channel: { type: String, enum: ["In-App", "Email", "SMS", "WhatsApp"], default: "In-App" },
  type: { type: String, default: "System" },
  readAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Notification", notificationSchema);
