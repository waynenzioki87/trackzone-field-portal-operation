import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../layouts/DashboardLayout";

function Operations() {
  const [tab, setTab] = useState("inventory");
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");
  const [inventoryForm, setInventoryForm] = useState({ name: "", sku: "", category: "Equipment", quantity: 0, reorderLevel: 5, unitPrice: 0 });
  const resource = tab === "inventory" ? "inventory" : tab;

  const load = async () => {
    try { setItems((await axios.get(`http://localhost:5000/api/business/${resource}`)).data); }
    catch (error) { setMessage(error.response?.data?.message || "Unable to load records"); }
  };

  useEffect(() => { load(); }, [tab]);

  const addInventory = async (e) => {
    e.preventDefault();
    try { await axios.post("http://localhost:5000/api/business/inventory", { ...inventoryForm, quantity: Number(inventoryForm.quantity), reorderLevel: Number(inventoryForm.reorderLevel), unitPrice: Number(inventoryForm.unitPrice) }); setInventoryForm({ name: "", sku: "", category: "Equipment", quantity: 0, reorderLevel: 5, unitPrice: 0 }); setMessage("Inventory item added."); load(); }
    catch (error) { setMessage(error.response?.data?.message || "Unable to add item"); }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await axios.delete(`http://localhost:5000/api/business/${resource}/${id}`);
    setMessage("Record deleted."); load();
  };

  return <DashboardLayout><div className="card shadow-sm border-0"><div className="card-header bg-primary text-white"><h3 className="mb-0">Business Operations</h3></div><div className="card-body"><ul className="nav nav-tabs mb-3"><li className="nav-item"><button className={`nav-link ${tab === "inventory" ? "active" : ""}`} onClick={() => setTab("inventory")}>Inventory</button></li><li className="nav-item"><button className={`nav-link ${tab === "invoice" ? "active" : ""}`} onClick={() => setTab("invoice")}>Invoices</button></li><li className="nav-item"><button className={`nav-link ${tab === "payment" ? "active" : ""}`} onClick={() => setTab("payment")}>Payments</button></li><li className="nav-item"><button className={`nav-link ${tab === "auditlog" ? "active" : ""}`} onClick={() => setTab("auditlog")}>Audit Logs</button></li></ul>{message && <div className="alert alert-info py-2">{message}</div>}{tab === "inventory" && <form onSubmit={addInventory} className="row g-2 mb-4"><div className="col-md-3"><input className="form-control" placeholder="Equipment name" value={inventoryForm.name} onChange={(e) => setInventoryForm({...inventoryForm, name:e.target.value})} required /></div><div className="col-md-2"><input className="form-control" placeholder="SKU" value={inventoryForm.sku} onChange={(e) => setInventoryForm({...inventoryForm, sku:e.target.value})} required /></div><div className="col-md-2"><input type="number" min="0" className="form-control" placeholder="Quantity" value={inventoryForm.quantity} onChange={(e) => setInventoryForm({...inventoryForm, quantity:e.target.value})} /></div><div className="col-md-2"><input type="number" min="0" className="form-control" placeholder="Reorder level" value={inventoryForm.reorderLevel} onChange={(e) => setInventoryForm({...inventoryForm, reorderLevel:e.target.value})} /></div><div className="col-md-2"><input type="number" min="0" className="form-control" placeholder="Unit price" value={inventoryForm.unitPrice} onChange={(e) => setInventoryForm({...inventoryForm, unitPrice:e.target.value})} /></div><div className="col-md-1"><button className="btn btn-primary w-100">Add</button></div></form>}<div className="table-responsive"><table className="table table-striped"><thead><tr>{tab === "inventory" ? <><th>Name</th><th>SKU</th><th>Category</th><th>Quantity</th><th>Reorder</th><th>Status</th><th></th></> : <><th>Record</th><th>Status / Method</th><th>Created</th><th></th></>}</tr></thead><tbody>{items.map((item) => tab === "inventory" ? <tr key={item._id}><td>{item.name}</td><td>{item.sku}</td><td>{item.category}</td><td>{item.quantity}</td><td>{item.reorderLevel}</td><td><span className={`badge ${item.quantity <= item.reorderLevel ? "bg-danger" : "bg-success"}`}>{item.quantity <= item.reorderLevel ? "Low stock" : "In stock"}</span></td><td><button className="btn btn-sm btn-danger" onClick={() => remove(item._id)}>Delete</button></td></tr> : <tr key={item._id}><td>{item.invoiceNumber || item.reference || item.action || item.title || item._id}</td><td>{item.status || item.method || item.providerStatus || item.channel || "—"}</td><td>{new Date(item.createdAt).toLocaleString()}</td><td><button className="btn btn-sm btn-danger" onClick={() => remove(item._id)}>Delete</button></td></tr>)}</tbody></table>{items.length === 0 && <div className="text-muted">No records yet.</div>}</div></div></div></DashboardLayout>;
}
export default Operations;
