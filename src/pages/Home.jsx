import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../authSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false);

  const categories = [
    { title: "Exercise", color: "from-blue-400 to-cyan-400", icon: "💪" },
    { title: "Medicine", color: "from-green-400 to-emerald-400", icon: "💊" },
    { title: "Diet", color: "from-yellow-400 to-orange-400", icon: "🥗" },
    { title: "Work", color: "from-purple-400 to-indigo-400", icon: "💼" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow px-6 py-4 flex justify-between">
        <NavLink to="/" className="text-2xl font-bold text-purple-600">
          ⏰ Reminder
        </NavLink>

        {user && (
          <div className="flex gap-3 relative">
            <NavLink
              to="/add-reminder"
              className="px-4 py-2 bg-green-500 text-white rounded-full"
            >
              + Add Reminder
            </NavLink>

            <button
              onClick={() => setOpen(!open)}
              className="px-4 py-2 bg-purple-600 text-white rounded-full"
            >
              {user.firstName}
            </button>

            {open && (
              <div className="absolute right-0 top-12 bg-white shadow rounded">
                <button
                  onClick={() => dispatch(logoutUser())}
                  className="px-4 py-2 w-full text-left hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Categories */}
      <div className="p-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((item, i) => (
          <NavLink key={i} to={`/category/${item.title}`}>
            <div
              className={`p-10 rounded-3xl text-white bg-gradient-to-br ${item.color}
              hover:scale-105 transition text-center`}
            >
              <div className="text-6xl">{item.icon}</div>
              <h2 className="text-2xl mt-4">{item.title}</h2>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Home;
