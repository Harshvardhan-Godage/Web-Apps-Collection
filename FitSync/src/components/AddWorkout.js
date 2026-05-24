import { useState } from "react";
import exercises from "../data/exercises";

export default function AddWorkout({ addWorkout }) {
  const [bodyPart, setBodyPart] = useState("Chest");
  const [exercise, setExercise] = useState(exercises["Chest"][0]);
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");
  const [rest, setRest] = useState("");
  const [type, setType] = useState("Normal");

  // 🧠 SMART TIPS
  const tips = [
    "💡 Progressive overload = gradually increase weight or reps over time",
    "💡 Focus on proper form to avoid injury",
    "💡 Rest 1–2 minutes for hypertrophy training",
    "💡 Track your lifts to monitor progress",
    "💡 Consistency beats motivation",
    "💡 Train close to failure for better muscle growth",
  ];

  const randomTip = tips[Math.floor(Math.random() * tips.length)];

  const handleBodyPart = (e) => {
    const part = e.target.value;
    setBodyPart(part);
    setExercise(exercises[part][0]);
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!sets || !reps || !weight) return;

    const newWorkout = {
      id: Date.now(),
      bodyPart,
      exercise,
      sets: +sets,
      reps: +reps,
      weight: +weight,
      rest,
      type,
    };

    addWorkout(newWorkout);

    // Reset fields
    setSets("");
    setReps("");
    setWeight("");
    setRest("");
  };

  return (
    <form onSubmit={onSubmit} className="form">
      <h3>Add Workout</h3>

      {/* Body Part */}
      <select onChange={handleBodyPart}>
        {Object.keys(exercises).map((part) => (
          <option key={part}>{part}</option>
        ))}
      </select>

      {/* Exercise */}
      <select onChange={(e) => setExercise(e.target.value)}>
        {exercises[bodyPart].map((ex) => (
          <option key={ex}>{ex}</option>
        ))}
      </select>

      {/* Inputs */}
      <input
        type="number"
        placeholder="Sets"
        value={sets}
        onChange={(e) => setSets(e.target.value)}
      />

      <input
        type="number"
        placeholder="Reps"
        value={reps}
        onChange={(e) => setReps(e.target.value)}
      />

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Rest time (minutes)"
        value={rest}
        onChange={(e) => setRest(e.target.value)}
      />

      {/* Set Type */}
      <select onChange={(e) => setType(e.target.value)}>
        <option>Normal</option>
        <option>Warm-up</option>
        <option>Drop Set</option>
        <option>Failure</option>
      </select>

      {/* Submit */}
      <button>Add Workout</button>

      {/* 🧠 SMART TIP */}
      <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "10px" }}>
        {randomTip}
      </p>
    </form>
  );
}