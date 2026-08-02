import { Link } from "react-router-dom";
import { FaClock, FaTicketAlt } from "react-icons/fa";
function Home() {
  return (
    <div>
      <nav className="navbar">
        <h2>QueueLess Pro</h2>
        <div>
          <Link to="/login">
            <button className="nav-btn">Login</button>
          </Link>

          <Link to="/register">
            <button className="nav-btn register">Register</button>
          </Link>
        </div>

        

      </nav>

      <section className="hero">
        <h1><FaClock/>
        Manage Your Waiting Time
        Without Standing in Long Queues.
        </h1>

        
        <p>
        Book queue tokens online for hospitals,
        banks, colleges, salons and government offices.
        </p>

        <Link to="/book">
          <button className="book-btn"><FaClock />Book Token</button>
        </Link>

        <Link to="/dashboard">
          <button
            className="book-btn"
            style={{ marginLeft: "15px", background: "#16a34a" }}
          >
            View Dashboard →
          </button>
        </Link>
      </section>

      <section className="features">

        <div className="card">
          <h3>Online Token</h3>
          <p>Book your token from anywhere.</p>
        </div>

        <div className="card">
          <h3>Live Queue</h3>
          <p>Check your queue position in real time.</p>
        </div>

        <div className="card">
          <h3>Fast Service</h3>
          <p>No waiting in long physical lines.</p>
        </div>

      </section>
    </div>
  );
}

export default Home;