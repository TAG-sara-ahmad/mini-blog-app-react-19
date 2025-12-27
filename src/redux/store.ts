import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "./slices/blogSlice";
import userReducer from "./slices/userSlice";

export const store = configureStore({
  reducer: { userReducer, blogReducer },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

// alt + shift + o => delete unused imports
