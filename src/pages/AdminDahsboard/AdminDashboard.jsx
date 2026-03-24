import "./AdminDashboard.css";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

import {
  getUsers,
  deleteUser,
  updateUserRole
} from "../../services/userService";

export default function AdminDashboard() {

  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  const loadUsers = async () => {

    try {

      const data = await getUsers();

      setUsers(data);

    } catch (error) {

      console.error("Error loading users:", error);

    }

  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {

    try {

      await deleteUser(id);

      loadUsers();

    } catch (error) {

      console.error("Error deleting user:", error);

    }

  };

  const handleRoleChange = async (id, newRole) => {

    try {

      await updateUserRole(id, newRole);

      loadUsers();

    } catch (error) {

      console.error("Error updating role:", error);

    }

  };

  return (
    <div className="admin-page">
      <div className="admin-card">
        <h1>* ADMIN PANEL *</h1>

        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {role}</p>

        <button className="admin-logout" onClick={logout}>
          LogOut
        </button> <br />

        <hr />

        <button
          className="admin-create"
          onClick={() => navigate("/create-user")}
        >
          Create User
        </button>

        <hr />

        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.email}</td>

                <td>
                  <select
                    value={u.role}
                    onChange={(e) =>
                      handleRoleChange(u.id, e.target.value)
                    }
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>

                <td>
                  <button onClick={() => handleDelete(u.id)} className="admin-btn-delete">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}