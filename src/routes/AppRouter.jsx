import { Routes, Route } from "react-router-dom";

// Páginas
import Login from "../pages/Login/Login";
import AdminDashboard from "../pages/AdminDahsboard/AdminDashboard";
import UserDashboard from "../pages/UserDashboard/UserDashboard";
import CreateUser from "../pages/CreateUser/CreateUser";

// Protección
import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRouter() {

  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-user"
        element={
          <ProtectedRoute requiredRole="admin">
            <CreateUser />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user"
        element={
          <ProtectedRoute requiredRole="user">
            <UserDashboard />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}