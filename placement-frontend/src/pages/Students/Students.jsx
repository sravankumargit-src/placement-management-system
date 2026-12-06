import { useState, useEffect } from "react";
import api from "../../services/api.js";
import Message from "../../components/Message/Message.jsx";
import "./Students.css";

const emptyForm = { name: "", email: "", department: "", cgpa: "", phone: "" };

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null); // null = adding, a number = editing
  const [search, setSearch] = useState("");

  const loadStudents = async () => {
    try {
      setStudents(await api.getAll("/students"));
    } catch (err) {
      setError("Could not load students. Is the Java server running?");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // One handler for all inputs: the input's name matches a key in form
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.name.trim() === "" || form.department.trim() === "") {
      setError("Name and department are required.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }
    if (form.cgpa === "" || Number(form.cgpa) < 0 || Number(form.cgpa) > 10) {
      setError("CGPA must be between 0 and 10.");
      return;
    }

    // cgpa must be a number, not text
    const student = { ...form, cgpa: Number(form.cgpa) };

    try {
      if (editingId === null) {
        await api.create("/students", student);
        setSuccess("Student added.");
      } else {
        await api.update("/students", editingId, student);
        setSuccess("Student updated.");
      }
      setForm(emptyForm);
      setEditingId(null);
      loadStudents();
    } catch (err) {
      setError("Could not save the student.");
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      department: student.department,
      cgpa: student.cgpa,
      phone: student.phone,
    });
    setEditingId(student.id);
    setError("");
    setSuccess("");
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student and their applications?")) {
      return;
    }
    try {
      await api.remove("/students", id);
      setSuccess("Student deleted.");
      loadStudents();
    } catch (err) {
      setError("Could not delete the student.");
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const shownStudents = students.filter((student) => {
    const text = search.toLowerCase();
    return (
      student.name.toLowerCase().includes(text) ||
      student.department.toLowerCase().includes(text)
    );
  });

  let tableArea;
  if (loading) {
    tableArea = <p className="message-text">Loading students...</p>;
  } else if (shownStudents.length === 0) {
    tableArea = <p className="message-text">No students found.</p>;
  } else {
    tableArea = (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>CGPA</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shownStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>
                <td>
                  <span className={student.cgpa >= 8 ? "cgpa cgpa-high" : "cgpa"}>
                    {student.cgpa}
                  </span>
                </td>
                <td>{student.phone}</td>
                <td>
                  <button className="btn btn-edit" onClick={() => handleEdit(student)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" onClick={() => handleDelete(student.id)}>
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
      <h1>Students</h1>
      <p className="subtitle">Add, edit, delete and search students.</p>

      <Message type="error" text={error} />
      <Message type="success" text={success} />

      <div className="card">
        <h2>{editingId === null ? "Add a student" : "Edit student"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Name</label>
              <input name="name" value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input name="email" value={form.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Department</label>
              <input name="department" value={form.department} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>CGPA (0 to 10)</label>
              <input name="cgpa" type="number" step="0.1" value={form.cgpa} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            {editingId === null ? "Add Student" : "Update Student"}
          </button>
          {editingId !== null && (
            <button type="button" className="btn btn-gray" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h2>All students ({students.length})</h2>
        <input
          className="search-box"
          placeholder="Search by name or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {tableArea}
      </div>
    </div>
  );
};

export default Students;