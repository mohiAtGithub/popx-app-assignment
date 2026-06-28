import "./Login.css";
import MobileLayout from "../Components/MobileLayout";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid =
    email.trim() !== "" && password.trim() !== "";

  const handleLogin = () => {
    if (isFormValid) {
      navigate("/account");
    }
  };

  return (
    <MobileLayout>
      <div className="login-page">
        <h1 className="login-title">
          Signin to your <br />
          PopX account
        </h1>

        <p className="login-text">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className={`login-btn ${isFormValid ? "active" : ""}`}
          disabled={!isFormValid}
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </MobileLayout>
  );
}

export default Login;