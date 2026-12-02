export interface Workout {
  _id: string;
  title: string;
  reps: number;
  load: number;
  user_id: string;
  createdAt: string;
  updatedAt: string;
}

export type WorkoutInput = Pick<Workout, "title" | "reps" | "load">;
