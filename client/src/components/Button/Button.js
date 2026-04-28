import React from "react";
import "./style.css";

const Button = ({
  text,
  onClick,
  backgroundColor,
  textColor = "white",
  type = "submit",
  disabled = false,
}) => {
  const buttonStyle = {
    ...(backgroundColor ? { backgroundColor } : {}),
    ...(textColor ? { color: textColor } : {}),
  };

  return (
    <button
      className="custom-button"
      style={buttonStyle}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;
