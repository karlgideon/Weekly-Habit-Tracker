import { useEffect, useState } from "react";
import HabitForm from "./components/HabitForm";
import HabitRow from "./components/HabitRow";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";
import CalendarView from "./components/CalendarView";
import SettingsModal from "./components/SettingsModal";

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
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("settings");
    return saved ? JSON.parse(saved) : { weekStart: 0, clock: 12, dark: false };
  });

  // Load habits from database
  const load = () =>
    fetch(API)
      .then((r) => r.json())
      .then(setHabits);


  useEffect(() => {
    load();
  }, []);

  // Remember settings and apply dark mode
  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
    document.body.classList.toggle("dark", settings.dark);
  }, [settings]);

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
      <Topbar habits={habits} onOpenSettings={() => setShowSettings(true)} />

      <div className="main">
        <Sidebar setView={setView} />

        <section className="content">
          {view === "tasks" && (
            <TaskList>
              <HabitForm onAdd={(name) => send(API, "POST", { name })} />

              <ul>
                {habits.map((h) => (
                  <HabitRow

                    key={h._id}
                    habit={h}
                    week={week}
                    onToggle={toggle}
                    onDelete={(id) => send(`${API}/${id}`, "DELETE")}
                  />
                ))}
              </ul>
            </TaskList>
          )}

          {view === "dash" && <h2>Dashboard coming soon</h2>}

          {view === "calendar" && (
            <CalendarView isVisible={true} habits={habits} onToggle={toggle} />
          )}


          {view === "history" && <h2>Task history coming soon</h2>}
        </section>
      </div>

      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={(s) => {
            setSettings(s);
            setShowSettings(false);
          }}
          onCancel={() => setShowSettings(false)}
          onReset={() => alert("Reset isn't connected yet")}
        />
      )}

    </main>
  );
}