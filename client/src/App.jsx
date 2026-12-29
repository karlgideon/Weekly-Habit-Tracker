import { useEffect, useState } from "react";
import HabitForm from "./components/HabitForm";
import HabitRow from "./components/HabitRow";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";
import CalendarView from "./components/CalendarView";

const API = "http://localhost:5000/api/habits";

// Dates for this week, Sunday to Saturday
const week = [...Array(7)].map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - d.getDay() + i);
  return d.toLocaleDateString("en-CA");
});

export default function App() {
  const [habits, setHabits] = useState([]);
  const [view, setView] = useState("tasks");

  // Load habits from database
  const load = () =>
    fetch(API)
      .then((r) => r.json())
      .then(setHabits);

  useEffect(() => {
    load();
  }, []);

  // Send requests to backend
  async function send(url, method, body) {
    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    load();
  }

  // Toggle habit completion for a date
  function toggle(habit, date) {
    const completed = habit.completed.includes(date)
      ? habit.completed.filter((d) => d !== date)
      : [...habit.completed, date];

    send(`${API}/${habit._id}`, "PUT", { completed });
  }

  return (
    <main className="app">
      <Topbar />

      <div className="main">
        <Sidebar setView={setView} />

        <section className="content">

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

          {/* DASHBOARD VIEW */}
          {view === "dash" && (
            <h2>Dashboard coming soon</h2>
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
            <h2>Task history coming soon</h2>
          )}

        </section>
      </div>
    </main>
  );
}
