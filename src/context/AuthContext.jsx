import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [userID, setuserID] = useState(null);

  const saveUser = (userToken) => {
    localStorage.setItem("token", userToken);
    setToken(userToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("UserName");
    setToken(null);
  };

  function decodeUserToken() {
    const decodedToken = jwtDecode(token);
    setuserID(decodedToken.user);
  }

  useEffect(() => {
    if (token) {
      decodeUserToken();
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, saveUser, logout, userID }}>
      {children}
    </AuthContext.Provider>
  );
}
