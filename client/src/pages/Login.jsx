import API from "../api/authApi";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
  if (localStorage.getItem("token")) {
    navigate("/dashboard");
  }
}, [navigate]);

  const handleLogin = async () => {
  try {
    setLoading(true);

    const response = await API.post("/auth/login", {
      email,
      password,
    });

    const data = response.data;

    setLoading(false);

    alert(data.message);

    if (data.success) {
      // Save JWT Token
      localStorage.setItem("token", data.token);

      // Save logged-in user
      localStorage.setItem("user", JSON.stringify(data.user));

      

      navigate("/dashboard");
    }
  } catch (error) {
    setLoading(false);

    alert(
      error.response?.data?.message || "Something went wrong"
    );
  }
};
  return (
    <div className="auth-container">
      <div className="auth-box">

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Logging In..." : "Login"}
        </button>

        <p>Don't have an account? Register</p>

      </div>
    </div>
  );
}

export default Login;