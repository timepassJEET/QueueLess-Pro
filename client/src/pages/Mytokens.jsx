import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../style.css";

function MyTokens() {
  const [tokens, setTokens] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://localhost:5000/api/token/user/${user.name}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => res.json())
    .then((data) => {
      setTokens(data.tokens);
    });
}, []);

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>🎫 My Tokens</h1>

        <p className="mytoken-subtitle">
          View all your generated queue tokens.
        </p>

        {tokens.length === 0 && (

          <p
            style={{
              marginTop: "30px",
              color: "#6B7280",
              fontSize: "18px",
            }}
          >
            You haven't generated any tokens yet.
          </p>

        )}

        <div className="tokens-grid">

          {tokens.map((token) => (

            <div className="token-card" key={token._id}>

              <h2>{token.tokenNumber}</h2>

              <h3>🏢 {token.organization}</h3>

              <p>🛠 {token.service}</p>

              <div
                className={`status-badge ${token.status.toLowerCase()}`}
              >
                {token.status}
              </div>

              <small>
                {new Date(token.createdAt).toLocaleDateString()}
              </small>

            </div>

          ))}

        </div>
      </div>

      <Footer />
    </>
  );
}

export default MyTokens;