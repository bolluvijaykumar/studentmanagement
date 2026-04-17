import React, { useState } from "react";
import axios from "axios";
import "./StudentLogin.css";
import { useNavigate } from "react-router-dom";
const API_URL = "http://localhost:8080/students";

export default function StudentLogin() {
  const [form, setForm] = useState({
    email: "",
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
      // 🔥 Call your login API
      const res = await axios.post(`${API_URL}/login`, form);

      if (res.data) {
        setMessage("Login Successful ✅");

        // Optional: store user
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/dashboard");
      } else {
        setMessage("Invalid Credentials ❌");
      }
    } catch (error) {
      setMessage("Login Failed ❌");
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <h2>Student Login</h2>

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
        <a href='/register'>New User? Register</a>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}
