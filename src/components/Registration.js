import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Registration() {
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    mobileNumber: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const payload = {
      firstName: formData.firstName,
      middleName: formData.middleName,
      lastName: formData.lastName,
      mobileNumber: formData.mobileNumber,
      email: formData.email,
      password: formData.password
    };

    try {
      await api.post("/auth/register", payload);
      alert("Registration successful! Redirecting to login...");
      window.location.href = "/login";
    } catch (err) {
      alert(err.response?.data || "Error registering user");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Join our FIR management system</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input 
                type="text" 
                name="firstName" 
                placeholder="Enter first name" 
                required 
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Middle Name</label>
              <input 
                type="text" 
                name="middleName" 
                placeholder="Enter middle name" 
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Last Name *</label>
            <input 
              type="text" 
              name="lastName" 
              placeholder="Enter last name" 
              required 
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Mobile Number *</label>
            <input 
              type="text" 
              name="mobileNumber" 
              placeholder="Enter 10-digit mobile number" 
              required 
              pattern="[0-9]{10}" 
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input 
              type="email" 
              name="email" 
              placeholder="Enter email address" 
              required 
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password *</label>
              <input 
                type="password" 
                name="password" 
                placeholder="Create password" 
                required 
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Confirm Password *</label>
              <input 
                type="password" 
                name="confirmPassword" 
                placeholder="Confirm password" 
                required 
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary">
            Create Account
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in here</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Registration;