import { useEffect, useMemo, useState } from "react";
import "./App.css";
import getUser from "./user";

import HabitForm from "./components/HabitForm";
import HabitRow from "./components/HabitRow";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";
import CalendarView from "./components/CalendarView";
import Dashboard from "./components/Dashboard";
import SettingsModal from "./components/SettingsModal";
import TaskHistory from "./components/TaskHistory";

const API = "http://localhost:5000/api/habits";
const DEFAULT_SETTINGS = { weekStart: 0, clock: 12, dark: false };

// turns a date into YYYY-MM-DD
const dateKey = d => d.toLocaleDateString("en-CA");

// sends the Google token with every request
async function authFetch(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });
  if (response.status === 401) { // expired: sign in again
    localStorage.removeItem("token");
    window.location.reload();
  }
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response;
}

export default function App() {
  const [habits, setHabits] = useState([]);
  const [view, setView] = useState("dash");
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null); // task being edited
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("taskstreak-settings");
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
  });

  // remember settings and apply dark mode
  useEffect(() => {
    localStorage.setItem("taskstreak-settings", JSON.stringify(settings));
    document.body.classList.toggle("dark", settings.dark);
  }, [settings]);

  const week = useMemo(() => {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - ((today.getDay() - settings.weekStart + 7) % 7));
    return [...Array(7)].map((_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return dateKey(d);
    });
  }, [settings.weekStart]);

  const load = () =>
    authFetch(API)
      .then(r => r.json())
      .then(setHabits)
      .catch(err => console.error("Loading error:", err));

  useEffect(() => { load(); }, []);

  async function send(url, method, body) {
    try {
      await authFetch(url, { method, body: body ? JSON.stringify(body) : undefined });
      await load();
    } catch (err) {
      console.error("Request error:", err);
    }
  }

  function toggle(habit, date) {
    const completed = habit.completed.includes(date)
      ? habit.completed.filter(d => d !== date)
      : [...habit.completed, date];
    send(`${API}/${habit._id}`, "PUT", { completed });
  }

  async function resetAll() {
    await Promise.all(habits.map(h => send(`${API}/${h._id}`, "DELETE")));
    setShowSettings(false);
  }

  return (
    <main className={`app ${settings.dark ? "dark-mode" : ""}`}>
      <Topbar
        habits={habits}
        settings={settings}
        onOpenSettings={() => setShowSettings(true)}
      />

      <div className="main">
        <Sidebar setView={setView} onAdd={() => setShowAdd(true)} />

        <section className="content">
          {view === "dash" && (
            <Dashboard habits={habits} setView={setView}
              userName={getUser().given_name || "User"} />
          )}

          {(view === "tasks" || view === "edit") && (
            <TaskList>
              <ul>
                {habits.map(h => (
                  <HabitRow
                    key={h._id}
                    habit={h}
                    week={week}
                    editMode={view === "edit"}
                    onToggle={toggle}
                    onDelete={id => send(`${API}/${id}`, "DELETE")}
                    onRename={setEditing}
                  />
                ))}
              </ul>
            </TaskList>
          )}

          {view === "calendar" && (
            <CalendarView isVisible={true} habits={habits} onToggle={toggle} />
          )}

          {view === "history" && <TaskHistory habits={habits} />}
        </section>
      </div>

      {showAdd && (
        <HabitForm
          onSave={task => send(API, "POST", task)}
          onClose={() => setShowAdd(false)}
        />
      )}

      {editing && (
        <HabitForm
          habit={editing}
          onSave={task => send(`${API}/${editing._id}`, "PUT", task)}
          onClose={() => setEditing(null)}
        />
      )}

      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={newSettings => {
            setSettings(newSettings);
            setShowSettings(false);
          }}
          onCancel={() => setShowSettings(false)}
          onReset={resetAll}
        />
      )}
    </main>
  );
}