// store/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { endpoints } from "../../constraints/apiConfig";

export const fetchUserProfile = createAsyncThunk(
  "user/fetchUserProfile",
  async (token, { rejectWithValue }) => {
    try {
      const response = await fetch(endpoints.getUserProfile, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const data = await response.json();
      return {
        profileImage: data.profile_image_url || null,
        id: data.id || "",
        fullName: data.full_name || "",
        username: data.username || "",
        email: data.email || "",
        dob: data.dob || "",
        gender: data.gender || "",
        bio: data.bio || "",
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const editUserProfile = createAsyncThunk(
  "user/editUserProfile",
  async ({ formData, token }, { rejectWithValue }) => {
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("user_id", formData.id);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("full_name", formData.fullName);
      formDataToSend.append("username", formData.username);
      formDataToSend.append("dob", formData.dob);
      formDataToSend.append("gender", formData.gender);
      formDataToSend.append("bio", formData.bio);
      if (formData.profileImage instanceof File) {
        formDataToSend.append("profile_image", formData.profileImage);
      }

      const response = await fetch(endpoints.editUserProfile, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update profile");
      }

      // Return updated data to be saved in state
      return {
        ...formData,
        profileImage:
          formData.profileImage instanceof File
            ? URL.createObjectURL(formData.profileImage)
            : formData.profileImage,
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);


const userSlice = createSlice({
  name: "user",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    updateUserData(state, action) {
      state.data = { ...state.data, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(editUserProfile.fulfilled, (state, action) => {
        state.data = { ...state.data, ...action.payload };
      });
      
  },
});

export const { updateUserData } = userSlice.actions;
export default userSlice.reducer;
