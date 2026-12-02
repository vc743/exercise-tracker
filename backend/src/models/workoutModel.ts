import mongoose, { Schema } from "mongoose";

export interface IWorkout {
  title: string;
  reps: number;
  load: number;
  user_id: string;
  createdAt: Date;
  updatedAt: Date;
}

const workoutSchema = new Schema<IWorkout>(
  {
    title: {
      type: String,
      required: true,
    },
    reps: {
      type: Number,
      required: true,
    },
    load: {
      type: Number,
      required: true,
    },
    user_id: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IWorkout>("Workout", workoutSchema);
