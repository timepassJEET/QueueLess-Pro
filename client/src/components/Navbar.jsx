import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">
      QueueLess Pro
      </h2>

      <div>
        <Link to="/">
          <button className="nav-btn">Home</button>
        </Link>

        <Link to="/book">
          <button className="nav-btn">Book Token</button>
        </Link>

        <Link to="/dashboard">
          <button className="nav-btn">Dashboard</button>
        </Link>

        <Link to="/admin">
          <button className="nav-btn">Admin</button>
        </Link>

        <Link to="/queue-status">
          <button className="nav-btn">Queue Status</button>
        </Link>

        <Link to="/my-tokens">
          <button className="nav-btn">My Tokens</button>
        </Link>

        <Link to="/login">
          <button className="nav-btn">Login</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;