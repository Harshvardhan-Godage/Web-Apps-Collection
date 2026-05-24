import { useState } from "react";

export default function Goals() {
  const [goal, setGoal] = useState(4);

  return (
    <div className="card">
      <h3>🎯 Goals</h3>
      <input
        type="number"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />
      <p>{goal} workouts/week</p>
    </div>
  );
}