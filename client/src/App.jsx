import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookToken from "./pages/BookToken";
import Dashboard from "./pages/Dashboard";
import MyTokens from "./pages/MyTokens";
import QueueStatus from "./pages/QueueStatus";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/book" element={<BookToken />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/my-tokens" element={<MyTokens />} />
      <Route path="/queue" element={<QueueStatus />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/queue-status" element={<QueueStatus />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default App;