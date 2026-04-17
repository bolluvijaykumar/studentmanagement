import React, { useState } from "react";
import axios from "axios";
import "./StudentRegister.css";
import { useNavigate } from "react-router-dom";
const API_URL = "http://localhost:8080/students";

export default function StudentRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    branch: "",
    password: "",
    
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API_URL}/addstudent`, form);
      setMessage("Registration Successful ✅");
      navigate("/");
      setForm({
        name: "",
        email: "",
        contact: "",
        branch: "",
        password: "",
      });
    } catch (error) {
      setMessage("Registration Failed ❌");
      console.error(error);
    }
  };

  return (
    <div className="register-container">
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit} className="register-form">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={form.contact}
          onChange={handleChange}
        />

        <input
          type="text"
          name="branch"
          placeholder="Branch"
          value={form.branch}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>
           <a href='/'>Already User? Login Here</a>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}
