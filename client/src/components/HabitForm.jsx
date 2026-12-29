import { useState } from "react";

export default function HabitForm({ onAdd }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="habit">New habit </label>
      <input id="habit" value={name} onChange={e => setName(e.target.value)} />
      <button>Add</button>
    </form>
  );
}