import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Login() {
  const [loginData, setLoginData] = useState({ email: "", password: "", captcha: "" });
  const [captcha, setCaptcha] = useState("");

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const fetchCaptcha = async () => {
    try {
      const res = await api.get("/auth/captcha");
      setCaptcha(res.data);
    } catch (err) {
      console.error("Failed to load captcha", err);
    }
  };

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/login", loginData);
      alert("Login successful!");
      window.location.href = "/home";
    } catch (err) {
      alert(err.response?.data || "Login failed");
      fetchCaptcha();
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to your FIR account</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email" 
              placeholder="Enter your email" 
              required 
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="Enter your password" 
              required 
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Security Verification</label>
            <div className="captcha-container">
              <div className="captcha-display">
                <span className="captcha-text">{captcha}</span>
                <button type="button" onClick={fetchCaptcha} className="btn-refresh">
                  ↻ Refresh
                </button>
              </div>
              <input 
                type="text" 
                name="captcha" 
                placeholder="Enter captcha above" 
                required 
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary">
            Sign In
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/">Create one here</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Login;