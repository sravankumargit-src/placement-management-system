import { useState, useEffect } from "react";
import api from "../../services/api.js";
import Message from "../../components/Message/Message.jsx";
import "./Placements.css";

const STATUSES = ["Applied", "Interview", "Selected", "Rejected"];

const Placements = () => {
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // The form values
  const [studentId, setStudentId] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [status, setStatus] = useState("Applied");

  const loadData = async () => {
    try {
      setStudents(await api.getAll("/students"));
      setCompanies(await api.getAll("/companies"));
      setPlacements(await api.getAll("/placements"));
    } catch (err) {
      setError("Could not load data. Is the Java server running?");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // A placement stores only ids, so we look up the names
  const getStudentName = (id) => {
    const student = students.find((s) => s.id === id);
    return student ? student.name : "Deleted student";
  };

  const getCompanyName = (id) => {
    const company = companies.find((c) => c.id === id);
    return company ? company.name : "Deleted company";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (studentId === "" || companyId === "") {
      setError("Please choose a student and a company.");
      return;
    }

    // A select gives text like "3", so we turn it into a number
    const student = students.find((s) => s.id === Number(studentId));
    const company = companies.find((c) => c.id === Number(companyId));

    // Rule 1: the student needs the minimum CGPA
    if (student.cgpa < company.minCgpa) {
      setError(
        student.name + " has CGPA " + student.cgpa + ", but " +
        company.name + " needs at least " + company.minCgpa + "."
      );
      return;
    }

    // Rule 2: no applying twice to the same company
    const alreadyApplied = placements.some(
      (p) => p.studentId === student.id && p.companyId === company.id
    );
    if (alreadyApplied) {
      setError("This student has already applied to this company.");
      return;
    }

    try {
      await api.create("/placements", {
        studentId: student.id,
        companyId: company.id,
        status: status,
      });
      setSuccess("Application added.");
      setStudentId("");
      setCompanyId("");
      setStatus("Applied");
      loadData();
    } catch (err) {
      setError("Could not save the application.");
    }
  };

  const handleStatusChange = async (placement, newStatus) => {
    setError("");
    setSuccess("");
    try {
      await api.update("/placements", placement.id, { ...placement, status: newStatus });
      setSuccess("Status updated.");
      loadData();
    } catch (err) {
      setError("Could not update the status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) {
      return;
    }
    try {
      await api.remove("/placements", id);
      setSuccess("Application deleted.");
      loadData();
    } catch (err) {
      setError("Could not delete the application.");
    }
  };

  let tableArea;
  if (loading) {
    tableArea = <p className="message-text">Loading...</p>;
  } else if (placements.length === 0) {
    tableArea = <p className="message-text">No applications yet.</p>;
  } else {
    tableArea = (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Company</th>
              <th>Status</th>
              <th>Change status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {placements.map((placement) => (
              <tr key={placement.id}>
                <td>{getStudentName(placement.studentId)}</td>
                <td>{getCompanyName(placement.companyId)}</td>
                <td>
                  <span className={"badge badge-" + placement.status.toLowerCase()}>
                    {placement.status}
                  </span>
                </td>
                <td>
                  <select
                    value={placement.status}
                    onChange={(e) => handleStatusChange(placement, e.target.value)}
                  >
                    {STATUSES.map((oneStatus) => (
                      <option key={oneStatus} value={oneStatus}>{oneStatus}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(placement.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div>
      <h1>Placements</h1>
      <p className="subtitle">Apply students to companies and track the result.</p>

      <Message type="error" text={error} />
      <Message type="success" text={success} />

      <div className="card">
        <h2>New application</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Student</label>
              <select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
                <option value="">-- Choose a student --</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name} (CGPA {student.cgpa})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Company</label>
              <select value={companyId} onChange={(e) => setCompanyId(e.target.value)}>
                <option value="">-- Choose a company --</option>
                {companies.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.name} (min CGPA {company.minCgpa})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUSES.map((oneStatus) => (
                  <option key={oneStatus} value={oneStatus}>{oneStatus}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary">Add Application</button>
        </form>
      </div>

      <div className="card">
        <h2>All applications ({placements.length})</h2>
        {tableArea}
      </div>
    </div>
  );
};

export default Placements;