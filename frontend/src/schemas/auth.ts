import { z } from "zod";

export const authSchema = z.object({
  email: z.string().trim().email("Email inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export type AuthFormValues = z.infer<typeof authSchema>;
