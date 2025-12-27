import { Outlet, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { AUTH_KEY } from "../api";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

function BlogsLayout() {
  const navigate = useNavigate();
  const { currentUser } = useSelector((state: RootState) => state.userReducer);
  useAuth();
  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    window.location.reload();
  };
  return (
    <div>
      <nav className="w-full h-[80px] border-b-2 border-blue-500 mb-20 flex justify-between items-center px-5 text-lg">
        <span>Mini Blog App 🏠</span>
        <div className="flex justify-start gap-3 items-center w-[400px] font-medium">
          <button
            onClick={() => navigate("/")}
            className="cursor-pointer rounded-md bg-blue-400 text-white hover:text-blue-400 hover:bg-white p-3 transition duration-100"
          >
            Home
          </button>
          {currentUser?.role === "admin" && (
            <button
              onClick={() => navigate("/admin")}
              className="cursor-pointer rounded-md bg-blue-400 text-white hover:text-blue-400 hover:bg-white p-3 transition duration-100"
            >
              Admin
            </button>
          )}
          <button
            onClick={() => navigate("/blogs_layout")}
            className="cursor-pointer rounded-md bg-blue-400 text-white hover:text-blue-400 hover:bg-white p-3 transition duration-100"
          >
            My Blogs
          </button>
          <button
            onClick={handleLogout}
            className="cursor-pointer rounded-md bg-blue-400 text-white hover:text-blue-400 hover:bg-white p-3 transition duration-100"
          >
            Logout
          </button>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}

export default BlogsLayout;
