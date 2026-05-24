import { useState, useEffect } from "react";

export default function RestTimer() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running && time > 0) {
      timer = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 60000); // 1 min
    }
    return () => clearInterval(timer);
  }, [running, time]);

  return (
    <div className="timer">
      <h3>⏱ Rest Timer</h3>
      <p>{time} min</p>

      <input
        type="number"
        placeholder="Minutes"
        onChange={(e) => setTime(+e.target.value)}
      />

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Stop</button>
    </div>
  );
}