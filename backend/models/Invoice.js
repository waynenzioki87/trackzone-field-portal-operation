const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  items: [{ description: String, quantity: { type: Number, default: 1 }, unitPrice: Number }],
  subtotal: { type: Number, required: true, min: 0 },
  tax: { type: Number, default: 0, min: 0 },
  total: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ["Draft", "Sent", "Paid", "Overdue", "Cancelled"], default: "Draft" },
  dueDate: Date,
  paidAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Invoice", invoiceSchema);
