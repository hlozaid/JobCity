
import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("Saved user parsing error:", error);
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  const saveAuthData = (responseData) => {
    const token =
      responseData.token || responseData.data?.token;

    const userData =
      responseData.user || responseData.data?.user;

    if (!token) {
      throw new Error("Token was not received from server.");
    }

    localStorage.setItem("token", token);

    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
    }

    return userData;
  };

  const updateUser = (updatedData) => {
    setUser((currentUser) => {
      if (!currentUser) {
        console.error("AuthContext: Current user is missing.");
        return currentUser;
      }

      const userData = updatedData.user || updatedData;

      const updatedUser = {
        ...currentUser,
        ...userData,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      console.log("AUTH CONTEXT USER UPDATED:", updatedUser);

      return updatedUser;
    });
  };

  const register = async (formData) => {
    try {
      setLoading(true);
      const response = await api.post("/auth/register", formData);
      saveAuthData(response.data);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const login = async (formData) => {
    try {
      setLoading(true);
      const response = await api.post("/auth/login", formData);
      saveAuthData(response.data);
      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        updateUser,
        isAuthenticated: Boolean(localStorage.getItem("token")),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
