import { useEffect, useMemo, useState } from "react";
import "./App.css";

import HabitForm from "./components/HabitForm";
import HabitRow from "./components/HabitRow";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";
import CalendarView from "./components/CalendarView";
import Dashboard from "./components/Dashboard";
import SettingsModal from "./components/SettingsModal";

const API = "http://localhost:5000/api/habits";

const DEFAULT_SETTINGS = {
  weekStart: 0,
  clock: 12,
  dark: false,
};

export default function App() {
  const [habits, setHabits] = useState([]);
  const [view, setView] = useState("dash");

  // SETTINGS
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("taskstreak-settings");
      return saved
        ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
        : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [showSettings, setShowSettings] = useState(false);

  // SAVE SETTINGS
  useEffect(() => {
    localStorage.setItem(
      "taskstreak-settings",
      JSON.stringify(settings)
    );
  }, [settings]);

  // APPLY WEEK START SETTING
  const week = useMemo(() => {
    const today = new Date();
    const day = today.getDay();

    const difference =
      (day - settings.weekStart + 7) % 7;

    const start = new Date(today);
    start.setDate(today.getDate() - difference);

    return [...Array(7)].map((_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);

      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const date = String(d.getDate()).padStart(2, "0");

      return `${year}-${month}-${date}`;
    });
  }, [settings.weekStart]);

  // LOAD HABITS FROM DATABASE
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

  // SEND REQUESTS TO BACKEND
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

  // TOGGLE HABIT COMPLETION
  function toggle(habit, date) {
    const completed = (habit.completed || []).includes(date)
      ? habit.completed.filter((d) => d !== date)
      : [...(habit.completed || []), date];

    send(`${API}/${habit._id}`, "PUT", {
      completed,
    });
  }

  // SAVE SETTINGS
  function saveSettings(newSettings) {
    setSettings(newSettings);
    setShowSettings(false);
  }

  // RESET ALL HABITS AND PROGRESS
  async function resetAll() {
    try {
      const responses = await Promise.all(
        habits.map((habit) =>
          fetch(`${API}/${habit._id}`, {
            method: "DELETE",
          })
        )
      );

      const failed = responses.some(
        (response) => !response.ok
      );

      if (failed) {
        throw new Error("Some habits could not be deleted.");
      }

      await load();
      setShowSettings(false);

    } catch (err) {
      console.error("Reset error:", err);
      alert("Could not reset all tasks. Please try again.");
    }
  }

  return (
    <main className={`app ${settings.dark ? "dark-mode" : ""}`}>

      <Topbar
        onOpenSettings={() => setShowSettings(true)}
        settings={settings}
      />

      <div className="main">

        <Sidebar setView={setView} />

        <section className="content">

          {/* DASHBOARD VIEW */}
          {view === "dash" && (
            <Dashboard
              habits={habits}
              setView={setView}
              userName="User"
              clock={settings.clock}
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
                    clock={settings.clock}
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
              weekStart={settings.weekStart}
              clock={settings.clock}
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

      {/* SETTINGS MODAL */}
      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={saveSettings}
          onCancel={() => setShowSettings(false)}
          onReset={resetAll}
        />
      )}

    </main>
  );
}
