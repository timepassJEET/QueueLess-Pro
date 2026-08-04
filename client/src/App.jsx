import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookToken from "./pages/BookToken";
import Dashboard from "./pages/Dashboard";
import MyTokens from "./pages/MyTokens";
import QueueStatus from "./pages/QueueStatus";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/book"
        element={
          <ProtectedRoute>
            <BookToken />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-tokens"
        element={
          <ProtectedRoute>
            <MyTokens />
          </ProtectedRoute>
        }
      />

      <Route
        path="/queue-status"
        element={
          <ProtectedRoute>
            <QueueStatus />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;