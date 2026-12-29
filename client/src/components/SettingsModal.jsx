import { useState } from "react";

export default function SettingsModal({ settings, onSave, onCancel, onReset }) {
  const [draft, setDraft] = useState(settings);

  const update = (key, value) => setDraft({ ...draft, [key]: value });

  return (
    <div className="overlay" id="settingsOverlay">
      <div className="modal">
        <h2>Settings</h2>

        <div className="row">
          <label htmlFor="setWeekStart">Week starts on</label>
          <select id="setWeekStart" value={draft.weekStart}
            onChange={e => update("weekStart", Number(e.target.value))}>

            <option value="0">Sunday</option>
            <option value="1">Monday</option>
          </select>
        </div>

        <div className="row">
          <label htmlFor="setClock">Clock</label>
          <select id="setClock" value={draft.clock}
            onChange={e => update("clock", Number(e.target.value))}>
            <option value="12">12 hour</option>
            <option value="24">24 hour</option>
          </select>
        </div>

        <div className="row">
          <label htmlFor="setDark">Dark mode</label>

          <input type="checkbox" id="setDark" checked={draft.dark}
            onChange={e => update("dark", e.target.checked)} />
        </div>

        <div className="row">
          <label htmlFor="resetBtn">Reset tasks and progress</label>
          <button id="resetBtn" className="red"
            onClick={() => window.confirm("Delete all tasks and progress?") && onReset()}>
            Reset
          </button>
        </div>

        <div className="modal-btns">
          <button id="setCancel" onClick={onCancel}>Cancel</button>
          <button id="setSave" onClick={() => onSave(draft)}>Save</button>
        </div>

      </div>
    </div>
  );
}