import Button from "@mui/material/Button";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import type { Blog } from "../../types";
import type { AppDispatch, RootState } from "../redux/store";
import BlogDetails from "./BlogDetails";
import Swal from "sweetalert2";
import { BlogAPI } from "../api";
import { getAllBlogs, getMyBlogs } from "../redux/slices/blogSlice";

function BlogCard({ blog, target }: { blog: Blog; target: string }) {
  const { currentUser } = useSelector((state: RootState) => state.userReducer);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [open, setOpen] = React.useState<boolean>(false);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleDelete = async () => {
    await Swal.fire({
      title: "Delete blog",
      text: "Are you sure you want to delete the blog?",
      icon: "question",
      showCancelButton: true,
    }).then(async ({ isConfirmed }) => {
      if (isConfirmed) {
        await BlogAPI.delete(blog.id);
        if (currentUser?.id) {
          await dispatch(getMyBlogs({ userId: currentUser?.id }));
          dispatch(getAllBlogs()).unwrap();
        }
      }
    });
  };
  return (
    <div key={blog.id} className="p-4 border rounded bg-white shadow-sm">
      <BlogDetails blog={blog} open={open} setOpen={setOpen} />
      <h3 className="text-lg font-semibold">{blog.title}</h3>
      <div className="text-xs text-gray-600">
        By {currentUser?.name} • {new Date(blog.createdAt).toLocaleString()}
      </div>
      <p className="mt-2 text-sm line-clamp-3">{blog.content}</p>
      <div className="mt-3 flex gap-2">
        <Button
          className="px-2! py-1! border! rounded! capitalize!"
          onClick={handleOpen}
        >
          View
        </Button>
        <button
          onClick={() => navigate(`/newBlog?blogId=${blog.id}&page=${target}`)}
          className="px-2 py-1 border rounded bg-yellow-400 text-white"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="px-2 py-1 border rounded bg-red-500 text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default BlogCard;
