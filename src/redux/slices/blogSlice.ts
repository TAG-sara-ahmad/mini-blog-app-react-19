import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BlogAPI } from "../../api";
import type { Blog } from "../../../types";

export const getAllBlogs = createAsyncThunk(
  "blogs/getAllBlogs",
  async (_payload, thunkApi) => {
    try {
      const blogs = await BlogAPI.findAll();
      return { blogs };
    } catch (error) {
      return thunkApi.rejectWithValue("Cannot get all blogs");
    }
  }
);

export const getMyBlogs = createAsyncThunk(
  "blogs/getMyBlogs",
  async ({ userId }: { userId: string }, thunkApi) => {
    try {
      const blogs = BlogAPI.findByAuthor(userId);
      return { blogs };
    } catch (error) {
      return thunkApi.rejectWithValue(
        `Cannot get all blogs related to this user : ${userId}`
      );
    }
  }
);

const initialState: {
  blogs: Blog[];
  authorBlogs: Blog[];
  loading: boolean;
  error: string;
} = {
  blogs: [],
  authorBlogs: [],
  loading: false,
  error: "",
};
const blogSlice = createSlice({
  name: "blogSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // getAllBlogs
    builder.addCase(getAllBlogs.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getAllBlogs.fulfilled, (state, action) => {
      state.loading = false;
      state.blogs = action.payload.blogs;
    });
    builder.addCase(getAllBlogs.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "cannot get all blogs";
    });

    // getMyBlogs
    builder.addCase(getMyBlogs.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getMyBlogs.fulfilled, (state, action) => {
      state.loading = false;
      state.authorBlogs = action.payload.blogs ?? [];
    });
    builder.addCase(getMyBlogs.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "cannot get current user's blogs";
    });
  },
});

export default blogSlice.reducer;
