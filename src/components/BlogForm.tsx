import { useActionState, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router";
import type { Blog } from "../../types";
import { BlogAPI } from "../api";
import type { RootState } from "../redux/store";

function BlogForm() {
  const [searchParams, _setSearchParams] = useSearchParams();
  const blogId = searchParams.get("blogId");
  const page = searchParams.get("page");

  const { currentUser } = useSelector((state: RootState) => state.userReducer);
  const navigate = useNavigate();

  const [blog, setBlog] = useState<Blog>();
  useEffect(() => {
    if (!blogId) return;
    // get blog by id

    BlogAPI.findById(blogId).then((b) => {
      if (b) {
        setBlog(b);
      }
    });
  }, [blogId]);

  const handleBlogForm = async (_state: any, formData: FormData) => {
    try {
      const title = formData.get("title") as string;
      const content = formData.get("content") as string;
      if (blogId) {
        await BlogAPI.update(blogId, { title, content });
        if (page == "myBlogs") {
          navigate("/blogs_layout");
        } else if (page == "admin") {
          navigate("/admin");
        }
        return;
      }

      if (!currentUser?.id) {
        alert("You should login");
        return;
      }

      // api call => add new blog

      const blog = await BlogAPI.create(currentUser?.id, title, content);
      console.log({ blog });

      navigate("/blogs_layout");
    } catch (error: any) {
      return { error: error?.message ?? "somthing went wrong" };
    }
  };
  const [state, formAction, isPending] = useActionState(
    handleBlogForm,
    undefined
  );

  return (
    <div>
      <form
        action={formAction}
        className="max-w-2xl mx-auto p-6 bg-white rounded shadow"
      >
        {state?.error && (
          <p className="text-red-600 text-sm text-center">{state.error}</p>
        )}
        <div className="mb-2">
          <label className="block text-sm">Title</label>
          <input
            defaultValue={blog?.title}
            required
            className="w-full border p-2 rounded"
            name="title"
          />
        </div>

        <div className="mb-2">
          <label className="block text-sm">Content</label>
          <textarea
            defaultValue={blog?.content}
            required
            className="w-full border p-2 rounded h-40"
            name="content"
          />
        </div>

        <div className="flex gap-2">
          <button
            className="bg-blue-600 text-white px-3 py-2 rounded"
            disabled={isPending}
            type="submit"
          >
            {isPending ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            className="px-3 py-2 border rounded"
            onClick={() => navigate("/blogs_layout")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BlogForm;
