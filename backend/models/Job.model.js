const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: true,
    },

    contactPerson: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    county: {
    type: String,
    required: true,
    },

    town: {
    type: String,
    required: true,
    },

    device: {
      type: String,
      required: true,
    },

    issue: {
      type: String,
      required: true,
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Assigned",
        "In Progress",
        "Completed",
      ],
      default: "Pending",
    },

    assignedTechnician: { type: String, default: "" },
    assignedTechnicianId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    trackingToken: { type: String, unique: true, sparse: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    scheduledAt: Date,
    estimatedArrivalAt: Date,
    technicianLocation: {
      latitude: Number,
      longitude: Number,
      updatedAt: Date
    },
    jobLocation: {
      latitude: Number,
      longitude: Number
    },
    timeline: [{
      status: String,
      note: String,
      changedAt: { type: Date, default: Date.now },
      changedBy: String
    }],
    completionEvidence: {
      technicianNotes: String,
      signature: String,
      photos: [{ type: String }],
      completedAt: Date
    },
    customerRating: { score: { type: Number, min: 1, max: 5 }, comment: String, ratedAt: Date }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Job", jobSchema);