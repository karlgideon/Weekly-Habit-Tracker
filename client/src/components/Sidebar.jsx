export default function Sidebar({ setView }) {
  return (
    <nav className="sidebar">
      <button id="dashNav" onClick={() => setView("dash")}>Dashboard</button>
      <button id="tasksNav" onClick={() => setView("tasks")}>My tasks</button>
      <button id="addNav" onClick={() => setView("tasks")}>Add tasks</button>
      <button id="editNav" onClick={() => setView("tasks")}>Edit tasks</button>
      <button id="calNav" onClick={() => setView("calendar")}>Calendar</button>
      <button id="historyNav" onClick={() => setView("history")}>Task History</button>
    </nav>
  );
}