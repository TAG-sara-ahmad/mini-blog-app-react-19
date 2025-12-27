import { Outlet, useNavigate } from "react-router";

function Auth() {
  const navigate = useNavigate();

  return (
    <div>
      <nav className="w-full h-[80px] border-b-2 border-blue-500 mb-20 flex justify-between items-center px-5 text-lg">
        <span>Mini Blog App 🏠</span>
        <div className="flex justify-start gap-3 items-center w-[200px] font-medium">
          <button
            onClick={() => navigate("/auth_layout")}
            className="cursor-pointer rounded-md bg-blue-400 text-white hover:text-blue-400 hover:bg-white p-3 transition duration-100"
          >
            login
          </button>
          <button
            className="cursor-pointer rounded-md bg-blue-400 text-white hover:text-blue-400 hover:bg-white p-3 transition duration-100"
            onClick={() => navigate("/auth_layout/signup")}
          >
            signup
          </button>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}

export default Auth;
