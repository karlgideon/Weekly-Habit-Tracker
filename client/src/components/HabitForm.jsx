import { useState } from "react";

export default function HabitForm({ habit, onSave, onClose }) {
  const [name, setName] = useState(habit?.name || "");
  const [note, setNote] = useState(habit?.note || "");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({ name, note });
    onClose();
  }

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>{habit ? "Edit task" : "Add task"}</h2>
        <input type="text" placeholder="task name..." aria-label="Task name"
          maxLength={50} value={name} onChange={e => setName(e.target.value)} />
        <input type="text" placeholder="note (optional)..." aria-label="Note"
          value={note} onChange={e => setNote(e.target.value)} />
        <div className="modal-btns">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit">{habit ? "Save" : "Add"}</button>
        </div>
      </form>
    </div>
  );
}