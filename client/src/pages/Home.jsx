import { Link } from "react-router-dom";
import {
  FaHospital,
  FaUniversity,
  FaSchool,
  FaCut,
  FaBuilding,
  FaArrowRight,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import queueImage from "../assets/queue.png";

import "../style.css";

function Home() {
  return (
    <>
      <Navbar />

      <section className="landing">

        <div className="left">

          <span className="badge">
            Smart • Fast • Efficient
          </span>

          <h1>
            Queue<span>Less</span> Pro
          </h1>

          <h2>
            Smart Queue Management System
          </h2>

          <p>
            Skip the waiting, not the service.
            Book your token online and manage
            queues digitally with ease.
          </p>

          <Link to="/book">
            <button className="startBtn">
              Book Token Now
              <FaArrowRight />
            </button>
          </Link>

        </div>

        <div className="right">

          <img
            src={queueImage}
            alt="Queue Illustration"
          />

        </div>

      </section>

      <section className="services">

        <h2>Organizations Supported</h2>

        <div className="service-grid">

          <div className="service-card">
            <FaHospital />
            <h3>Hospital</h3>
            <p>Digital OPD Queue</p>
          </div>

          <div className="service-card">
            <FaUniversity />
            <h3>Bank</h3>
            <p>Banking Queue</p>
          </div>

          <div className="service-card">
            <FaSchool />
            <h3>College</h3>
            <p>Student Service</p>
          </div>

          <div className="service-card">
            <FaCut />
            <h3>Salon</h3>
            <p>Appointment Queue</p>
          </div>

          <div className="service-card">
            <FaBuilding />
            <h3>Government</h3>
            <p>Public Services</p>
          </div>

        </div>

      </section>

      <Footer />

    </>
  );
}

export default Home;