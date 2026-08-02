import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHospital, FaUniversity, FaSchool, FaCut, FaBuilding } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../style.css";

const services = {
  Hospital: ["General OPD", "Dental", "Eye", "Blood Test"],
  Bank: ["Cash Deposit", "Cash Withdrawal", "Loan", "Account Opening"],
  College: ["Fee Counter", "Library", "Examination Cell", "Academic Office"],
  Salon: ["Haircut", "Facial", "Spa", "Hair Wash"],
  "Government Office": [
    "Passport",
    "Driving Licence",
    "Aadhaar",
    "Income Certificate"
  ],
};

function BookToken() {
  const [organization, setOrganization] = useState("");
  const [service, setService] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleGenerateToken = async () => {
  if (!organization || !service) {
    alert("Please select organization and service");
    return;
  }

  setLoading(true);

  const response = await fetch(
    "http://localhost:5000/api/token/generate",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        organization,
        service,
      }),
    }
  );

  const data = await response.json();

  setLoading(false);

  alert(data.message);

  if (data.success) {
    console.log(data.token);
    navigate("/dashboard");
  }
};

  return (
    <>
      <Navbar />

      <div className="auth-container">
        <div className="auth-box">
          <div className="book-icon">
            <FaHospital />
      </div>

      <h2>Book Your Token</h2>

          <select
            value={organization}
            onChange={(e) => {
              setOrganization(e.target.value);
              setService("");
            }}
          >
            <option value="">Select Organization</option>
            {Object.keys(services).map((org) => (
              <option key={org}>{org}</option>
            ))}
          </select>

          {organization && (
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">Select Service</option>

              {services[organization].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          )}

          <button onClick={handleGenerateToken} disabled={loading}>
            {loading ? "Generating..." : "Generate Token →"}
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default BookToken;