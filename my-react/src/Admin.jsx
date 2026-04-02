import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [users, setUsers] = useState([
    { id: 1, name: "Ajith ", email: "ajith0@gmail.com", role: "User" },
    { id: 2, name: "Nishanth", email: "nishanth12@gmail.com", role: "User" },
    { id: 3, name: "Yashaswi", email: "yashaswi45@gmail.com", role: "User" },
    { id: 4, name: "Deekshith", email: "deekshith12@gmail.com",role: "User" },
    { id: 5, name: "Murali", email: "murali123@gmail.com",role: "User" },
    { id: 6, name: "Mithun", email: "mithun45@gmail.com", role: "User" },
    { id: 7, name: "Varna", email: "varna78@gmail.com", role: "User" },
    { id: 8, name: "Chirag", email: "chirag90@gmail.com",role: "User" },
    { id: 9, name: "Bharath", email: "bharath123@gmail.com",role: "User" },
    { id: 10, name: "Arjan", email: "arjan123@gmail.com", role: "User" }
  ]);
  const [destinations, setDestinations] = useState([
    { id: 1, name: "Ajith", country: "Paris", popularity: 95 },
    { id: 2, name: "Nishanth", country: "Goa", popularity: 90 },
    { id: 3, name: "Yashaswi", country: "New York", popularity: 85 },
    { id: 4, name: "Deekshith", country: "Dubai", popularity: 80 },
    { id: 5, name: "Murali", country: "Tokyo", popularity: 75 },
    { id: 6, name: "Mithun", country: "Rome", popularity: 70 },
    { id: 7, name: "Varna", country: "Barcelona", popularity: 65 },
    { id: 8, name: "Chirag", country: "Sydney", popularity: 60 },
    { id: 9, name: "Bharath", country: "Singapore", popularity: 55 },
    { id: 10, name: "Arjan", country: "Istanbul", popularity: 50 }
  ]);
  const [newDestination, setNewDestination] = useState({
    name: "",
    country: "", 
    popularity: "",
  });

  const handleAddDestination = (e) => {
    e.preventDefault();
    if (
      newDestination.name &&
      newDestination.country &&
      newDestination.popularity
    ) {
      setDestinations([
        ...destinations,
        {
          id: destinations.length + 1,
          ...newDestination,
          popularity: parseInt(newDestination.popularity),
        },
      ]);
      setNewDestination({ name: "", country: "", popularity: "" });
    }
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleDeleteDestination = (id) => {
    setDestinations(destinations.filter((dest) => dest.id !== id));
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
    <Link to="/home">
          <button className="home-btn">Home</button>
        </Link>
          <Link to="/">
          <button className="logout-btn">Logout</button>
       </Link>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>
        <button
          className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
        <button
          className={`tab-btn ${activeTab === "destinations" ? "active" : ""}`}
          onClick={() => setActiveTab("destinations")}
        >
          Destinations
        </button>
      </div>

      <div className="admin-content">
        {activeTab === "dashboard" && (
          <div className="dashboard">
            <h2>Welcome to Admin Page</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{users.length}</h3>
                <p>Total Users</p>
              </div>
              <div className="stat-card">
                <h3>{destinations.length}</h3>
                <p>Total Destinations</p>
              </div>
              <div className="stat-card">
                <h3>12</h3>
                <p>Active Bookings</p>
              </div>
              <div className="stat-card">
                <h3>$5,240</h3>
                <p>Revenue</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="users-section">
            <h2>User Management</h2>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      <button className="edit-btn">Edit</button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "destinations" && (
          <div className="destinations-section">
            <h2>Destination Management</h2>

            <div className="add-destination-form">
              <h3>Add New Destination</h3>
              <form onSubmit={handleAddDestination}>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Destination Name"
                    value={newDestination.name}
                    onChange={(e) =>
                      setNewDestination({
                        ...newDestination,
                        name: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Country"
                    value={newDestination.country}
                    onChange={(e) =>
                      setNewDestination({
                        ...newDestination,
                        country: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <input
                    type="number"
                    placeholder="Popularity (1-100)"
                    max="100"
                    min="1"
                    value={newDestination.popularity}
                    onChange={(e) =>
                      setNewDestination({
                        ...newDestination,
                        popularity: e.target.value,
                      })
                    }
                  />
                </div>
                <button type="submit" className="add-btn">
                  Add Destination
                </button>
              </form>
            </div>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Country</th>
                  <th>Popularity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {destinations.map((dest) => (
                  <tr key={dest.id}>
                    <td>{dest.id}</td>
                    <td>{dest.name}</td>
                    <td>{dest.country}</td>
                    <td>{dest.popularity}%</td>
                    <td>
                      <button className="edit-btn">Edit</button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteDestination(dest.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
