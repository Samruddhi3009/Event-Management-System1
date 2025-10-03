import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css';

// Import CRUD pages
import Create from './pages/Create';
import Update from './pages/Update';
import Delete from './pages/Delete';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Event Management</div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/create">Create</Link>
        <Link to="/update">Update</Link>
        <Link to="/delete">Delete</Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="container">
      <h1 className="main-heading">Welcome to Event Management System</h1>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <Link to="/create">
          <button className="btn">Get Started</button>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/update" element={<Update />} />
        <Route path="/delete" element={<Delete />} />
      </Routes>
    </Router>
  );
}

export default App;
