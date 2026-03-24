import "./Login.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {

  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, role, user } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {

    if (!user || !role) return;

    if (role === "admin") {
      navigate("/admin");
    } else if (role === "user") {
      navigate("/user");
    }

  }, [user, role, navigate]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await login(email, password);

    } catch (err) {

      setError("Incorrect credentials...");

    }

  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>° LOGIN °</h1>

        <form onSubmit={handleSubmit}>
          <input
            className="login-input"
            type="email"
            placeholder=" Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="login-password-container">
            <input
              className="login-input"
              type={showPassword ? "text" : "password"}
              placeholder=" Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="login-toggle"
              onClick={() => setShowPassword(prev => !prev)}
            >
              <img src="/iconShowPW.png" className="login-icon" />
            </button>
          </div>

          <button className="login-btn" type="submit">
            Login
          </button>
        </form>

        {error && <p className="login-error">{error}</p>}

      </div>
    </div>
  );

}