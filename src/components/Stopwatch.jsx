import { useEffect, useState } from "react";
import { formatTime } from "../utils/formatTime";
import TimeDisplay from "./TimeDisplay";
import Controls from "./Controls";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1000);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);

  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div className="bg-zinc-900 p-8 rounded-3xl shadow-xl">
      <h2 className="text-2xl mb-4 font-semibold">Stopwatch</h2>

      <TimeDisplay time={formatTime(time)} />

      <Controls
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
        isRunning={isRunning}
      />
    </div>
  );
}

export default Stopwatch;
