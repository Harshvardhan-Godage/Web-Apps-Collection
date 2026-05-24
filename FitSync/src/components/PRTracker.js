export default function PRTracker({ workouts }) {
  const pr = {};

  workouts.forEach((w) => {
    if (!pr[w.exercise] || w.weight > pr[w.exercise]) {
      pr[w.exercise] = w.weight;
    }
  });

  return (
    <div className="card">
      <h3>🏆 Personal Records</h3>
      {Object.keys(pr).map((ex) => (
        <p key={ex}>
          {ex}: <strong>{pr[ex]} kg</strong>
        </p>
      ))}
    </div>
  );
}