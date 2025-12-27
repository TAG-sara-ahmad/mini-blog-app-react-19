import React, { useActionState, useState } from "react";
import { useDispatch } from "react-redux";
import { signup } from "../redux/slices/userSlice";
import type { AppDispatch } from "../redux/store";
import { useNavigate } from "react-router";

function Signup() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = async (_state: any, formData: FormData) => {
    try {
      const name = formData.get("name") as string;
      const email = formData.get("email") as string;
      const password = formData.get("password") as string;

      const res = await dispatch(signup({ email, name, password })).unwrap();
      console.log({ res }); //{user}
      navigate("/auth_layout");
      return;
    } catch (err: any) {
      console.log({ err });
      return { err: err?.message || "invalid data" };
    }
  };

  const [state, formAction, isPending] = useActionState(
    handleSignUp,
    undefined
  );
  return (
    <form
      action={formAction}
      className="max-w-md mx-auto mt-10 p-8 bg-white rounded-2xl shadow-lg border space-y-5"
    >
      <h2 className="text-2xl font-bold text-gray-800 text-center">Sign Up</h2>
      {state?.err && (
        <p className="text-red-600 text-sm text-center">{state.err}</p>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          type="text"
          name="name"
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button type="button" onClick={() => setShowPassword(!showPassword)}>
          Show Password
        </button>
      </div>

      <button
        className="w-full bg-blue-500 hover:bg-blue-500 text-white py-2.5 rounded-lg shadow transition font-medium"
        disabled={isPending}
        type="submit"
      >
        {isPending ? "Signing up..." : "Sign Up"}
      </button>
    </form>
  );
}

export default Signup;
