import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../authSlice";
import { useEffect, useState } from "react";
import form from "../assets/form.jpg";

/* ---------------- Schema ---------------- */
const loginSchema = z.object({
  email: z.string().email("Invalid Email"), // ✅ must match backend
  password: z.string().min(8, "Password is too weak"),
});

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(
      loginUser({
        email: data.email, // ✅ match backend
        password: data.password,
      })
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ backgroundImage: `url(${form})` }}
        className="relative w-full max-w-md rounded-3xl shadow-2xl overflow-hidden bg-cover bg-center"
      >
        {/* Glass overlay */}
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>

        <div className="relative z-10 p-8">
          <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
            Welcome Back
          </h2>

          {/* Backend Error */}
          {error && (
            <p className="text-red-600 text-center mb-4 text-sm font-medium">
              {error}
            </p>
          )}

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            {...register("email")} // ✅ fixed
            className="w-full mb-1 rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <p className="text-xs text-red-500 mb-3">{errors.email?.message}</p>

          {/* Password */}
          <div className="relative mb-1">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              {...register("password")}
              className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 pr-14 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-purple-600 hover:text-purple-800"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <p className="text-xs text-red-500 mb-4">{errors.password?.message}</p>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-3 text-white font-semibold tracking-wide transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Register Link */}
          <p className="mt-5 text-center text-sm text-gray-700">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-purple-600 hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
