// src/pages/Delete.js
import React, { useState, useEffect } from "react";

function Delete() {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Fetch events
  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Error fetching events:", err));
  }, []);

  // ✅ Handle delete
  const handleDelete = () => {
    if (!selectedEventId) {
      setMessage("⚠️ Please select an event to delete.");
      return;
    }

    fetch(`http://localhost:8080/api/events/${selectedEventId}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete");
        setMessage("✅ Event deleted successfully!");
        setEvents(events.filter((event) => event.id !== Number(selectedEventId)));
        setSelectedEventId("");
      })
      .catch(() => setMessage("❌ Failed to delete the event."));
  };

  return (
    <div className="delete-container" style={styles.container}>
      <h2 style={styles.heading}>Delete Event</h2>

      {/* Dropdown + button in one row */}
      <div style={styles.row}>
        <select
          value={selectedEventId}
          onChange={(e) => setSelectedEventId(e.target.value)}
          style={styles.dropdown}
        >
          <option value="">-- Choose Event --</option>
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.eventName}
            </option>
          ))}
        </select>

        <button onClick={handleDelete} style={styles.deleteButton}>
          Delete
        </button>
      </div>

      {/* Success/Error Message */}
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "500px",
    margin: "40px auto",
    background: "#f9f9f9",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  heading: {
    marginBottom: "20px",
    color: "#333",
  },
  row: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
  },
  dropdown: {
    flex: 1,
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  deleteButton: {
    padding: "8px 15px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  message: {
    marginTop: "15px",
    fontWeight: "bold",
  },
};

export default Delete;
