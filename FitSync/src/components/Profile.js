import { useState } from "react";

export default function Profile() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("Maintenance");

  const [calories, setCalories] = useState(null);
  const [macros, setMacros] = useState(null);
  const [diet, setDiet] = useState([]);

  const calculateAll = () => {
    if (!age || !height || !weight) return;

    // 🔥 BMR
    let bmr = 10 * weight + 6.25 * height - 5 * age + 5;

    let cal = bmr;
    if (goal === "Fat Loss") cal = bmr - 500;
    if (goal === "Muscle Gain") cal = bmr + 300;

    cal = Math.round(cal);
    setCalories(cal);

    // 🧠 MACROS
    let protein = weight * 2; // grams
    let fats = weight * 0.8;
    let carbs = (cal - (protein * 4 + fats * 9)) / 4;

    setMacros({
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fats: Math.round(fats),
    });

    // 🤖 DIET PLAN
    let plan = [];

    if (goal === "Fat Loss") {
      plan = [
        "Breakfast: Oats + fruits",
        "Lunch: Rice + chicken + vegetables",
        "Snack: Fruits / chana",
        "Dinner: Eggs + salad",
      ];
    } else if (goal === "Muscle Gain") {
      plan = [
        "Breakfast: Oats + peanut butter + milk",
        "Lunch: Rice + chicken + curd",
        "Snack: Banana + whey",
        "Dinner: Eggs + rice",
      ];
    } else {
      plan = [
        "Balanced diet with protein, carbs, fats",
        "Avoid junk food",
        "Maintain consistency",
      ];
    }

    setDiet(plan);
  };

  return (
    <div className="card">
      <h3>🧍 Profile + Nutrition AI</h3>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input type="number" placeholder="Age" onChange={(e) => setAge(e.target.value)} />
      <input type="number" placeholder="Height (cm)" onChange={(e) => setHeight(e.target.value)} />
      <input type="number" placeholder="Weight (kg)" onChange={(e) => setWeight(e.target.value)} />

      <select onChange={(e) => setGoal(e.target.value)}>
        <option>Maintenance</option>
        <option>Fat Loss</option>
        <option>Muscle Gain</option>
      </select>

      <button onClick={calculateAll}>
        Calculate Plan
      </button>

      {/* 🔥 Calories */}
      {calories && (
        <p style={{ color: "#22c55e" }}>
          🔥 Calories: {calories} kcal
        </p>
      )}

      {/* 🧠 Macros */}
      {macros && (
        <div style={{ marginTop: "10px" }}>
          <p>🥩 Protein: {macros.protein}g</p>
          <p>🍞 Carbs: {macros.carbs}g</p>
          <p>🥑 Fats: {macros.fats}g</p>
        </div>
      )}

      {/* 🤖 Diet */}
      {diet.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <h4>🤖 Suggested Diet</h4>
          {diet.map((item, i) => (
            <p key={i}>{item}</p>
          ))}
        </div>
      )}
    </div>
  );
}