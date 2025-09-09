
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";
// import { endpoints } from "../../constraints/apiConfig";

// export const registerUser = createAsyncThunk(
//   "auth/registerUser",
//   async (formData, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(endpoints.userRegister, {
//         username: formData.username,
//         email: formData.email,
//         password: formData.password,
//         is_superuser: formData.is_superuser,
//       });
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response.data);
//     }
//   }
// );

// export const loginUser = createAsyncThunk(
//   "auth/loginUser",
//   async (formData, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(endpoints.userLogin, {
//         email: formData.email,
//         password: formData.password,
//       });
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response.data);
//     }
//   }
// );

// const initialState = {
//   user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null,
//   isAuthenticated: !!localStorage.getItem("accessToken"),
//   loading: false,
//   error: null,
//   accessToken: localStorage.getItem("accessToken") || null,
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     logout: (state) => {
//       state.user = null;
//       state.isAuthenticated = false;
//       state.accessToken = null;
//       localStorage.removeItem("accessToken");
//       localStorage.removeItem("marketPredictionData");
//       localStorage.removeItem("user");
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(registerUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.isAuthenticated = true;
//         state.user = {
//           ...action.payload,
//           is_active_subscription: action.payload.is_active_subscription || false, // Add subscription status
//         };
//         state.accessToken = action.payload.access || null;
//         if (state.accessToken) localStorage.setItem("accessToken", state.accessToken);
//         localStorage.setItem("user", JSON.stringify(state.user));
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || "Registration failed";
//       })
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.isAuthenticated = true;
//         state.user = {
//           ...action.payload,
//           is_active_subscription: action.payload.is_active_subscription || false, // Add subscription status
//         };
//         state.accessToken = action.payload.access;
//         if (state.accessToken) localStorage.setItem("accessToken", state.accessToken);
//         localStorage.setItem("user", JSON.stringify(state.user));
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || "Login failed";
//       });
//   },
// });

// export const { logout } = authSlice.actions;
// export default authSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { endpoints } from "../../constraints/apiConfig";

// ===== REGISTER USER =====
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(endpoints.userRegister, {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        is_superuser: formData.is_superuser,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Registration failed");
    }
  }
);

// ===== LOGIN USER =====
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(endpoints.userLogin, {
        email: formData.email,
        password: formData.password,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Login failed");
    }
  }
);

// ===== INITIAL STATE =====
const initialState = {
  user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null,
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null,
  accessToken: localStorage.getItem("token") || null,
};

// ===== SLICE =====
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.accessToken = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("marketPredictionData"); // agar ye relevant hai
    },
  },
  extraReducers: (builder) => {
    // ===== REGISTER =====
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = {
          ...action.payload.user, // assuming backend returns { user: {...}, token: "..." }
          is_active_subscription: action.payload.user?.is_active_subscription || false,
        };
        state.accessToken = action.payload.token || null;
        if (state.accessToken) localStorage.setItem("token", state.accessToken);
        localStorage.setItem("user", JSON.stringify(state.user));
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Registration failed";
      })

      // ===== LOGIN =====
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = {
          ...action.payload.user,
          is_active_subscription: action.payload.user?.is_active_subscription || false,
        };
        state.accessToken = action.payload.token || null;
        if (state.accessToken) localStorage.setItem("token", state.accessToken);
        localStorage.setItem("user", JSON.stringify(state.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Login failed";
      });
  },
});

// ===== EXPORTS =====
export const { logout } = authSlice.actions;
export default authSlice.reducer;
