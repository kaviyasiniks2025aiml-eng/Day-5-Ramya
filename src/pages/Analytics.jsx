function Analytics({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = total - completed;

  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="page">
      <h1>Analytics Dashboard</h1>

      <p className="subtitle">
        Track your productivity and progress.
      </p>

      <div className="analytics-grid">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h1>{total}</h1>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <h1>{completed}</h1>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <h1>{pending}</h1>
        </div>
      </div>

      <div className="progress-card">
        <h2>Task Completion Progress</h2>

        <h1>{percentage}%</h1>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p>
          {completed} out of {total} tasks completed
        </p>
      </div>
    </div>
  );
}

export default Analytics;
