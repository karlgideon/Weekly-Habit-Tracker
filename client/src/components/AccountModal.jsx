import { useState } from "react";

export default function AccountModal({ account, habits, onSave, onClose }) {
  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);

  const initial = name.trim().charAt(0).toUpperCase() || "U";
  const completions = habits.reduce((total, h) => total + h.completed.length, 0);

  return (
    <div className="overlay" id="accountOverlay">
      <div className="modal">
        <h2>Account</h2>
        <div className="acc-top">
          <div className="avatar big" id="accAvatar">{initial}</div>
        </div>

        <input type="text" id="accName" placeholder="name..."
          value={name} onChange={e => setName(e.target.value)} />
        <input type="text" id="accEmail" placeholder="email (optional)..."
          value={email} onChange={e => setEmail(e.target.value)} />
        <div className="info" id="accStats">
          Tasks: {habits.length} | Completed check-ins: {completions}
        </div>
        <p className="tiny">Saved only in this browser. There is no online login.</p>
        <div className="modal-btns">
          <button id="accClose" onClick={onClose}>Close</button>
          <button id="accSave" onClick={() => onSave({ name: name.trim(), email: email.trim() })}>
            Save
          </button>
        </div>
      </div>
    </div>

  );
}