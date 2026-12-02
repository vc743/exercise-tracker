import { useState } from "react";
import { useWorkouts } from "../hooks/useWorkouts";
import type { Workout } from "../types/workout";

import WorkoutDetails from "../components/WorkoutDetails";
import WorkoutForm from "../components/WorkoutForm";

const Home = () => {
  const { data: workouts, isLoading, error } = useWorkouts();
  const [workoutToEdit, setWorkoutToEdit] = useState<Workout | null>(null);

  const handleEdit = (workout: Workout) => {
    setWorkoutToEdit(workout);
  };

  const handleEditComplete = () => {
    setWorkoutToEdit(null);
  };

  return (
    <div className="home">
      <div className="workouts">
        {isLoading && <p>Loading workouts...</p>}
        {error && <p className="error">Failed to load workouts</p>}
        {workouts &&
          workouts.map((workout) => (
            <WorkoutDetails key={workout._id} workout={workout} onEdit={handleEdit} />
          ))}
      </div>
      <div className="workout-form">
        <WorkoutForm workoutToEdit={workoutToEdit} onEditComplete={handleEditComplete} />
      </div>
    </div>
  );
};

export default Home;
