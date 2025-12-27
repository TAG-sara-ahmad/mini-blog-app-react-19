import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import type { Blog } from "../../types";
import { getMyBlogs } from "../redux/slices/blogSlice";
import type { AppDispatch, RootState } from "../redux/store";
import BlogCard from "./BlogCard";

function Myblogs() {
  const { currentUser } = useSelector((state: RootState) => state.userReducer);
  const { authorBlogs } = useSelector((state: RootState) => state.blogReducer);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // api => get blogs
    if (!currentUser?.id) return;
    dispatch(getMyBlogs({ userId: currentUser?.id }));
  }, [currentUser?.id]);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6 px-5">
        <h2 className="text-3xl font-bold text-gray-800">My Blogs</h2>
        <button
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition text-white font-medium rounded-lg shadow"
          onClick={() => navigate("/newBlog")}
        >
          +Add new blog
        </button>
      </div>
      <div className="p-6 grid gap-4 w-full">
        {authorBlogs?.map((b: Blog) => (
          <BlogCard key={b.id} blog={b} target="myBlogs" />
        ))}
      </div>
    </div>
  );
}

export default Myblogs;
