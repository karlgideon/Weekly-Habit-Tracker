import { useState } from "react";

export default function TaskHistory({ habits }) {
  const [search, setSearch] = useState("");

  // one entry for every completed day, newest first
  const history = habits
    .flatMap(h => h.completed.map(date => ({ id: h._id, name: h.name, date })))
    .sort((a, b) => b.date.localeCompare(a.date));

  const shown = history.filter(item =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const formatDate = date =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      weekday: "short", month: "short", day: "numeric", year: "numeric"
    });

  return (
    <>
      <h2>Task History</h2>

      <input type="text" id="historySearch" placeholder="Search tasks..."
        value={search} onChange={e => setSearch(e.target.value)} />

      <div id="historyList">
        {shown.length === 0 && (
          <p className="empty">
            {history.length === 0 ? "No completed tasks yet." : "No tasks match your search."}
          </p>
        )}

        {shown.map(item => (
          <div key={`${item.id}-${item.date}`} className="history-item">
            <div>
              <strong>{item.name}</strong>
              <small>{formatDate(item.date)}</small>
            </div>
            <span className="history-status">✓ Completed</span>
          </div>
        ))}
      </div>
    </>
  );
}