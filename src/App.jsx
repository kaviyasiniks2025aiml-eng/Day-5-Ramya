import { useState } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ErrorBoundary from "./components/ErrorBoundary";

import Tasks from "./pages/Tasks";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <ErrorBoundary>
          <Routes>
            <Route
              path="/"
              element={
                <Tasks
                  tasks={tasks}
                  setTasks={setTasks}
                />
              }
            />

            <Route
              path="/analytics"
              element={<Analytics tasks={tasks} />}
            />

            <Route
              path="/settings"
              element={<Settings />}
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
