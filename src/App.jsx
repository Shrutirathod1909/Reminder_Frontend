import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Register from "./pages/Register";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ReminderForm from "./pages/Reminder";
import CategoryReminders from "./pages/CategoryReminders";

import { checkAuth } from "./authSlice";

// Toast notifications
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ---------------- Notification Utilities ----------------
const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    alert("This browser does not support notifications.");
    return false;
  } else if (Notification.permission === "granted") {
    return true;
  } else if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }
  return false;
};

const showNotification = (title, body) => {
  if (Notification.permission === "granted") {
    // Browser notification
    new Notification(title, { body });

    // Toast notification
    toast.info(body, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });

    // Sound alert
    const audio = new Audio("/sounds/alert.mp3"); // Make sure to have this file
    audio.play();

    // Vibration for mobile
    if ("vibrate" in navigator) {
      navigator.vibrate(1000);
    }
  }
};

const scheduleReminder = (reminder) => {
  const reminderTime = new Date(reminder.date + " " + reminder.time).getTime();
  const currentTime = Date.now();
  const delay = reminderTime - currentTime;

  if (delay > 0) {
    setTimeout(() => {
      showNotification(reminder.title, `It's time for: ${reminder.title}`);
    }, delay);
  }
};

// ---------------- App Component ----------------
function App() {
  const dispatch = useDispatch();

  const { isAuthenticated, loading } = useSelector((state) => state.auth);
  const reminders = useSelector((state) => state.reminder.reminders);

  // Request notification permission on app load
  useEffect(() => {
    requestNotificationPermission();
  }, []);

  // Schedule all reminders
  useEffect(() => {
    const now = Date.now();
    reminders.forEach((reminder) => {
      const reminderTime = new Date(reminder.date + " " + reminder.time).getTime();
      if (reminderTime > now) {
        scheduleReminder(reminder);
      }
    });
  }, [reminders]);

  // Check authentication
  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <>
      {/* Toast container */}
      <ToastContainer />

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={isAuthenticated ? <Home /> : <Navigate to="/register" />}
        />
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/register"
          element={isAuthenticated ? <Navigate to="/" /> : <Register />}
        />
        <Route path="/add-reminder" element={<ReminderForm />} />
        <Route path="/category/:category" element={<CategoryReminders />} />
      </Routes>
    </>
  );
}

export default App;
