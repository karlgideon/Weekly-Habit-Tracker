import { useState } from "react";

export default function HabitForm({ onAdd, onClose }) {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, note });
    onClose();
  }

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>Add task</h2>
        <input type="text" placeholder="task name..." aria-label="Task name"
          maxLength={50} value={name} onChange={e => setName(e.target.value)} />
        <input type="text" placeholder="note (optional)..." aria-label="Note"
          value={note} onChange={e => setNote(e.target.value)} />
        <div className="modal-btns">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit">Add</button>
        </div>
      </form>
    </div>
  );
}