import { useState } from "react";
import { isAxiosError } from "axios";
import { apiClient } from "../lib/apiClient";
import { useAuthContext } from "./useAuthContext";
import type { AuthUser } from "../types/auth";
import type { ApiErrorShape } from "../types/api";

export const useSignup = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { dispatch } = useAuthContext();

  const signup = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data: user } = await apiClient.post<AuthUser>("/api/user/signup", {
        email,
        password,
      });

      //save user to the local storage
      localStorage.setItem("user", JSON.stringify(user));

      //update the auth context
      dispatch({ type: "LOGIN", payload: user });
    } catch (err) {
      if (isAxiosError<ApiErrorShape>(err) && err.response?.data) {
        setError(err.response.data.error);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { signup, isLoading, error };
};
