import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useAuthContext } from "../hooks/useAuthContext";
import { useCreateWorkout, useUpdateWorkout } from "../hooks/useWorkoutMutations";
import { workoutSchema, type WorkoutFormValues } from "../schemas/workout";
import type { Workout } from "../types/workout";
import type { ApiErrorShape } from "../types/api";

interface WorkoutFormProps {
  workoutToEdit?: Workout | null;
  onEditComplete?: (() => void) | null;
}

const emptyValues: WorkoutFormValues = { title: "", load: "", reps: "" };

const WorkoutForm = ({ workoutToEdit = null, onEditComplete = null }: WorkoutFormProps) => {
  const { user } = useAuthContext();
  const createWorkout = useCreateWorkout();
  const updateWorkout = useUpdateWorkout();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<WorkoutFormValues>({
    resolver: zodResolver(workoutSchema),
    defaultValues: emptyValues,
  });

  // Load workout data if in edit mode
  useEffect(() => {
    reset(
      workoutToEdit
        ? {
            title: workoutToEdit.title,
            load: String(workoutToEdit.load),
            reps: String(workoutToEdit.reps),
          }
        : emptyValues
    );
  }, [workoutToEdit, reset]);

  const onSubmit = handleSubmit(async (values) => {
    if (!user) {
      setError("root", { message: "You must be logged in" });
      return;
    }

    const payload = {
      title: values.title,
      load: Number(values.load),
      reps: Number(values.reps),
    };

    try {
      if (workoutToEdit) {
        await updateWorkout.mutateAsync({ id: workoutToEdit._id, data: payload });
        onEditComplete?.();
      } else {
        await createWorkout.mutateAsync(payload);
      }
      reset(emptyValues);
    } catch (err) {
      if (isAxiosError<ApiErrorShape>(err) && err.response?.data) {
        const { error, emptyFields } = err.response.data;
        if (emptyFields?.length) {
          emptyFields.forEach((field) =>
            setError(field as keyof WorkoutFormValues, { type: "server", message: error })
          );
        } else {
          setError("root", { type: "server", message: error });
        }
      }
    }
  });

  return (
    <form className="create" onSubmit={onSubmit}>
      <h3>{workoutToEdit ? "Edit Workout" : "Add a New Workout"}</h3>

      <label>Exercise Title:</label>
      <input
        type="text"
        {...register("title")}
        className={errors.title ? "error" : ""}
      />
      <label>Load (in Kg):</label>
      <input
        type="number"
        {...register("load")}
        className={errors.load ? "error" : ""}
      />
      <label>Reps:</label>
      <input
        type="number"
        {...register("reps")}
        className={errors.reps ? "error" : ""}
      />
      <button>{workoutToEdit ? "Update Workout" : "Add Workout"}</button>
      {(errors.title || errors.load || errors.reps || errors.root) && (
        <div className="error">
          {errors.title?.message || errors.load?.message || errors.reps?.message || errors.root?.message}
        </div>
      )}
    </form>
  );
};

export default WorkoutForm;
