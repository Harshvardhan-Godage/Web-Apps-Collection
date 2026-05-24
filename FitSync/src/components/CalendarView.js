export default function CalendarView({ workouts }) {
  const today = new Date();

  // 📅 Last 7 days
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    days.push(d.toLocaleDateString());
  }

  // 📊 Count workouts
  const counts = {};
  workouts.forEach((w) => {
    counts[w.date] = (counts[w.date] || 0) + 1;
  });

  // 🔥 STREAK
  let streak = 0;
  for (let i = 0; i < days.length; i++) {
    if (counts[days[days.length - 1 - i]]) streak++;
    else break;
  }

  // 🎯 WEEKLY GOAL
  const weeklyWorkouts = Object.keys(counts).filter((d) =>
    days.includes(d)
  ).length;

  const goal = 5;
  const progress = Math.min((weeklyWorkouts / goal) * 100, 100);

  return (
    <div className="card">
      <h3>📅 Activity Dashboard</h3>

      {/* 🔥 STREAK */}
      <p className="center">
        🔥 Streak: <strong>{streak} days</strong>
      </p>

      {/* 🎯 GOAL */}
      <p className="center">
        🎯 Weekly Goal: {weeklyWorkouts}/{goal}
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* 📊 HEATMAP */}
      <div className="heatmap">
        {days.map((day) => {
          const count = counts[day] || 0;

          let color = "#1e293b";
          if (count === 1) color = "#22c55e";
          if (count >= 2) color = "#16a34a";

          return (
            <div key={day} className="heat-box" style={{ background: color }}>
              <small>{count}</small>
            </div>
          );
        })}
      </div>

      {/* 🧠 SMART MESSAGE */}
      <p className="center tip">
        {streak === 0
          ? "⚠️ Start today! Consistency builds results."
          : streak < 3
          ? "💪 Good start! Stay consistent."
          : "🔥 You're on fire! Keep pushing."}
      </p>
    </div>
  );
}