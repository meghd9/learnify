import React from "react";
import "./style.css";

const Button = ({
  text,
  onClick,
  backgroundColor,
  textColor,
  type = "submit",
  disabled = false,
  variant = "primary",
  icon: Icon,
  iconPosition = "left",
  className = "",
}) => {
  const buttonStyle = {
    ...(backgroundColor ? { backgroundColor } : {}),
    ...(textColor ? { color: textColor } : {}),
  };

  const classes = ["custom-button", `custom-button-${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classes}
      style={buttonStyle}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {Icon && iconPosition === "left" && <Icon className="button-icon" />}
      {text}
      {Icon && iconPosition === "right" && <Icon className="button-icon" />}
    </button>
  );
};

export default Button;
