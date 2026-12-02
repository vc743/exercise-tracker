import { useDeleteWorkout } from "../hooks/useWorkoutMutations";
import type { Workout } from "../types/workout";

import { formatDistanceToNow } from "date-fns";

interface WorkoutDetailsProps {
  workout: Workout;
  onEdit?: (workout: Workout) => void;
}

const WorkoutDetails = ({ workout, onEdit }: WorkoutDetailsProps) => {
  const deleteWorkout = useDeleteWorkout();

  const handleDelete = () => {
    deleteWorkout.mutate(workout._id);
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(workout);
    }
  };

  return (
    <div className="workout-details">
      <div>
        <h4>{workout.title}</h4>
        <div>
          <span className="material-symbols-outlined" onClick={handleEdit}>
            edit
          </span>
          <span className="material-symbols-outlined" onClick={handleDelete}>
            delete
          </span>
        </div>
      </div>
      <p>
        <strong>Load (kg): </strong>
        {workout.load}
      </p>
      <p>
        <strong>Reps: </strong>
        {workout.reps}
      </p>
      <p>{formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}</p>
    </div>
  );
};

export default WorkoutDetails;
