export default function WorkoutItem({ workout, deleteWorkout }) {
  return (
    <li>
      <div>
        <strong>{workout.exercise}</strong>
        <small>
          {workout.bodyPart} • {workout.sets}×{workout.reps} • {workout.type}
        </small>
        <small>⏱ Rest: {workout.rest} min</small>
      </div>

      <div>
        <strong>{workout.weight} kg</strong>
        <br />
        <button onClick={() => deleteWorkout(workout.id)}>✖</button>
      </div>
    </li>
  );
}