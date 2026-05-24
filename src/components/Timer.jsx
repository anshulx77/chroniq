import { useEffect, useRef, useState } from "react";

export default function Timer() {
  const [totalSeconds, setTotalSeconds] = useState(0);

  const [input, setInput] = useState({
    hour: "",
    minute: "",
    second: "",
  });

  const [isRunning, setIsRunning] = useState(false);

  const intervalRef = useRef(null);

  const formatTime = (time) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  };

  const handleChange = (e, field) => {
    const value = e.target.value;

    if (value === "") {
      setInput((prev) => ({
        ...prev,
        [field]: "",
      }));
      return;
    }

    const numericValue = Math.max(0, Number(value));

    setInput((prev) => ({
      ...prev,
      [field]: numericValue,
    }));
  };

  const handleStart = () => {
    if (totalSeconds === 0) {
      const total =
        Number(input.hour || 0) * 3600 +
        Number(input.minute || 0) * 60 +
        Number(input.second || 0);

      if (total === 0) return;

      setTotalSeconds(total);
    }

    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);

    setIsRunning(false);

    setTotalSeconds(0);

    setInput({
      hour: "",
      minute: "",
      second: "",
    });
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            return 0;
          }

          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const { hours, minutes, seconds } = formatTime(totalSeconds);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-8">Countdown Timer</h1>

        <div className="flex items-center justify-center gap-3 mb-8">
          <input
            disabled={isRunning}
            value={input.hour}
            onChange={(e) => handleChange(e, "hour")}
            type="number"
            min="0"
            placeholder="HH"
            className="w-20 bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-3 text-center text-xl outline-none focus:border-blue-500"
          />

          <span className="text-2xl font-bold">:</span>

          <input
            disabled={isRunning}
            value={input.minute}
            onChange={(e) => handleChange(e, "minute")}
            type="number"
            min="0"
            placeholder="MM"
            className="w-20 bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-3 text-center text-xl outline-none focus:border-blue-500"
          />

          <span className="text-2xl font-bold">:</span>

          <input
            disabled={isRunning}
            value={input.second}
            onChange={(e) => handleChange(e, "second")}
            type="number"
            min="0"
            placeholder="SS"
            className="w-20 bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-3 text-center text-xl outline-none focus:border-blue-500"
          />
        </div>

        <div className="bg-zinc-950 rounded-2xl py-8 mb-8 border border-zinc-800">
          <h2 className="text-5xl font-bold text-center tracking-widest">
            {hours}:{minutes}:{seconds}
          </h2>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleStart}
            className="flex-1 bg-blue-600 hover:bg-blue-700 transition rounded-2xl py-3 font-semibold text-lg"
          >
            {isRunning ? "Pause" : "Start"}
          </button>

          <button
            onClick={handleReset}
            className="flex-1 bg-red-600 hover:bg-red-700 transition rounded-2xl py-3 font-semibold text-lg"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
