import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getReminders, deleteReminder, updateReminder } from "../reminderSlice";

export default function CategoryReminders() {
  const { category } = useParams();
  const dispatch = useDispatch();

  const { reminders, loading } = useSelector((state) => state.reminder);

  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", notes: "", time: "" });

  // Fetch reminders if not already loaded
  useEffect(() => {
    if (reminders.length === 0) {
      dispatch(getReminders());
    }
  }, [dispatch, reminders.length]);

  // Filter reminders by category
  const filteredReminders = reminders.filter((r) => r.category === category);

  const startEdit = (reminder) => {
    setEditingId(reminder._id);
    setEditData({ title: reminder.title, notes: reminder.notes, time: reminder.time });
  };

  const saveEdit = async (id) => {
    // Dispatch updateReminder thunk
    await dispatch(updateReminder({ id, data: editData }));
    setEditingId(null);
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  if (filteredReminders.length === 0)
    return <p className="text-center mt-10 text-gray-500">No reminders in {category}</p>;

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {filteredReminders.map((r) => (
        <div
          key={r._id}
          className="p-6 bg-white rounded-2xl shadow-lg flex flex-col justify-between"
        >
          {editingId === r._id ? (
            <div className="flex flex-col gap-3">
              <input
                type="text"
                value={editData.title}
                onChange={(e) =>
                  setEditData({ ...editData, title: e.target.value })
                }
                className="border px-3 py-2 rounded w-full"
                placeholder="Title"
              />
              <input
                type="text"
                value={editData.notes}
                onChange={(e) =>
                  setEditData({ ...editData, notes: e.target.value })
                }
                className="border px-3 py-2 rounded w-full"
                placeholder="Notes"
              />
              <input
                type="time"
                value={editData.time}
                onChange={(e) =>
                  setEditData({ ...editData, time: e.target.value })
                }
                className="border px-3 py-2 rounded w-full"
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => saveEdit(r._id)}
                  className="px-4 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="px-4 py-1 bg-gray-300 text-black rounded hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold text-purple-600">{r.title}</h3>
              <p className="text-gray-700">{r.notes}</p>
              <p className="text-gray-500 text-sm">Time: {r.time}</p>
              <p className="text-gray-500 text-sm">Category: {r.category}</p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => startEdit(r)}
                  className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => dispatch(deleteReminder(r._id))}
                  className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
