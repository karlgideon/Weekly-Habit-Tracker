export default function Sidebar() {
  return (
         <nav className="sidebar">
        <button id="dashNav">Dashboard</button>
        <button id="tasksNav">My tasks</button>
        <button id="addNav">Add tasks</button>
        <button id="editNav">Edit tasks</button>
        <button id="calNav">Calendar</button>
        <button id="historyNav">Task History</button>
      </nav>

  );
}