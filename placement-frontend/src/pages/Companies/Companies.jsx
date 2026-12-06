import { useState, useEffect } from "react";
import api from "../../services/api.js";
import Message from "../../components/Message/Message.jsx";
import "./Companies.css";

const emptyForm = { name: "", jobRole: "", location: "", packageLpa: "", minCgpa: "" };

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const loadCompanies = async () => {
    try {
      setCompanies(await api.getAll("/companies"));
    } catch (err) {
      setError("Could not load companies. Is the Java server running?");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.name.trim() === "" || form.jobRole.trim() === "") {
      setError("Company name and job role are required.");
      return;
    }
    if (form.packageLpa === "" || Number(form.packageLpa) <= 0) {
      setError("Enter a valid package (greater than 0).");
      return;
    }
    if (form.minCgpa === "" || Number(form.minCgpa) < 0 || Number(form.minCgpa) > 10) {
      setError("Minimum CGPA must be between 0 and 10.");
      return;
    }

    const company = {
      ...form,
      packageLpa: Number(form.packageLpa),
      minCgpa: Number(form.minCgpa),
    };

    try {
      if (editingId === null) {
        await api.create("/companies", company);
        setSuccess("Company added.");
      } else {
        await api.update("/companies", editingId, company);
        setSuccess("Company updated.");
      }
      setForm(emptyForm);
      setEditingId(null);
      loadCompanies();
    } catch (err) {
      setError("Could not save the company.");
    }
  };

  const handleEdit = (company) => {
    setForm({
      name: company.name,
      jobRole: company.jobRole,
      location: company.location,
      packageLpa: company.packageLpa,
      minCgpa: company.minCgpa,
    });
    setEditingId(company.id);
    setError("");
    setSuccess("");
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this company and its applications?")) {
      return;
    }
    try {
      await api.remove("/companies", id);
      setSuccess("Company deleted.");
      loadCompanies();
    } catch (err) {
      setError("Could not delete the company.");
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const shownCompanies = companies.filter((company) => {
    const text = search.toLowerCase();
    return (
      company.name.toLowerCase().includes(text) ||
      company.jobRole.toLowerCase().includes(text)
    );
  });

  let tableArea;
  if (loading) {
    tableArea = <p className="message-text">Loading companies...</p>;
  } else if (shownCompanies.length === 0) {
    tableArea = <p className="message-text">No companies found.</p>;
  } else {
    tableArea = (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Job role</th>
              <th>Location</th>
              <th>Package (LPA)</th>
              <th>Min CGPA</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shownCompanies.map((company) => (
              <tr key={company.id}>
                <td>{company.name}</td>
                <td>{company.jobRole}</td>
                <td>{company.location}</td>
                <td className="package">{company.packageLpa}</td>
                <td>{company.minCgpa}</td>
                <td>
                  <button className="btn btn-edit" onClick={() => handleEdit(company)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => handleDelete(company.id)}>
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
      <h1>Companies</h1>
      <p className="subtitle">Companies that visit the campus for placements.</p>

      <Message type="error" text={error} />
      <Message type="success" text={success} />

      <div className="card">
        <h2>{editingId === null ? "Add a company" : "Edit company"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Company name</label>
              <input name="name" value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Job role</label>
              <input name="jobRole" value={form.jobRole} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Package (LPA)</label>
              <input name="packageLpa" type="number" step="0.1" value={form.packageLpa} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Minimum CGPA</label>
              <input name="minCgpa" type="number" step="0.1" value={form.minCgpa} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            {editingId === null ? "Add Company" : "Update Company"}
          </button>
          {editingId !== null && (
            <button type="button" className="btn btn-gray" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h2>All companies ({companies.length})</h2>
        <input
          className="search-box"
          placeholder="Search by company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {tableArea}
      </div>
    </div>
  );
};

export default Companies;