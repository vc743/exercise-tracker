import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/useLogin";
import { authSchema, type AuthFormValues } from "../schemas/auth";

const Login = () => {
  const { login, error, isLoading } = useLogin();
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
    await login(values.email, values.password);
  });

  return (
    <form className="login" onSubmit={onSubmit}>
      <h3>Log in:</h3>

      <label>Email:</label>
      <input type="email" {...register("email")} className={errors.email ? "error" : ""} />
      <label>Password:</label>
      <input
        type="password"
        {...register("password")}
        className={errors.password ? "error" : ""}
      />

      <button disabled={isLoading}>Log in</button>
      {(errors.email || errors.password || errors.root) && (
        <div className="error">
          {errors.email?.message || errors.password?.message || errors.root?.message}
        </div>
      )}
    </form>
  );
};

export default Login;
