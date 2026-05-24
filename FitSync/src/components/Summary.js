export default function Summary({ workouts }) {
  const total = workouts.length;

  const volume = workouts.reduce(
    (acc, w) => acc + w.sets * w.reps * w.weight,
    0
  );

  return (
    <div className="stats">
      <div className="stat-box">
        <h4>Workouts</h4>
        <p>{total}</p>
      </div>

      <div className="stat-box">
        <h4>Volume</h4>
        <p>{volume} kg</p>
      </div>
    </div>
  );
}