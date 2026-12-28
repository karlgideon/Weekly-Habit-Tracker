export default function HabitRow({ habit, week, onToggle, onDelete }) {
  return (
    <li>
      <strong>{habit.name}</strong>{" "}
      {week.map(date => (
        <label key={date}>
          {new Date(date).toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })}
          <input type="checkbox" checked={habit.completed.includes(date)}
            onChange={() => onToggle(habit, date)} />
        </label>
      ))}
      <button onClick={() => onDelete(habit._id)}>Delete</button>
    </li>
  );
}