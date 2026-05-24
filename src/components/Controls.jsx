function Controls({ onStart, onPause, onReset, isRunning }) {
  return (
    <div className="flex gap-4 mt-6">
      <button
        onClick={isRunning ? onPause : onStart}
        className="px-5 py-2 rounded-xl bg-blue-500 text-white"
      >
        {isRunning ? "Pause" : "Start"}
      </button>

      <button
        onClick={onReset}
        className="px-5 py-2 rounded-xl bg-red-500 text-white"
      >
        Reset
      </button>
    </div>
  );
}

export default Controls;
