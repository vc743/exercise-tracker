import { createContext, useReducer, useEffect, type ReactNode } from "react";
import type { AuthUser } from "../types/auth";

interface AuthState {
  user: AuthUser | null;
}

type AuthAction = { type: "LOGIN"; payload: AuthUser } | { type: "LOGOUT" };

interface AuthContextValue extends AuthState {
  dispatch: React.Dispatch<AuthAction>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN":
      return { user: action.payload };
    case "LOGOUT":
      return { user: null };
    default:
      return state;
  }
};

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
  });

  useEffect(() => {
    const stored = localStorage.getItem("user");
    const user: AuthUser | null = stored ? JSON.parse(stored) : null;

    if (user) {
      dispatch({ type: "LOGIN", payload: user });
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
