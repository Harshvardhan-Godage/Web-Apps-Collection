import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Summary from "./components/Summary";
import WorkoutList from "./components/WorkoutList";
import AddWorkout from "./components/AddWorkout";
import CalendarView from "./components/CalendarView";
import PRTracker from "./components/PRTracker";

import Diet from "./components/Diet";
import Tips from "./components/Tips";
import Goals from "./components/Goals";
import Analytics from "./components/Analytics";
import Achievements from "./components/Achievements";
import Profile from "./components/Profile";

import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");

  const [workouts, setWorkouts] = useState(
    JSON.parse(localStorage.getItem("workouts")) || []
  );

  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (workout) => {
    setWorkouts([
      { ...workout, date: new Date().toLocaleDateString() },
      ...workouts,
    ]);
  };

  const deleteWorkout = (id) => {
    setWorkouts(workouts.filter((w) => w.id !== id));
  };

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <div className="sidebar">
       <h2 className="logo">🏋️ FitTrack</h2>
<p style={{ fontSize: "12px", color: "#94a3b8" }}>
  Train. Track. Transform.
</p>

        <button className={page==="dashboard"?"active":""} onClick={()=>setPage("dashboard")}>📊 Dashboard</button>
        <button className={page==="add"?"active":""} onClick={()=>setPage("add")}>➕ Add Workout</button>
        <button className={page==="history"?"active":""} onClick={()=>setPage("history")}>📜 History</button>
        <button className={page==="diet"?"active":""} onClick={()=>setPage("diet")}>🥗 Diet</button>
        <button className={page==="tips"?"active":""} onClick={()=>setPage("tips")}>🧠 Tips</button>

        <hr />

        <button className={page==="goals"?"active":""} onClick={()=>setPage("goals")}>🎯 Goals</button>
        <button className={page==="analytics"?"active":""} onClick={()=>setPage("analytics")}>📈 Analytics</button>
        <button className={page==="achievements"?"active":""} onClick={()=>setPage("achievements")}>🏆 Achievements</button>
        <button className={page==="profile"?"active":""} onClick={()=>setPage("profile")}>🧍 Profile</button>
      </div>

      {/* MAIN */}
      <div className="main">

        <Header />

        {page==="dashboard" && (
          <>
            <Summary workouts={workouts}/>
            <PRTracker workouts={workouts}/>
            <CalendarView workouts={workouts}/>
          </>
        )}

        {page==="add" && <AddWorkout addWorkout={addWorkout}/>}

        {page==="history" && (
          <WorkoutList workouts={workouts} deleteWorkout={deleteWorkout}/>
        )}

        {page==="diet" && <Diet/>}
        {page==="tips" && <Tips/>}
        {page==="goals" && <Goals/>}
        {page==="analytics" && <Analytics workouts={workouts}/>}
        {page==="achievements" && <Achievements workouts={workouts}/>}
        {page==="profile" && <Profile/>}

      </div>
    </div>
  );
}

export default App;