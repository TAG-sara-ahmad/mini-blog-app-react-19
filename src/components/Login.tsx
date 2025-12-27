import React, { useActionState, useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import { login } from "../redux/slices/userSlice";
import { useNavigate } from "react-router";

function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleLogin = async (_state: any, formData: FormData) => {
    try {
      const email = formData.get("email") as string;
      const password = formData.get("password") as string;

      const res = await dispatch(login({ email, password })).unwrap();
      console.log({ res });
      navigate("/blogs_layout");
      return;
    } catch (error) {
      return { error: "Login failed" };
    }
  };

  const [state, formAction, isPending] = useActionState(handleLogin, undefined);
  return (
    <form
      action={formAction}
      className="max-w-md mx-auto  bg-white rounded-2xl shadow-lg border p-5 flex flex-col justify-center items-start gap-4 "
    >
      <h2 className="text-2xl font-bold text-gray-800 text-center">Login</h2>
      {state?.error && (
        <p className="text-red-600 text-sm text-center">{state.error}</p>
      )}

      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          type="email"
          name="email"
        />
      </div>
      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type={showPassword ? "text" : "password"}
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          name="password"
        />
        <button type="button" onClick={() => setShowPassword(!showPassword)}>
          Show Password
        </button>
      </div>

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg shadow transition font-medium"
        disabled={isPending}
      >
        {isPending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}

export default Login;
