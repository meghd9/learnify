import React, { useState } from "react";
import "./style.css";
import Button from "../../components/Button/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import config from "../../config/Apiconfig";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";

const LogIn = () => {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${config.baseURL}/login`, {
        username: username.trim(),
        password,
      });
      const token = response.data?.data?.replace("Bearer ", "");

      if (response.data?.success && token) {
        localStorage.setItem("token", token);
        setUserName("");
        setPassword("");
        navigate("/welcome");
      }
    } catch (error) {
      setFormError(error.response?.data?.message || "Unable to log in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <aside className="auth-side">
        <h1>Resume your machine learning path.</h1>
        <p>Keep lessons, quizzes, goals, and certificate progress connected in one workspace.</p>
      </aside>
      <div className="login-container">
        <h2>Log in</h2>
        <p className="auth-intro">Use your course account to continue.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="email"
              value={username}
              placeholder="Enter your email"
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {formError && <p className="form-message form-message-error">{formError}</p>}
          <Button
            type="submit"
            text={isSubmitting ? "Logging in..." : "Login"}
            disabled={isSubmitting}
            icon={LoginRoundedIcon}
          />
        </form>
      </div>
    </div>
  );
};

export default LogIn;
