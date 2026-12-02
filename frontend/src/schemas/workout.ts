import { z } from "zod";

// Fields stay as strings (matching the <input> values) so react-hook-form's
// defaultValues/register stay simply typed; numeric conversion happens on submit.
export const workoutSchema = z.object({
  title: z.string().trim().min(1, "El título es obligatorio"),
  load: z
    .string()
    .refine((v) => v.trim() !== "" && !Number.isNaN(Number(v)), "El peso debe ser un número")
    .refine((v) => Number(v) > 0, "El peso debe ser mayor a 0"),
  reps: z
    .string()
    .refine(
      (v) => v.trim() !== "" && Number.isInteger(Number(v)),
      "Las repeticiones deben ser un número entero"
    )
    .refine((v) => Number(v) > 0, "Las repeticiones deben ser mayor a 0"),
});

export type WorkoutFormValues = z.infer<typeof workoutSchema>;
