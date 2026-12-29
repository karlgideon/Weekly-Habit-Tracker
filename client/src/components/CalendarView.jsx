import { useState } from "react";

export default function CalendarView({ isVisible = false }) {
  const [viewDate, setViewDate] = useState(() => new Date());

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthName = viewDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const blanks = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const today = new Date().toDateString();

  return (
    <div className={isVisible ? "card tall" : "card tall hidden"} id="calView">
      <div className="card-head">

        <button className="arrow" onClick={() => setViewDate(new Date(year, month - 1, 1))}>&lt;</button>
        <span id="monthName">{monthName}</span>
        <button className="arrow" onClick={() => setViewDate(new Date(year, month + 1, 1))}>&gt;</button>
      </div>

      <div className="cal-grid" id="calGrid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(name => (
          <span key={name} className="cal-weekday">{name}</span>
        ))}

        {Array.from({ length: blanks }, (_, i) => (
          <span key={`blank-${i}`}></span>
        ))}

        {Array.from({ length: days }, (_, i) => {
          const isToday = new Date(year, month, i + 1).toDateString() === today;

          return (
            <span key={i + 1} className={isToday ? "cal-day today" : "cal-day"}>{i + 1}</span>
          );
        })}
      </div>
    </div>
  );
}