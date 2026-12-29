export default function HabitRow({ habit, week, onToggle, onDelete }) {
  const today = new Date().toLocaleDateString("en-CA");
  const doneToday = habit.completed.includes(today);

  return (
    <li className="task">
      <div className="task-top">
        <span className={doneToday ? "dot done" : "dot notdone"}></span>
        <span>{habit.name}</span>
        <span className="edit-btns">
          <button className="btn-del" onClick={() => onDelete(habit._id)}>✕</button>
        </span>
      </div>

      <div className="bars">
        {week.map(date => {
          let style = "seg";
          if (habit.completed.includes(date)) style += " done";
          else if (date < today) style += " missed";
          if (date === today) style += " today";

          return (
            <button key={date} className={style} title={date}
              disabled={date > today}
              onClick={() => onToggle(habit, date)} />
          );
        })}
      </div>
    </li>
  );
}