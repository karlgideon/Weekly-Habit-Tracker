export default function TaskList({ children }) {
  return (
    <div className="card tall" id="weekView">
      <div className="card-head">
        <span id="count">0/0</span>
        <span>Task for Today</span>
        <span id="weekRange"></span>
      </div>

      <div className="day-labels">
        <span>Sun</span>
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
      </div>

      <div id="taskList">{children}</div>
    </div>
  );
}