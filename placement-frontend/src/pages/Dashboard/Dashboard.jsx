import { useState, useEffect } from "react";
import api from "../../services/api.js";
import Message from "../../components/Message/Message.jsx";
import "./Dashboard.css";

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs once when the page opens
  useEffect(() => {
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

    loadData();
  }, []);

  if (loading) {
    return <p className="message-text">Loading dashboard...</p>;
  }

  if (error) {
    return <Message type="error" text={error} />;
  }

  const selected = placements.filter((p) => p.status === "Selected");

  // A Set keeps unique values, so a student selected twice counts once
  const placedCount = new Set(selected.map((p) => p.studentId)).size;

  let percentage = 0;
  if (students.length > 0) {
    percentage = Math.round((placedCount / students.length) * 100);
  }

  const getStudentName = (id) => {
    const student = students.find((s) => s.id === id);
    return student ? student.name : "Deleted student";
  };

  const getCompany = (id) => {
    return companies.find((c) => c.id === id);
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p className="subtitle">A quick look at your placement season.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{students.length}</h3>
          <p>Total students</p>
        </div>
        <div className="stat-card">
          <h3>{companies.length}</h3>
          <p>Companies</p>
        </div>
        <div className="stat-card">
          <h3>{placements.length}</h3>
          <p>Applications</p>
        </div>
        <div className="stat-card">
          <h3>{placedCount}</h3>
          <p>Students placed</p>
        </div>
        <div className="stat-card">
          <h3>{percentage}%</h3>
          <p>Placement percentage</p>
        </div>
      </div>

      <div className="card">
        <h2>Selected students</h2>

        {selected.length === 0 ? (
          <p className="message-text">No student has been selected yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Package (LPA)</th>
                </tr>
              </thead>
              <tbody>
                {selected.map((placement) => {
                  const company = getCompany(placement.companyId);
                  return (
                    <tr key={placement.id}>
                      <td>{getStudentName(placement.studentId)}</td>
                      <td>{company ? company.name : "Deleted company"}</td>
                      <td>{company ? company.jobRole : "-"}</td>
                      <td>{company ? company.packageLpa : "-"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;