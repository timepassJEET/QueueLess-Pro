import { Link, useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("latestToken");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        Queue<span>Less</span> Pro
      </div>

      <ul className="nav-links">

  <li>
    <Link to="/">Home</Link>
  </li>

  {token ? (
    <>
      <li>
        <Link to="/book">Book Token</Link>
      </li>

      <li>
        <Link to="/dashboard">Dashboard</Link>
      </li>

      <li>
        <Link to="/queue-status">Queue</Link>
      </li>

      <li>
        <Link to="/my-tokens">My Tokens</Link>
      </li>

      <li>
        <Link to="/admin">Admin</Link>
      </li>
    </>
  ) : (
    <>
      <li>
        <Link to="/login">Login</Link>
      </li>

      <li>
        <Link to="/register">Register</Link>
      </li>
    </>
  )}

</ul>

      {token && (
  <button className="logout-btn" onClick={handleLogout}>
    <FaSignOutAlt />
    Logout
  </button>
)}

    </nav>
  );
}

export default Navbar;