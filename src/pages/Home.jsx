import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-purple-700 to-pink-500 text-white">
      <h1 className="text-5xl font-bold mb-8 animate-pulse">🎮 Fun Game World</h1>
      <p className="mb-8 text-lg text-center">Collect apples, kick balls, and play snake! Tap play to start.</p>
      <button
        onClick={() => navigate("/level1")}
        className="bg-yellow-400 text-black px-8 py-4 text-2xl rounded-lg shadow-lg hover:scale-110 transition"
      >
        ▶️ Play
      </button>
    </div>
  );
}

