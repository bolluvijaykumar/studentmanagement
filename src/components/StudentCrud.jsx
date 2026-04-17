import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StudentCrud.css";

const API_URL = "http://localhost:8080/students";

export default function StudentCRUD() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    branch: "",
    password: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(`${API_URL}/getstudents`);
    setStudents(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API_URL}/updatestudent/${editId}`, form);
      } else {
        await axios.post(`${API_URL}/addstudent`, form);
      }

      setForm({ name: "", email: "", contact: "", branch: "", password: "" });
      setEditId(null);
      fetchStudents();
    } catch (error) {
      console.error("Error saving student:", error);
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      contact: student.contact,
      branch: student.branch,
      password: student.password,
    });
    setEditId(student.id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/deletestudent/${id}`);
      fetchStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  return (
    <div className="container">
         <a href='/'>Logout</a>
      <h1 className="title">Student CRUD</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          name="contact"
          value={form.contact}
          onChange={handleChange}
          placeholder="Contact"
        />
        <input
          name="branch"
          value={form.branch}
          onChange={handleChange}
          placeholder="Branch"
        />
        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          type="password"
        />

        <button type="submit" className="btn">
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Contact</th>
            <th>Branch</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.contact}</td>
              <td>{s.branch}</td>
              <td>
                <button
                  onClick={() => handleEdit(s)}
                  className="edit-btn">
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="delete-btn"
                >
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
