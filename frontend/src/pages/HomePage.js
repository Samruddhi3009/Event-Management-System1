import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to Event Management System</h1>
      <button onClick={() => navigate("/create")}>
        Get Started
      </button>
    </div>
  );
}

export default HomePage;
