import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar({ title = "Expense Tracker" }) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="topbar">
      <Link className="brand" to="/">{title}</Link>
      <div className="topbar-right">
        {isAuthenticated && <span className="welcome-text">Hi, {user?.name}</span>}
        {isAuthenticated && <button className="button-light" onClick={handleLogout}>Logout</button>}
        {!isAuthenticated && <Link className="button-light link-button" to="/login">Login</Link>}
      </div>
    </header>
  );
}
