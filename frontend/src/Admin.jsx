
import React from "react";
import "./Admin.css";

function Admin() {
  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome to your Store Admin Panel!</p>
        </div>
        <span className="admin-status">● Admin</span>
      </header>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Products</h3>
          <h2>4</h2>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <h2>0</h2>
        </div>

        <div className="stat-card">
          <h3>Total Revenue</h3>
          <h2>₹0</h2>
        </div>

        <div className="stat-card">
          <h3>Total Users</h3>
          <h2>0</h2>
        </div>
      </div>

      <section className="admin-section">
        <h2>Store Overview</h2>
        <p>Your store management dashboard is ready.</p>
      </section>
    </div>
  );
}

export default Admin;
