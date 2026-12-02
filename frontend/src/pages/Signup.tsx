import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignup } from "../hooks/useSignup";
import { authSchema, type AuthFormValues } from "../schemas/auth";

const Signup = () => {
  const { signup, isLoading, error } = useSignup();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (error) {
      setError("root", { type: "server", message: error });
    }
  }, [error, setError]);

  const onSubmit = handleSubmit(async (values) => {
    await signup(values.email, values.password);
  });

  return (
    <form className="signup" onSubmit={onSubmit}>
      <h3>Sign up:</h3>

      <label>Email:</label>
      <input type="email" {...register("email")} className={errors.email ? "error" : ""} />
      <label>Password:</label>
      <input
        type="password"
        {...register("password")}
        className={errors.password ? "error" : ""}
      />

      <button disabled={isLoading}>Sign up</button>
      {(errors.email || errors.password || errors.root) && (
        <div className="error">
          {errors.email?.message || errors.password?.message || errors.root?.message}
        </div>
      )}
    </form>
  );
};

export default Signup;
