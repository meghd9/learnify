export const getAuthToken = () => localStorage.getItem("token");

export const getAuthPayload = () => {
  const token = getAuthToken();

  if (!token) {
    return null;
  }

  try {
    const [, payload] = token.split(".");
    return payload ? JSON.parse(atob(payload)) : null;
  } catch {
    localStorage.removeItem("token");
    return null;
  }
};

export const isAuthenticated = () => Boolean(getAuthPayload());
