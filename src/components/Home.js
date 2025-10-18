import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function Home() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalFirs: 0,
    recentFirs: []
  });
  const [userInfo, setUserInfo] = useState({
    name: "User"
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get("/fir");
      setStats({
        totalFirs: res.data.length,
        recentFirs: res.data.slice(-3).reverse() // Get last 3 FIRs
      });
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    }
  };

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to logout?")) {
      try {
        await api.post("/auth/logout");
        alert("Logged out successfully!");
        window.location.href = "/login";
      } catch (err) {
        console.error("Logout error", err);
        window.location.href = "/login";
      }
    }
  };

  const dashboardCards = [
    {
      id: 1,
      title: "Create New FIR",
      description: "File a new First Information Report",
      icon: "📝",
      color: "primary",
      action: () => navigate("/fir-form"),
      stats: null
    },
    {
      id: 2,
      title: "View All FIRs",
      description: "Browse and manage existing FIR records",
      icon: "📊",
      color: "secondary",
      action: () => navigate("/report"),
      stats: `${stats.totalFirs} Total Records`
    }
  ];

  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <div className="header-content">
          <div className="welcome-section">
            <h1>Welcome back, {userInfo.name}!</h1>
            <p>FIR Management System Dashboard</p>
          </div>
          <div className="header-actions">
            <div className="user-info">
              <button onClick={handleLogout} className="btn-logout">
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="dashboard-main">
        {/* Quick Stats */}
        <div className="stats-overview">
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <h3>{stats.totalFirs}</h3>
              <p>Total FIRs</p>
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="action-cards">
          <h2>Quick Actions</h2>
          <div className="cards-grid">
            {dashboardCards.map(card => (
              <div 
                key={card.id} 
                className={`action-card card-${card.color}`}
                onClick={card.action}
              >
                <div className="card-icon">
                  <span>{card.icon}</span>
                </div>
                <div className="card-content">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  {card.stats && (
                    <div className="card-stats">
                      <span>{card.stats}</span>
                    </div>
                  )}
                </div>
                <div className="card-arrow">
                  →
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State for New Users */}
        {stats.totalFirs === 0 && (
          <div className="empty-dashboard">
            <div className="empty-icon">🎯</div>
            <h3>Welcome to FIR Management System</h3>
            <p>Start by creating your first FIR record to get organized!</p>
            <button 
              onClick={() => navigate("/fir-form")} 
              className="btn-primary btn-large"
            >
              Create Your First FIR
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <p>&copy; 2024 FIR Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;