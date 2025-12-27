import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Role, User } from "../../../types";
import {
  asyncDeleteUserById,
  asyncUpdateUserRoleById,
  AuthAPI,
} from "../../api";

const initialState: {
  currentUser: User | null;
  allUsers: User[];
  authenticated: boolean;
  loading: boolean;
  error: string;
} = {
  currentUser: null,
  allUsers: [],
  authenticated: false,
  loading: false,
  error: "",
};

export const login = createAsyncThunk(
  "user/login",
  async (payload: { email: string; password: string }, thunkApi) => {
    try {
      //api call
      const data = await AuthAPI.login(payload.email, payload.password);

      return data; // {user}
    } catch (error) {
      return thunkApi.rejectWithValue("login failed");
    }
  }
);
export const signup = createAsyncThunk(
  "user/signup",
  async (
    payload: { email: string; password: string; name: string },
    thunkApi
  ) => {
    try {
      //api call
      const data = await AuthAPI.signup(
        payload.name,
        payload.email,
        payload.password
      );
      return data; // {user}
    } catch (error) {
      return thunkApi.rejectWithValue("signup failed");
    }
  }
);
export const updateUserRoleById = createAsyncThunk(
  "user/updateUserRoleById",
  async (payload: { userId: string; newRole: Role }, thunkApi) => {
    try {
      //api call
      const data = await asyncUpdateUserRoleById(
        payload.userId,
        payload.newRole
      );
      return data; // {users}
    } catch (error) {
      return thunkApi.rejectWithValue("user role updated failed");
    }
  }
);
export const deleteUserById = createAsyncThunk(
  "user/deleteUserById",
  async (payload: { userId: string }, thunkApi) => {
    try {
      //api call
      const data = await asyncDeleteUserById(payload.userId);
      return data; // {users}
    } catch (error) {
      return thunkApi.rejectWithValue("user role updated failed");
    }
  }
);
export const getAllUsers = createAsyncThunk(
  "user/getAllUsers",
  async (_, thunkApi) => {
    try {
      //api call
      const users = await AuthAPI.getAllUsers();
      return users; // {users }
    } catch (error) {
      return thunkApi.rejectWithValue("cant get all users");
    }
  }
);

const userSlice = createSlice({
  name: "userSlice",
  initialState: initialState,
  reducers: {
    setCurrentUserAccount: (state, action) => {
      state.currentUser = action.payload;
    },
  },
  extraReducers: (builder) => {
    //login
    builder.addCase(login.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.currentUser = action.payload?.user as User;
      state.loading = false;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Somthing went wrong";
    });

    //signup
    builder.addCase(signup.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(signup.fulfilled, (state, action) => {
      state.currentUser = action.payload.user as User;
      state.loading = false;
    });
    builder.addCase(signup.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Somthing went wrong";
    });

    //get all users
    builder.addCase(getAllUsers.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getAllUsers.fulfilled, (state, action) => {
      state.allUsers = action.payload.users as User[];
      state.loading = false;
    });
    builder.addCase(getAllUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Somthing went wrong";
    });
  },
});
export const { setCurrentUserAccount } = userSlice.actions;
export default userSlice.reducer;
