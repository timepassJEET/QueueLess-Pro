function Admin() {
  const [tokens, setTokens] = useState([]);

  const loadTokens = () => {
    fetch("http://localhost:5000/api/token/all")
      .then((res) => res.json())
      .then((data) => {
        setTokens(data);
      });
  };

  useEffect(() => {
    loadTokens();
  }, []);

  return (
    <>
      <Navbar />

    <div className="dashboard">
        <h1>Admin Panel</h1>

        <h3>Total Tokens Today: {tokens.length}</h3>

        <div className="admin-stats">
          <div className="stat-card">
            <h2>Total Tokens</h2>
            <h1>{tokens.length}</h1>
        </div>

        <div className="stat-card">
          <h2>Waiting</h2>
          <h1>{tokens.filter(token => token.status === "Waiting").length}</h1>
        </div>

        <div className="stat-card">
          <h2>Completed</h2>
          <h1>{tokens.filter(token => token.status === "Completed").length}</h1>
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
            </tr>
          </thead>

          <tbody>
            {tokens.map((token, index) => (
              <tr key={token.id}>
                <td>{index + 1}</td>
                <td>{token.tokenNumber}</td>
                <td>{token.organization}</td>
                <td>{token.service}</td>
                <td>{token.status}</td>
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