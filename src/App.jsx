import Stopwatch from "./components/Stopwatch";
import Timer from "./components/Timer";

function App() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
        <Stopwatch />
        <Timer />
      </div>
    </div>
  );
}

export default App;
