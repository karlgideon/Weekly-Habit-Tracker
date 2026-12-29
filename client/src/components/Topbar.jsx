import { useState, useEffect } from "react";

export default function Topbar({ onOpenSettings }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="topbar">
      <div className="clock">

        <div>
          {currentTime.toDateString()}
        </div>
        <div>
          {currentTime.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })}
        </div>
      </div>

      <span className="title">Weekly Habit Tracker</span>

      <div className="top-right">
        <button id="settingsBtn" title="Settings" onClick={onOpenSettings}>⚙</button>

        <button id="accountBtn" className="acc" title="Account">
          <span className="avatar" id="avatar">U</span>
          <small>Account</small>
        </button>
      </div>
    </header>
  );
}