import {
  createBrowserRouter,
  Route,
  RouterProvider,
  Routes,
} from "react-router";
import Auth from "./components/Auth";
import BlogForm from "./components/BlogForm";
import BlogsLayout from "./components/BlogsLayout";
import Login from "./components/Login";
import Myblogs from "./components/Myblogs";
import Signup from "./components/Signup";
import AdminPanel from "./components/AdminPanel";

function App() {
  //routing
  const router = createBrowserRouter([
    {
      path: "/auth_layout",
      element: <Auth />,

      children: [
        {
          path: "",
          element: <Login />,
        },
        {
          path: "signup",
          element: <Signup />,
        },
      ],
    },
    {
      path: "/",
      element: <BlogsLayout />,
      children: [
        {
          path: "blogs_layout",
          element: <Myblogs />,
        },
        { path: "newBlog", element: <BlogForm /> },
        { path: "admin", element: <AdminPanel /> },
      ],
    },
  ]);
  return (
    <div>
      {/* Routing */}
      <RouterProvider router={router} />
      {/* <Routes>
        <Route path="/auth_layout" element={<Auth />}>
          <Route index element={<Login />} />
          <Route path="signup" element={<Signup />} />
        </Route>

        <Route path="/" element={<BlogsLayout />}>
          <Route index path="blogs_layout" element={<Myblogs />} />
          <Route path="/blogs_layout/newBlog" element={<BlogForm />} />
          <Route path="/blogs_layout/admin" element={<AdminPanel />} />
        </Route>
      </Routes> */}
      {/* footer */}
    </div>
  );
}

export default App;
