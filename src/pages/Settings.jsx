import { useState } from "react";

function Settings() {
  const [notifications, setNotifications] =
    useState(true);

  const [darkMode, setDarkMode] =
    useState(false);

  return (
    <div className="page">
      <h1>Settings</h1>

      <p className="subtitle">
        Manage your workspace preferences.
      </p>

      <div className="settings-card">
        <h2>General Settings</h2>

        <div className="setting-row">
          <div>
            <h3>Notifications</h3>
            <p>Receive task update notifications.</p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) =>
              setNotifications(e.target.checked)
            }
          />
        </div>

        <div className="setting-row">
          <div>
            <h3>Dark Mode</h3>
            <p>Enable dark appearance preference.</p>
          </div>

          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) =>
              setDarkMode(e.target.checked)
            }
          />
        </div>

        <p>
          Notifications: {notifications ? "ON" : "OFF"}
        </p>

        <p>
          Dark Mode: {darkMode ? "ON" : "OFF"}
        </p>
      </div>
    </div>
  );
}

export default Settings;
