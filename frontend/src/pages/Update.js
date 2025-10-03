// src/pages/Update.js
import React, { useState, useEffect } from "react";

function Update() {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [updateType, setUpdateType] = useState(""); // "date" or "location"
  const [message, setMessage] = useState("");

  // ✅ Fetch events
  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Error fetching events:", err));
  }, []);

  // ✅ Handle update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedEventId || !updateType) {
      setMessage("⚠️ Please select an event and update type.");
      return;
    }

    // Build update object
    let updateData = {};
    if (updateType === "date") updateData.eventDate = eventDate;
    if (updateType === "location") updateData.eventLocation = eventLocation;

    try {
      const response = await fetch(
        `http://localhost:8080/api/events/${selectedEventId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updateData),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }

      setMessage("✅ Event updated successfully!");
      setEventDate("");
      setEventLocation("");
      setUpdateType("");
    } catch (err) {
      setMessage("❌ Failed to update: " + err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Update Event</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Select Event */}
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

        {/* Select Update Type */}
        <select
          value={updateType}
          onChange={(e) => setUpdateType(e.target.value)}
          style={styles.dropdown}
        >
          <option value="">-- Select Field to Update --</option>
          <option value="date">Event Date</option>
          <option value="location">Event Location</option>
        </select>

        {/* Conditionally show inputs */}
        {updateType === "date" && (
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            style={styles.input}
          />
        )}

        {updateType === "location" && (
          <input
            type="text"
            placeholder="Enter new location"
            value={eventLocation}
            onChange={(e) => setEventLocation(e.target.value)}
            style={styles.input}
          />
        )}

        <button type="submit" style={styles.updateButton}>
          Update Event
        </button>
      </form>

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
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  dropdown: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  updateButton: {
    padding: "10px",
    background: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  message: {
    marginTop: "15px",
    fontWeight: "bold",
  },
};

export default Update;
