import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosClient from "./utils/axiosClient";

/* ---------- CREATE REMINDER ---------- */
export const addReminder = createAsyncThunk(
  "reminder/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post(
        "/api/reminder/add",
        data,
        { withCredentials: true }
      );
      return res.data; // backend sends reminder directly
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Server Error"
      );
    }
  }
);

/* ---------- GET ALL REMINDERS ---------- */
export const getReminders = createAsyncThunk(
  "reminder/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get("/api/reminder");
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Fetch reminders failed"
      );
    }
  }
);

/* ---------- UPDATE REMINDER ---------- */
export const updateReminder = createAsyncThunk(
  "reminder/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await axiosClient.put(
        `/api/reminder/${id}`,
        data
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Update reminder failed"
      );
    }
  }
);

/* ---------- DELETE REMINDER ---------- */
export const deleteReminder = createAsyncThunk(
  "reminder/delete",
  async (id, { rejectWithValue }) => {
    try {
      await axiosClient.delete(`/api/reminder/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Delete reminder failed"
      );
    }
  }
);

/* ---------- SLICE ---------- */
const reminderSlice = createSlice({
  name: "reminder",
  initialState: {
    reminders: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      /* CREATE */
      .addCase(addReminder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addReminder.fulfilled, (state, action) => {
        state.loading = false;
        state.reminders.unshift(action.payload);
      })
      .addCase(addReminder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* GET */
      .addCase(getReminders.pending, (state) => {
        state.loading = true;
      })
      .addCase(getReminders.fulfilled, (state, action) => {
        state.loading = false;
        state.reminders = action.payload;
      })
      .addCase(getReminders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* UPDATE */
      .addCase(updateReminder.fulfilled, (state, action) => {
        const index = state.reminders.findIndex(
          (r) => r._id === action.payload._id
        );
        if (index !== -1) {
          state.reminders[index] = action.payload;
        }
      })

      /* DELETE */
      .addCase(deleteReminder.fulfilled, (state, action) => {
        state.reminders = state.reminders.filter(
          (r) => r._id !== action.payload
        );
      });
  },
});

export default reminderSlice.reducer;
