import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import {
  deleteUserById,
  getAllUsers,
  updateUserRoleById,
} from "../redux/slices/userSlice";
import type { AppDispatch, RootState } from "../redux/store";
import Analytics from "./Analytics";
import Swal from "sweetalert2";
import type { Blog, Role } from "../../types";
import BlogCard from "./BlogCard";
import { getAllBlogs } from "../redux/slices/blogSlice";

function AdminPanel() {
  const { currentUser, allUsers } = useSelector(
    (state: RootState) => state.userReducer
  );
  const { blogs } = useSelector((state: RootState) => state.blogReducer);

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getAllBlogs()).unwrap();
    dispatch(getAllUsers()).unwrap();
    if (currentUser) {
      if (currentUser?.role !== "admin") {
        navigate("/");
      }
    }
  }, [currentUser?.role]);

  const changeRole = (userId: string, newRole: Role) => {
    if (userId === currentUser?.id) {
      Swal.fire({
        title: "Warning!",
        icon: "warning",
        text: "You cannot update your role",
      });
      return;
    }

    dispatch(updateUserRoleById({ userId, newRole }))
      .unwrap()
      .then((res) => {
        dispatch(getAllUsers()).unwrap();
        console.log({ res });
      });
  };

  const hendleDeleteUser = (userId: string) => {
    if (userId === currentUser?.id) {
      Swal.fire({
        title: "Warning!",
        icon: "warning",
        text: "You cannot delete your account",
      });
      return;
    }
    Swal.fire({
      title: "Warning!",
      icon: "warning",
      text: "This action will be irreversible",
      showCancelButton: true,
      cancelButtonText: "Cancel",
    }).then((res) => {
      if (res.isConfirmed) {
        dispatch(deleteUserById({ userId }))
          .unwrap()
          .then((res) => {
            dispatch(getAllUsers()).unwrap();
            console.log({ res });
          });
      }
    });
  };

  return (
    <div className="flex flex-col justify-start items-start gap-5">
      {/*current user info */}
      <div className="flex justify-between items-center w-[80%] mx-auto bg-blue-100 border border-blue-500 p-5 rounded-4xl">
        <div>
          <h1>
            <span className="font-bold">Name :</span> {currentUser?.name}
          </h1>
          <h1>
            <span className="font-bold">Email :</span> {currentUser?.email}
          </h1>
          <h1>
            <span className="font-bold">Role :</span> {currentUser?.role}
          </h1>
        </div>
        <div className="bg-green-400/25 capitalize rounded-4xl border border-green-400 px-3 text-green-800">
          {currentUser?.role} Dashboard
        </div>
      </div>
      {/* analytics : users & blogs */}
      <Analytics />
      {/* users table */}
      <div className="my-4 w-[80%] mx-auto">
        <h3>All users</h3>
        <table className="border border-blue-700 w-full h-full">
          <thead>
            <tr>
              <th className="capitalize font-semibold text-lg border border-blue-700">
                Name
              </th>
              <th className="capitalize font-semibold text-lg border border-blue-700">
                email
              </th>
              <th className="capitalize font-semibold text-lg border border-blue-700">
                role
              </th>
              <th className="capitalize font-semibold text-lg border border-blue-700">
                action
              </th>
            </tr>
          </thead>
          <tbody>
            {allUsers?.map((u) => (
              <tr>
                <td className="p-3 border  border-blue-700">{u.name}</td>
                <td className="p-3 border border-blue-700">{u.email}</td>
                <td className="p-3 border border-blue-700">{u.role}</td>
                <td className="flex p-3 border border-blue-700 justify-between items-center">
                  <button
                    className="bg-blue-200 border border-blue-500 p-2 text-blue-800 cursor-pointer"
                    onClick={() => {
                      const newRole = u.role === "admin" ? "user" : "admin";
                      changeRole(u.id, newRole);
                    }}
                  >
                    Toggle role
                  </button>
                  <button
                    onClick={() => {
                      hendleDeleteUser(u.id);
                    }}
                    className="bg-red-200 border border-red-500 p-2 text-red-700 cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* blogs */}
      <div className="p-6 grid gap-4 w-full">
        <h3>All Blogs</h3>
        {blogs?.map((b: Blog) => (
          <BlogCard key={b.id} blog={b} target="admin" />
        ))}
      </div>
    </div>
  );
}

export default AdminPanel;
