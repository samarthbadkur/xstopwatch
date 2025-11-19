import { useState, useRef } from "react";

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

function Home() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef();

  const handleStart = () => {
    if (!running) {
      setRunning(true);
      timerRef.current = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
  };
 
  const handleStop = () => {
    setRunning(false);
    clearInterval(timerRef.current);
  };

  const handleReset = () => {
    setRunning(false);
    clearInterval(timerRef.current);
    setTime(0);
  };

  return (
    <div style={{ background: "#272e38", height: "100vh", display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: "#fff", padding: 40, borderRadius: 8, minWidth: 400 }}>
        <h1 style={{ marginBottom: 24 }}>Stopwatch</h1>
        <div style={{ marginBottom: 16 }}>Time: {formatTime(time)}</div>
        <button onClick={running ? handleStop : handleStart} style={{ marginRight: 6 }}>
          {running ? "Stop" : "Start"}
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default Home;
