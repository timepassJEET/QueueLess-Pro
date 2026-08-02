import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {FaTicketAlt,FaUsers,FaClock} from "react-icons/fa";
import "../style.css";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    tokenNumber: "--",
    peopleWaiting: 0,
    estimatedTime: "0 Minutes",
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/token/latest")
      .then((res) => res.json())
      .then((data) => {
        setDashboardData(data);
      });
  }, []);

  return (
    <>
      <Navbar />

    <div className="page-container">
      <div className="dashboard">
        <h1>Welcome 👋</h1>

        <div className="dashboard-cards">

          <div className="dash-card">
            <h2>
              <FaTicketAlt />
              Today's Token
            </h2>
            <p>{dashboardData.tokenNumber}</p>
          </div>

          <div className="dash-card">
            <h2><FaUsers />
            People Waiting
            </h2>
            <p>{dashboardData.peopleWaiting}</p>
          </div>

          <div className="dash-card">
            <h2><FaClock />
            Estimated Time
            </h2>
            <p>{dashboardData.estimatedTime}</p>
          </div>

        </div>
      </div>
    </div>  

    <Footer />
    </>
  );
}

export default Dashboard;