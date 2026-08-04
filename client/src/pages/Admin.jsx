import { useState, useEffect } from "react";

import {
  FaUsers,
  FaCheckCircle,
  FaClock,
  FaBullhorn,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../style.css";

function Admin() {
  const [tokens, setTokens] = useState([]);

  const loadTokens = () => {
    fetch("http://localhost:5000/api/token/all", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setTokens(data);
        } else {
          alert(data.message);
          setTokens([]);
        }
      })
      .catch(console.error);
  };

  useEffect(() => {
    loadTokens();
  }, []);

  const callNextToken = async () => {
    const response = await fetch(
      "http://localhost:5000/api/token/call-next",
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    const data = await response.json();

    alert(data.message);

    loadTokens();
  };

  const completeToken = async (id) => {
    const response = await fetch(
      `http://localhost:5000/api/token/complete/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    const data = await response.json();

    alert(data.message);

    loadTokens();
  };

  const cancelToken = async (id) => {
    const response = await fetch(
      `http://localhost:5000/api/token/cancel/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    const data = await response.json();

    alert(data.message);

    loadTokens();
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>🛠 Admin Dashboard</h1>

        <p className="admin-subtitle">
          Manage the live queue and monitor all generated tokens.
        </p>

        <h3>Total Tokens Today: {tokens.length}</h3>

        <button
          onClick={callNextToken}
          style={{
            marginBottom: "20px",
            padding: "10px 20px",
            background: "#2563EB",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          <>
            <FaBullhorn />
            &nbsp;
            Call Next Token
          </>
        </button>

        <div className="admin-stats">
          <div className="stat-card">
            <h2>
              <FaUsers />
              &nbsp;
              Total Tokens
            </h2>
            <h1>{tokens.length}</h1>
          </div>

          <div className="stat-card">
            <h2>
              <FaClock />
              &nbsp;
              Waiting
            </h2>
            <h1>{tokens.filter((t) => t.status === "Waiting").length}</h1>
          </div>

          <div className="stat-card">
            <h2>
              <FaCheckCircle />
              &nbsp;
              Completed
            </h2>
            <h1>{tokens.filter((t) => t.status === "Completed").length}</h1>
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Token</th>
              <th>Organization</th>
              <th>Service</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tokens.map((token, index) => (
              <tr key={token._id}>
                <td>{index + 1}</td>
                <td>{token.tokenNumber}</td>
                <td>{token.organization}</td>
                <td>{token.service}</td>
                <td>

                  <span
                    className={`status-badge ${token.status.toLowerCase()}`}
                  >

                    {token.status}

                  </span>

                </td>
                <td>
                  <button
                    onClick={() => completeToken(token._id)}
                    style={{ marginRight: "8px" }}
                  >
                    ✅ Complete
                  </button>

                  <button onClick={() => cancelToken(token._id)}>
                    ❌ Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
}

export default Admin;