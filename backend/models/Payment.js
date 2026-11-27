const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  invoice: { type: mongoose.Schema.Types.ObjectId, ref: "Invoice", required: true },
  amount: { type: Number, required: true, min: 0 },
  method: { type: String, enum: ["Cash", "Bank", "M-Pesa", "Card", "Other"], default: "Cash" },
  reference: String,
  providerStatus: { type: String, default: "Pending" },
  receipt: String,
  phone: String,
  paidAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);
