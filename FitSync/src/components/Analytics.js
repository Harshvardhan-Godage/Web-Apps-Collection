export default function Analytics({ workouts }) {
  return (
    <div className="card">
      <h3>📈 Analytics</h3>
      <p>Total workouts: {workouts.length}</p>
    </div>
  );
}