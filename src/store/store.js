import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../authSlice";
import reminderReducer from "../reminderSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    reminder: reminderReducer,
  },
});
