import { useEffect, useState } from "react";
import "./App.css";

import HabitForm from "./components/HabitForm";
import HabitRow from "./components/HabitRow";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";
import CalendarView from "./components/CalendarView";
import Dashboard from "./components/Dashboard";

const API = "http://localhost:5000/api/habits";

// Dates for this week, Sunday to Saturday
const week = [...Array(7)].map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - d.getDay() + i);

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
});

export default function App() {
  const [habits, setHabits] = useState([]);
  const [view, setView] = useState("dash");

  // Load habits from database
  const load = () =>
    fetch(API)
      .then((r) => r.json())
      .then(setHabits)
      .catch((err) =>
        console.error("Loading error:", err)
      );

  useEffect(() => {
    load();
  }, []);

  // Send requests to backend
  async function send(url, method, body) {
    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        ...(body !== undefined && {
          body: JSON.stringify(body),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      await load();
    } catch (err) {
      console.error("Request error:", err);
    }
  }

  // Toggle habit completion for a date
  function toggle(habit, date) {
    const completed = (habit.completed || []).includes(date)
      ? habit.completed.filter((d) => d !== date)
      : [...(habit.completed || []), date];

    send(`${API}/${habit._id}`, "PUT", {
      completed,
    });
  }

  return (
    <main className="app">
      <Topbar />

      <div className="main">
        <Sidebar setView={setView} />

        <section className="content">

          {/* DASHBOARD VIEW */}
          {view === "dash" && (
            <Dashboard
              habits={habits}
              setView={setView}
              userName="User"
            />
          )}

          {/* TASKS VIEW */}
          {view === "tasks" && (
            <TaskList>
              <HabitForm
                onAdd={(name) =>
                  send(API, "POST", { name })
                }
              />

              <ul>
                {habits.map((h) => (
                  <HabitRow
                    key={h._id}
                    habit={h}
                    week={week}
                    onToggle={toggle}
                    onDelete={(id) =>
                      send(`${API}/${id}`, "DELETE")
                    }
                  />
                ))}
              </ul>
            </TaskList>
          )}

          {/* CALENDAR VIEW */}
          {view === "calendar" && (
            <CalendarView
              isVisible={true}
              habits={habits}
              onToggle={toggle}
            />
          )}

          {/* HISTORY VIEW */}
          {view === "history" && (
            <div>
              <h2>Task History</h2>
              <p>Your completed tasks will appear here.</p>
            </div>
          )}

        </section>
      </div>
    </main>
  );
}
