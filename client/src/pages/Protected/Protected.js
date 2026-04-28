import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Main from "../Main/Main";
import Welcome from "../Welcome/Welcome";
import { isAuthenticated } from "../../utils/auth";

const Protected = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const hasValidSession = isAuthenticated();
    setAuthenticated(hasValidSession);

    if (!hasValidSession) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  return authenticated ? <Welcome /> : <Main />;
};

export default Protected;
