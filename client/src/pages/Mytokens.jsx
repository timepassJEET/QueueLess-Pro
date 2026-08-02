import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../style.css";

function MyTokens() {
  const [tokens, setTokens] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/token/all")
      .then((res) => res.json())
      .then((data) => {
        setTokens(data);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>My Tokens</h1>

        <table
          style={{
            width: "90%",
            margin: "30px auto",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th>Token</th>
              <th>Organization</th>
              <th>Service</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {tokens.map((token) => (
              <div className="token-card" key={token.id}>
              <h2>{token.tokenNumber}</h2>
              <h3>{token.organization}</h3>
              <p>{token.service}</p>
              <span>{token.status}</span>
              </div>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
}

export default MyTokens;