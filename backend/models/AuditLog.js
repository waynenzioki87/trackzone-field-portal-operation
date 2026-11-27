const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  actorName: String,
  action: { type: String, required: true },
  entity: { type: String, required: true },
  entityId: String,
  changes: mongoose.Schema.Types.Mixed,
  ipAddress: String
}, { timestamps: true });

module.exports = mongoose.model("AuditLog", auditLogSchema);
