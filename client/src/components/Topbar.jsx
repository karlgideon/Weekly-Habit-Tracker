import { useState, useEffect } from "react";
import AccountModal from "./AccountModal";
import getUser from "../user";

export default function Topbar({ habits = [], settings, onOpenSettings }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showAccount, setShowAccount] = useState(false);
  const user = getUser();
  const [account, setAccount] = useState(() => {
    const saved = localStorage.getItem(`account-${user.sub}`);
    return saved ? JSON.parse(saved) : { name: user.name || "", email: user.email || "" };
});

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  function saveAccount(newAccount) {
    localStorage.setItem(`account-${user.sub}`, JSON.stringify(newAccount));
    setAccount(newAccount);
    setShowAccount(false);
  }
  
  function signOut() {
    localStorage.removeItem("token");
    window.location.reload();
  }

  return (
    <>
      <header className="topbar">
        <div className="clock">
          <div>{currentTime.toDateString()}</div>
          <div>
            {currentTime.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
              hour12: settings?.clock !== 24
            })}
          </div>
        </div>

        <span className="title">Weekly Habit Tracker</span>

        <div className="top-right">
          <button onClick={signOut}>Sign out</button>

          <button id="settingsBtn" title="Settings" onClick={onOpenSettings}>⚙</button>

          <button id="accountBtn" className="acc" title="Account"
            onClick={() => setShowAccount(true)}>
            <span className="avatar" id="avatar">
              {account.name.charAt(0).toUpperCase() || "U"}
            </span>
            <small>Account</small>
          </button>
        </div>
      </header>

      {showAccount && (
        <AccountModal
          account={account}
          habits={habits}
          onSave={saveAccount}
          onClose={() => setShowAccount(false)}
        />
      )}
    </>
  );
}