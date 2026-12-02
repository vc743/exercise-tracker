import { useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "./useAuthContext";

export const useLogout = () => {
  const { dispatch } = useAuthContext();
  const queryClient = useQueryClient();

  const logout = () => {
    //remove user from LocalStorage
    localStorage.removeItem("user");

    //dispatch logout action(update the global state)
    dispatch({ type: "LOGOUT" });

    //clear cached server state (workouts, etc.)
    queryClient.clear();
  };

  return { logout };
};
