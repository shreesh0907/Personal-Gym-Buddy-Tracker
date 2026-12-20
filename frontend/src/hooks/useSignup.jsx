import { useState } from "react";
import { useAuthContext } from "./useAuthContext";
import { apiUrl } from "../utils/api";

export const useSignup = () => {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { dispatch } = useAuthContext();

  const signup = async (email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(apiUrl("/api/user/signup"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const json = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(json.error || json.message || "Signup failed");
      }

      localStorage.setItem("user", JSON.stringify(json));
      dispatch({ type: "LOGIN", payload: json });
      return json;
    } catch (requestError) {
      setError(requestError.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { signup, isLoading, error };
};
