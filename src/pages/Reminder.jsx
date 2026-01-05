import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addReminder } from "../reminderSlice";

/* ---------------- ZOD SCHEMA ---------------- */
const reminderSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  date: z.string().nonempty("Date is required"),
  time: z.string().nonempty("Time is required"),
  category: z.string().nonempty("Category is required"),
  repeat: z.string(),
  notes: z.string().optional(),
});

const ReminderForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(reminderSchema),
    defaultValues: {
      repeat: "none",
    },
  });

const onSubmit = async (data) => {
  try {
    await dispatch(addReminder({ ...data, notification: true })).unwrap();
    alert("✅ Saved to database");
    reset();
    navigate("/");
  } catch (err) {
    alert("❌ Failed to save reminder");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center
                    bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100
                    px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white/90 backdrop-blur-xl
                   shadow-2xl rounded-3xl p-8"
      >
        <h2
          className="text-3xl font-extrabold text-center mb-6
                     bg-gradient-to-r from-orange-500 to-pink-500
                     text-transparent bg-clip-text"
        >
          📝 Add New Reminder
        </h2>

        {/* Title */}
        <input
          {...register("title")}
          placeholder="Reminder Title"
          className="w-full mb-2 px-4 py-3 border rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mb-2">
            {errors.title.message}
          </p>
        )}

        {/* Date */}
        <input
          type="date"
          {...register("date")}
          className="w-full mb-2 px-4 py-3 border rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        {errors.date && (
          <p className="text-red-500 text-sm mb-2">
            {errors.date.message}
          </p>
        )}

        {/* Time */}
        <input
          type="time"
          {...register("time")}
          className="w-full mb-2 px-4 py-3 border rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        {errors.time && (
          <p className="text-red-500 text-sm mb-2">
            {errors.time.message}
          </p>
        )}

        {/* Category */}
        <select
          {...register("category")}
          className="w-full mb-2 px-4 py-3 border rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          <option value="">Select category</option>
          {["Exercise", "Medicine", "Diet", "Work"].map(
            (c) => (
              <option key={c} value={c}>
                {c}
              </option>
            )
          )}
        </select>
        {errors.category && (
          <p className="text-red-500 text-sm mb-2">
            {errors.category.message}
          </p>
        )}

        {/* Repeat */}
        <select
          {...register("repeat")}
          className="w-full mb-2 px-4 py-3 border rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          <option value="none">Once</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="mon-fri">Mon–Fri</option>
        </select>

        {/* Notes */}
        <textarea
          {...register("notes")}
          placeholder="Optional notes"
          rows="3"
          className="w-full mb-4 px-4 py-3 border rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-orange-500
                     text-white font-bold text-lg
                     hover:bg-orange-600 active:scale-95
                     transition-all"
        >
          Save Reminder
        </button>
      </form>
    </div>
  );
};

export default ReminderForm;
