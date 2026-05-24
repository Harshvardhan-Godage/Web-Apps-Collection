import WorkoutItem from "./WorkoutItem";

export default function WorkoutList({ workouts, deleteWorkout }) {
  return (
    <>
      <h3>Workout History</h3>
      <ul>
        {workouts.map((w) => (
          <WorkoutItem
            key={w.id}
            workout={w}
            deleteWorkout={deleteWorkout}
          />
        ))}
      </ul>
    </>
  );
}