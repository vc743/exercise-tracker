import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../lib/apiClient";
import { useAuthContext } from "./useAuthContext";
import { workoutKeys } from "./workoutKeys";
import type { Workout } from "../types/workout";

export const useWorkouts = () => {
  const { user } = useAuthContext();

  return useQuery({
    queryKey: workoutKeys.lists(),
    queryFn: async () => (await apiClient.get<Workout[]>("/api/workouts")).data,
    enabled: !!user,
  });
};
