/* eslint-disable react-refresh/only-export-components */
import { createContext, useReducer } from "react";

export const AuthContext = createContext(null);

export const AuthReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return { user: action.payload };
    case "LOGOUT":
      return { user: null };
    default:
      return state;
  }
};

const getInitialAuthState = () => {
  try {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return { user: null };

    const user = JSON.parse(storedUser);
    if (user && typeof user.token === "string" && user.token) {
      return { user };
    }

    localStorage.removeItem("user");
  } catch {
    localStorage.removeItem("user");
  }
  return { user: null };
};

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AuthReducer, undefined, getInitialAuthState);

  return (
    <AuthContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
