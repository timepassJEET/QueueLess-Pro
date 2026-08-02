import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function QueueStatus() {
  const [queue, setQueue] = useState({
    currentToken: "--",
    yourToken: "--",
    peopleAhead: 0,
    status: "Loading...",
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/token/status")
      .then((res) => res.json())
      .then((data) => {
        setQueue(data);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>Live Queue Status</h1>

  

          <div className="card">
          <h2>Current Token</h2>
          <h1>{queue.currentToken}</h1>
          <p>Your Token : {queue.yourToken}</p>
          <p>People Ahead : {queue.peopleAhead}</p>
          <p>Status : {queue.status}</p>
          </div>
      </div>

      <Footer />
    </>
  );
}

export default QueueStatus;