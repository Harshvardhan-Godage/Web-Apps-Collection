export default function Achievements({ workouts }) {
  const total = workouts.length;

  return (
    <div className="card">
      <h3>🏆 Achievements</h3>
      {total >= 1 && <p>First Workout</p>}
      {total >= 5 && <p>5 Workouts</p>}
    </div>
  );
}