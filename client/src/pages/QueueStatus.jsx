import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  FaTicketAlt,
  FaUsers,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

function QueueStatus() {
  const [queue, setQueue] = useState({
    currentToken: "--",
    yourToken: "--",
    peopleAhead: 0,
    status: "Loading...",
  });

  useEffect(() => {

    const loadQueue = () => {
      fetch("http://localhost:5000/api/token/status", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setQueue(data);
        });
    };

    loadQueue();

    const interval = setInterval(loadQueue, 5000);

    return () => clearInterval(interval);

  }, []);

  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>📊 Live Queue Status</h1>

        <p className="queue-subtitle">
          Your queue status updates automatically every 5 seconds.
        </p>
        <div className="dashboard-cards">

          <div className="dash-card">
            <h2>
              <FaTicketAlt />
              Current Token
            </h2>
            <h1>{queue.currentToken}</h1>
          </div>

          <div className="dash-card">
            <h2>
              <FaTicketAlt />
              Your Token
            </h2>
            <h1>{queue.yourToken}</h1>
          </div>

          <div className="dash-card">
            <h2>
              <FaUsers />
              People Ahead
            </h2>
            <h1>{queue.peopleAhead}</h1>
          </div>

          <div className="dash-card">

            <h2>
              <FaClock />
              Estimated Wait
            </h2>

            <h1>{queue.peopleAhead * 2} Min</h1>

          </div>

          <div className="dash-card">
            <h2>
              <FaCheckCircle />
              Status
            </h2>
            <div
              className={`status-badge ${queue.status.toLowerCase()}`}
            >
              {queue.status}
            </div>
          </div>

</div>  

          
      </div>

      <Footer />
    </>
  );
}

export default QueueStatus;