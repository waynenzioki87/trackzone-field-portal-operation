const express = require("express");
const Customer = require("../models/Customer");
const Inventory = require("../models/Inventory");
const Invoice = require("../models/Invoice");
const Payment = require("../models/Payment");
const Notification = require("../models/Notification");
const AuditLog = require("../models/AuditLog");
const { authenticate, authorize } = require("../middleware/auth");

const router = express.Router();
router.use(authenticate);
const models = { Customer, Inventory, Invoice, Payment, Notification, AuditLog };
const findModel = (resource) => Object.entries(models).find(([name]) => name.toLowerCase() === resource.toLowerCase())?.[1];

for (const [name, Model] of Object.entries(models)) {
  router.get(`/${name.toLowerCase()}`, async (req, res) => {
    try { res.json(await Model.find().sort({ createdAt: -1 }).limit(500)); }
    catch (error) { res.status(500).json({ message: error.message }); }
  });
  router.post(`/${name.toLowerCase()}`, async (req, res) => {
    try { res.status(201).json(await Model.create(req.body)); }
    catch (error) { res.status(400).json({ message: error.message }); }
  });
}

router.put("/:resource/:id", authorize("Owner", "Admin", "Dispatcher"), async (req, res) => {
  const Model = findModel(req.params.resource);
  if (!Model) return res.status(404).json({ message: "Resource not found" });
  try { res.json(await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })); }
  catch (error) { res.status(400).json({ message: error.message }); }
});
router.delete("/:resource/:id", authorize("Owner", "Admin"), async (req, res) => {
  const Model = findModel(req.params.resource);
  if (!Model) return res.status(404).json({ message: "Resource not found" });
  await Model.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;
