import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Tracking() {
  const { token } = useParams();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/public/tracking/${token}`)
      .then(({ data }) => setJob(data))
      .catch((e) => setError(e.response?.data?.message || "Unable to load tracking information"));
  }, [token]);

  const rate = async (e) => {
    e.preventDefault();
    await axios.post(`http://localhost:5000/api/public/tracking/${token}/rating`, { score: Number(score), comment });
    setSaved(true);
  };

  if (error) return <div className="container py-5"><div className="alert alert-danger">{error}</div></div>;
  if (!job) return <div className="container py-5">Loading job tracking...</div>;

  const statuses = ["Pending", "Assigned", "In Progress", "Completed"];
  return <div className="container py-5" style={{ maxWidth: 760 }}><div className="card shadow border-0"><div className="card-body p-4"><h2>Track your job</h2><p className="text-muted">{job.clientName} • {job.device}</p><div className="progress mb-4" style={{ height: 12 }}><div className="progress-bar" style={{ width: `${Math.max(25, (statuses.indexOf(job.status) + 1) * 25)}%` }} /></div><h5>Status: <span className="badge bg-primary">{job.status}</span></h5><p>{job.town}, {job.county}</p>{job.estimatedArrivalAt && <p>Estimated arrival: {new Date(job.estimatedArrivalAt).toLocaleString()}</p>}<hr /><h5>Progress timeline</h5>{job.timeline?.map((entry, index) => <div key={index} className="border-start border-primary ps-3 mb-3"><strong>{entry.status}</strong><div className="small text-muted">{entry.note}</div><div className="small">{new Date(entry.changedAt || entry.createdAt || Date.now()).toLocaleString()}</div></div>)}{job.status === "Completed" && !saved && <form onSubmit={rate} className="mt-4"><h5>Rate the service</h5><select className="form-select mb-2" value={score} onChange={(e) => setScore(e.target.value)}>{[1,2,3,4,5].map((value) => <option key={value} value={value}>{value} star{value > 1 ? "s" : ""}</option>)}</select><textarea className="form-control mb-2" placeholder="Comments" value={comment} onChange={(e) => setComment(e.target.value)} /><button className="btn btn-primary">Submit rating</button></form>}{saved && <div className="alert alert-success">Thank you for your feedback.</div>}</div></div></div>;
}
export default Tracking;
