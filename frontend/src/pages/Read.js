import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Read() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Error fetching events:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        All Events
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#f9f9f9",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr style={{ background: "#007bff", color: "white" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Date</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Location
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Description
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id}>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {event.id}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {event.eventName}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {event.eventDate}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {event.eventLocation}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {event.description}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {/* ✅ Pass the ID in the link */}
                <Link to={`/update/${event.id}`}>
                  <button
                    style={{
                      marginRight: "10px",
                      padding: "5px 10px",
                      background: "#28a745",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Update
                  </button>
                </Link>
                <button
                  style={{
                    padding: "5px 10px",
                    background: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    fetch(`http://localhost:8080/api/events/${event.id}`, {
                      method: "DELETE",
                    }).then(() =>
                      setEvents(events.filter((e) => e.id !== event.id))
                    )
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Read;
