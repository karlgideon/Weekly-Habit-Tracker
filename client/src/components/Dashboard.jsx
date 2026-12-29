import React from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isScheduled(habit, date) {
  if (!habit.days || habit.days.length === 0) return true;

  const day = date.getDay();

  return habit.days.some(
    (value) =>
      value === day ||
      value === DAYS[day] ||
      value === DAYS[day].toLowerCase()
  );
}


function ProgressCircle({ percentage, completed, total }) {
  return (
    <div
      className="progress-circle"
      style={{
        background: `conic-gradient(
          #2eaa65 ${total === 0 ? 0 : percentage}%,
          #d9e5e9 ${total === 0 ? 100 : percentage}%
        )`
      }}
    >
      <div className="circle-content">
        <h2>{total === 0 ? "—" : `${percentage}%`}</h2>
        <p>
          {total === 0
            ? "no tasks"
            : `${completed}/${total} completed`}
        </p>
      </div>
    </div>
  );
}

export default function Dashboard({
  habits = [],
  setView,
  userName = "User"
}) {
  const now = new Date();
  const today = getDateKey(now);

  // Get this week's dates (Sunday to Saturday)
  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - now.getDay() + index);
    return date;
  });

  // Today's tasks
  const todayTasks = habits.filter((habit) =>
    isScheduled(habit, now)
  );

  const completedToday = todayTasks.filter((habit) =>
    habit.completed?.includes(today)
  ).length;

  const todayTotal = todayTasks.length;

  const todayProgress = todayTotal
    ? Math.round((completedToday / todayTotal) * 100)
    : 0;

  // Weekly statistics
  let weeklyCompleted = 0;
  let weeklyTotal = 0;

  const weeklyData = weekDates.map((date) => {
    const dateKey = getDateKey(date);

    const scheduled = habits.filter((habit) =>
      isScheduled(habit, date)
    );

    const completed = scheduled.filter((habit) =>
      habit.completed?.includes(dateKey)
    ).length;

    weeklyCompleted += completed;

    if (date <= now) {
      weeklyTotal += scheduled.length;
    }

    return {
      name: DAYS[date.getDay()],
      date: date.getDate(),
      completed,
      total: scheduled.length,
      percentage: scheduled.length
        ? (completed / scheduled.length) * 100
        : 0,
      isToday: dateKey === today
    };
  });

  const weeklyProgress = weeklyTotal
    ? Math.round((weeklyCompleted / weeklyTotal) * 100)
    : 0;

  // All-time check-ins
  const totalCompletions = habits.reduce(
    (total, habit) =>
      total + (habit.completed?.length || 0),
    0
  );

  // Calculate streaks
  const completionDates = [
    ...new Set(
      habits.flatMap((habit) => habit.completed || [])
    )
  ].sort();

  const completedSet = new Set(completionDates);

  let currentStreak = 0;
  let checkDate = new Date(now);

  // Allow the current streak to continue if today is not completed yet
  if (!completedSet.has(today)) {
    checkDate.setDate(checkDate.getDate() - 1);
  }

  while (completedSet.has(getDateKey(checkDate))) {
    currentStreak++;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  let bestStreak = 0;
  let streak = 0;
  let previousDate = null;

  completionDates.forEach((dateKey) => {
    const date = new Date(dateKey + "T12:00:00");

    if (previousDate) {
      const difference =
        (date - previousDate) / (1000 * 60 * 60 * 24);

      streak = difference === 1 ? streak + 1 : 1;
    } else {
      streak = 1;
    }

    bestStreak = Math.max(bestStreak, streak);
    previousDate = date;
  });

  // Weekly date range
  const weekStart = weekDates[0];
  const weekEnd = weekDates[6];

  const dateRange = `${weekStart.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  })} - ${weekEnd.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  })}`;

  return (
    <div className="dashboard">

      {/* Header */}
      <div className="dashboard-header">
        <h1>Hello, {userName}</h1>

        <div className="task-streak">
          <span>TaskStreak</span>
          <div>{currentStreak}</div>
        </div>
      </div>

      {/* Top Cards */}
      <div className="dashboard-top-grid">

        {/* Today */}
        <div className="dashboard-card">
          <div className="card-heading">
            <h2>Today</h2>
            <span>
              {now.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short"
              })}
            </span>
          </div>

          <ProgressCircle
            percentage={todayProgress}
            completed={completedToday}
            total={todayTotal}
          />
        </div>

        {/* This Week */}
        <div className="dashboard-card">
          <div className="card-heading">
            <h2>This week</h2>
            <span>Week</span>
          </div>

          <ProgressCircle
            percentage={weeklyProgress}
            completed={weeklyCompleted}
            total={weeklyTotal}
          />
        </div>

        {/* Quick Stats */}
        <div className="dashboard-card quick-stats">
          <div className="card-heading">
            <h2>Quick stats</h2>
          </div>

          <div className="stats-list">
            <div>
              <span>Total tasks</span>
              <strong>{habits.length}</strong>
            </div>

            <div>
              <span>Done today</span>
              <strong>{completedToday}/{todayTotal}</strong>
            </div>

            <div>
              <span>Current streak</span>
              <strong>{currentStreak}</strong>
            </div>

            <div>
              <span>Best streak</span>
              <strong>{bestStreak}</strong>
            </div>

            <div>
              <span>All check-ins</span>
              <strong>{totalCompletions}</strong>
            </div>
          </div>
        </div>

      </div>

      {/* Weekly Overview */}
      <div className="dashboard-card weekly-overview">

        <div className="card-heading">
          <h2>Weekly overview</h2>
          <span>{dateRange}</span>
        </div>

        <div className="weekly-chart">
          {weeklyData.map((day) => (
            <div
              className={`weekly-day ${day.isToday ? "active-day" : ""}`}
              key={day.name}
            >
              <div className="bar-container">
                <div
                  className="weekly-bar"
                  style={{
                    height: `${day.percentage}%`
                  }}
                />
              </div>

              <span className="day-completed">
                {day.completed > 0 ? day.completed : "—"}
              </span>

              <strong>{day.name}</strong>
              <small>{day.date}</small>
            </div>
          ))}
        </div>
      </div>

      {/* Task Breakdown */}
      <div className="dashboard-card task-breakdown">

        <div className="card-heading">
          <h2>Task breakdown</h2>
          <span>this week</span>
        </div>

        {habits.length === 0 ? (
          <p className="empty-message">
            No tasks yet. Click "Add tasks".
          </p>
        ) : (
          <div className="breakdown-list">
            {habits.map((habit) => {
              const scheduledDates = weekDates.filter(
                (date) =>
                  date <= now && isScheduled(habit, date)
              );

              const completedDates = scheduledDates.filter(
                (date) =>
                  habit.completed?.includes(getDateKey(date))
              ).length;

              const total = scheduledDates.length;

              const done = total > 0 && completedDates === total;

              return (
                <div className="breakdown-item" key={habit._id}>
                  <div className="breakdown-info">
                    <strong>{habit.name}</strong>
                    <span>
                      {completedDates}/{total} completed
                    </span>
                  </div>

                  <div className="breakdown-progress">
                    <div
                      style={{
                        width: `${
                          total
                            ? (completedDates / total) * 100
                            : 0
                        }%`
                      }}
                    />
                  </div>

                  <span
                    className={
                      done ? "completed-status" : "pending-status"
                    }
                  >
                    {done ? "Completed" : "In progress"}
                  </span>
                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
}