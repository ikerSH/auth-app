import "./UserDashboard.css";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

import { getUsers } from "../../services/userService";

export default function UserDashboard() {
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

  return (
    <div className="user-page">
      <div className="user-card">
        <h1>- USER PANEL -</h1>

        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {role}</p>

        <button className="user-logout" onClick={logout}>
          LogOut
        </button>

        <hr />

        <div className="user-list">
          <h2>User List:</h2>  <br />

          {users.map((u) => (
            <div key={u.id} className="user-item">
              {u.email} - {u.role}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}