import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../authSlice";
import form from "../assets/form.jpg";

const RegisterSchema = z.object({
  firstName: z.string().min(3, "Min 3 characters"),
  lastName: z.string().min(3, "Min 3 characters"),
  dob: z.string().min(1, "DOB required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Min 8 characters"),
});

function Register() {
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
    resolver: zodResolver(RegisterSchema),
  });

  useEffect(() => {
    if (isAuthenticated) navigate("/");
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
    <div className="min-h-screen flex items-center justify-center  px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ backgroundImage: `url(${form})` }}
        className="relative w-full max-w-md rounded-3xl shadow-2xl overflow-hidden bg-cover bg-center"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>

        <div className="relative z-10 p-8">
          <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
            Create Account
          </h2>

          {error && (
            <p className="text-red-600 text-center mb-4 text-sm font-medium">
              {error}
            </p>
          )}

          {/* First Name */}
          <input
            {...register("firstName")}
            placeholder="First Name"
            className="w-full mb-1 rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <p className="text-xs text-red-500 mb-3">
            {errors.firstName?.message}
          </p>

          {/* Last Name */}
          <input
            {...register("lastName")}
            placeholder="Last Name"
            className="w-full mb-1 rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <p className="text-xs text-red-500 mb-3">
            {errors.lastName?.message}
          </p>

          {/* DOB */}
          <input
            type="date"
            {...register("dob")}
            className="w-full mb-1 rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <p className="text-xs text-red-500 mb-3">
            {errors.dob?.message}
          </p>

          {/* Email */}
          <input
            {...register("email")}
            placeholder="Email"
            className="w-full mb-1 rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <p className="text-xs text-red-500 mb-3">
            {errors.email?.message}
          </p>

          {/* Password */}
          <div className="relative mb-1">
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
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
          <p className="text-xs text-red-500 mb-4">
            {errors.password?.message}
          </p>

          {/* Submit */}
          <button
            disabled={loading}
            className="w-full rounded-xl bg-blue-300 py-3 text-white font-semibold tracking-wide transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Registering..." : "Register"}
          </button>

          {/* Login Link */}
          <p className="mt-5 text-center text-sm text-gray-700">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-purple-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Register;
