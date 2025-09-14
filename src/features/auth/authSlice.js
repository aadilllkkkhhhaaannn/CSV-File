import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "./authService";
const user = JSON.parse(localStorage.getItem("user"));

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // register
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(register.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(register.rejected, (state) => {
        state.isError = true;
      })

      // login
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.rejected, (state) => {
        state.isError = true;
      })

      // logOut
     .addCase(logOut.fulfilled, (state) => {
        state.user = null;
        state.isLoading = false;
      });
  },
});

export default authSlice.reducer;

// register
export const register = createAsyncThunk(
  "auth/register",
  async (formData, thunkAPI) => {
    try {
      return await authService.registerUser(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// login
export const login = createAsyncThunk(
  "auth/login",
  async (formData, thunkAPI) => {
    try {
      return await authService.loginUser(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// logOut
export const logOut = createAsyncThunk("/auth/logout", async () => {
  localStorage.removeItem("user");
  return null;
});
