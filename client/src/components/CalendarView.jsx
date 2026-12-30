import { useState } from "react";

export default function CalendarView({
  isVisible = false,
  habits = [],
  onToggle
}) {
  const [viewDate, setViewDate] = useState(() => new Date());

  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();

    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("-");
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthName = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  const blanks = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();

  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  const selectedHabits = habits.filter(h =>
    h.completed.includes(selectedDate)
  );

  const dateLabel = new Date(
    `${selectedDate}T12:00:00`
  ).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div
      className={isVisible ? "card tall" : "card tall hidden"}
      id="calView"
    >

      <div className="card-head">

        <button
          className="arrow"
          onClick={() =>
            setViewDate(new Date(year, month - 1, 1))
          }
        >
          &lt;
        </button>

        <span id="monthName">{monthName}</span>

        <button
          className="arrow"
          onClick={() =>
            setViewDate(new Date(year, month + 1, 1))
          }
        >
          &gt;
        </button>

      </div>

      <div className="cal-grid" id="calGrid">

        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(name => (
          <span key={name} className="cal-weekday">
            {name}
          </span>
        ))}

        {Array.from({ length: blanks }, (_, i) => (
          <span key={`blank-${i}`}></span>
        ))}

        {Array.from({ length: days }, (_, i) => {
          const day = i + 1;

          const date = [
            year,
            String(month + 1).padStart(2, "0"),
            String(day).padStart(2, "0")
          ].join("-");

          const completedCount = habits.filter(h =>
            h.completed.includes(date)
          ).length;

          const isToday = date === todayString;
          const isSelected = date === selectedDate;

          return (
            <button
              key={day}
              type="button"
              className={`cal-day
                ${isToday ? "today" : ""}
                ${isSelected ? "selected" : ""}
              `}
              onClick={() => setSelectedDate(date)}
            >

              {day}

              {completedCount > 0 && (
                <span className="task-dot"></span>
              )}

            </button>
          );
        })}

      </div>

      <div className="calendar-tasks">

        <h3>Habits for {dateLabel}</h3>

        {habits.length === 0 ? (
          <p>No habits have been added yet.</p>
        ) : (
          <ul className="calendar-habit-list">

            {habits.map(habit => {
              const isCompleted =
                habit.completed.includes(selectedDate);

              return (
                <li key={habit._id} className="calendar-habit">

                  <label>
                    <input
                      type="checkbox"
                      disabled={selectedDate !== todayString}
                      onChange={() =>
                        onToggle(habit, selectedDate)
                      }
                    />

                    <span
                      className={
                        isCompleted ? "completed-habit" : ""
                      }
                    >
                      {habit.name}
                    </span>
                  </label>

                </li>
              );
            })}

          </ul>
        )}

      </div>

    </div>
  );
}
