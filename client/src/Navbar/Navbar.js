import React from "react";
import "./style.css";
import img from "../assets/Images/logo.png";
import Button from "../components/Button/Button";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();

  const handleHomePage = () => {
    navigate(loggedIn ? "/welcome" : "/");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className='wrapper'>
      <div className='navbar'>
        <img className='logo' src={img} alt='Logo' onClick={handleHomePage} />
        <Button text="LEARNIFY" onClick={handleHomePage} />
      </div>
      <div className='side-wrapper'>
        {loggedIn ? (
          <Button text="Logout" onClick={handleLogout} />
        ) : (
          <>
            <Button text="Login" onClick={handleLogin} />
            <Button text="Register" onClick={handleRegister} />
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
