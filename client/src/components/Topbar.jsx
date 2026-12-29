export default function Topbar() {
  return (
<header className="topbar">
      <div className="clock">
  <div>{new Date().toDateString()}</div>
  <div>{new Date().toLocaleTimeString()}</div>
</div>

      <span className="title">Weekly Habit Tracker</span>

      <div className="top-right">
        <button id="settingsBtn" title="Settings">⚙</button>
        <button id="accountBtn" className="acc" title="Account">
          <span className="avatar" id="avatar">U</span>
          <small>Account</small>
        </button>
      </div>
    </header>

  );
}
