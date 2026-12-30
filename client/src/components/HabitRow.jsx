export default function HabitRow({ habit, week, onToggle, onDelete, onRename, editMode }) {
  const today = new Date().toLocaleDateString("en-CA");
  const doneToday = habit.completed.includes(today);

  return (
    <li className="task">
      <div className="task-top">
        <span className={doneToday ? "dot done" : "dot notdone"}></span>
        <span>{habit.name}</span>
        {habit.note && <span className="note">({habit.note})</span>}
        {editMode && (
          <span className="edit-btns">
            <button className="btn-edit" onClick={() => onRename(habit)}>Edit</button>
            <button className="btn-del" onClick={() => onDelete(habit._id)}>✕</button>
          </span>
        )}
      </div>

      <div className="bars">
        {week.map(date => {
          let style = "seg";
          if (habit.completed.includes(date)) style += " done";
          else if (date < today) style += " missed";
          if (date === today) style += " today";

          return (
            <button key={date} className={style} title={date}
              disabled={date > today || (date < today && !habit.completed.includes(date))}
              onClick={() => onToggle(habit, date)} />
          );
        })}
      </div>
    </li>
  );
}