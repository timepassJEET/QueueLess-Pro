import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {FaTicketAlt,FaUsers,FaClock} from "react-icons/fa";
import "../style.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    tokenNumber: "--",
    peopleWaiting: 0,
    estimatedTime: "0 Minutes",
  });

  useEffect(() => {

    const loadDashboard = () => {
      fetch("http://localhost:5000/api/token/latest", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setDashboardData(data);
        });
    };

    loadDashboard();

    const interval = setInterval(loadDashboard, 5000);

    return () => clearInterval(interval);

  }, []);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const latestToken = JSON.parse(localStorage.getItem("latestToken"));
  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("latestToken");

  navigate("/login");
};

  return (
    <>
      <Navbar />

    <div className="page-container">
      <div className="dashboard">
       
          <p className="today-date">
            📅 {new Date().toDateString()}
          </p>

          <div className="dashboard-title">
            <h1>Dashboard</h1>

            <p>
              Welcome back,
              <span> {user?.name}</span> 👋
            </p>
          </div>
          <div className="user-info">

            <p>📧 {user?.email}</p>

            <p>👤 {user?.role}</p>

          </div>
          <h2 style={{ marginBottom: "20px" }}>
            Queue Overview
          </h2>
        <div className="dashboard-cards">

          <div className="dash-card">
            <h2>
              <FaTicketAlt />
              Current Token
            </h2>
            <p>{dashboardData.tokenNumber}</p>
          </div>

          <div className="dash-card">
            <h2><FaUsers />
            Queue Length
            </h2>
            <p>{dashboardData.peopleWaiting}</p>
          </div>

          <div className="dash-card">
            <h2><FaClock />
            Estimated Wait
            </h2>
            <p>{dashboardData.estimatedTime}</p>
          </div>

          <div className="dash-card">
  <h2>Your Token</h2>
  <p>{latestToken?.tokenNumber || "--"}</p>
</div>

 <div className="dash-card">
  <h2>Organization</h2>
  <p>{latestToken?.organization || "--"}</p>
</div>

<div className="dash-card">
  <h2>Service</h2>
  <p>{latestToken?.service || "--"}</p>
</div>

<div className="dash-card">
  <h2>Current Status</h2>
              <div
                className={`status-badge ${latestToken?.status?.toLowerCase()}`}
              >
                {latestToken?.status || "--"}
              </div>
</div>

        </div>
      </div>
    </div>  

    <Footer />
    </>
  );
}

export default Dashboard;