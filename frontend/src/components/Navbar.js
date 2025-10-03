import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
      <ul style={{ display: "flex", listStyle: "none", gap: "15px" }}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/create">Add Event</Link></li>
        <li><Link to="/update">Update Event</Link></li>
        <li><Link to="/delete">Delete Event</Link></li>
        <li><Link to="/read">View Events</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
