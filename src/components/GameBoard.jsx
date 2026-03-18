import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function GameBoard() {
  const navigate = useNavigate();

  // 🎯 GAME SETTINGS
  const MAX_APPLES = 100;
  const WIN_SCORE = 70;

  // 🧠 STATE
  const [boyPosition, setBoyPosition] = useState(150);
  const [apples, setApples] = useState([]);
  const [score, setScore] = useState(0);
  const [spawnedApples, setSpawnedApples] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // 🎮 MOVE PLAYER
  useEffect(() => {
    const handleKey = (e) => {
      if (gameOver) return;

      if (e.key === "ArrowLeft") {
        setBoyPosition((prev) => Math.max(prev - 40, 0));
      }

      if (e.key === "ArrowRight") {
        setBoyPosition((prev) => Math.min(prev + 40, 300));
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gameOver]);

  // 🍎 SPAWN APPLES (LIMITED)
  useEffect(() => {
    if (gameOver) return;
    if (spawnedApples >= MAX_APPLES) return;

    const interval = setInterval(() => {
      setApples((prev) => [
        ...prev,
        {
          id: Date.now(),
          left: Math.random() * 300,
          top: 0,
        },
      ]);

      setSpawnedApples((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [spawnedApples, gameOver]);

  // 🍎 MOVE APPLES
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setApples((prev) =>
        prev
          .map((a) => ({ ...a, top: a.top + 6 }))
          .filter((a) => a.top < 400)
      );
    }, 50);

    return () => clearInterval(interval);
  }, [gameOver]);

  // 🎯 COLLISION DETECTION
  useEffect(() => {
    apples.forEach((apple) => {
      if (
        apple.top > 300 &&
        apple.left > boyPosition - 30 &&
        apple.left < boyPosition + 30
      ) {
        setScore((prev) => prev + 1);
        setApples((prev) => prev.filter((a) => a.id !== apple.id));
      }
    });
  }, [apples, boyPosition]);

  // 🏁 END GAME LOGIC
  useEffect(() => {
    if (spawnedApples >= MAX_APPLES && apples.length === 0) {
      setGameOver(true);
    }
  }, [spawnedApples, apples]);

  // 🔁 RESET GAME
  const restartGame = () => {
    setBoyPosition(150);
    setApples([]);
    setScore(0);
    setSpawnedApples(0);
    setGameOver(false);
  };

  return (
    <div className="flex flex-col items-center text-white">

      {/* 🎯 HEADER */}
      <h2 className="text-2xl font-bold mb-2">🍎 Apple Runner</h2>

      <div className="flex gap-6 mb-2 text-sm">
        <p>Score: <span className="font-bold">{score}</span></p>
        <p>Progress: {spawnedApples}/{MAX_APPLES}</p>
      </div>

      {/* 📊 PROGRESS BAR */}
      <div className="w-[350px] h-2 bg-gray-700 rounded mb-4 overflow-hidden">
        <div
          className="h-full bg-green-500 transition-all"
          style={{ width: `${(spawnedApples / MAX_APPLES) * 100}%` }}
        />
      </div>

      {/* 🎮 GAME AREA */}
      <div className="relative w-[350px] h-[400px] bg-gradient-to-b from-gray-800 to-black rounded-xl overflow-hidden shadow-lg">

        {/* 🧍 PLAYER */}
        <div
          className="absolute bottom-2 text-4xl transition-all"
          style={{ left: boyPosition }}
        >
          🧍‍♂️
        </div>

        {/* 🍎 APPLES */}
        {apples.map((apple) => (
          <div
            key={apple.id}
            className="absolute text-2xl"
            style={{ top: apple.top, left: apple.left }}
          >
            🍎
          </div>
        ))}

        {/* 🏁 GAME OVER SCREEN */}
        {gameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-90 flex flex-col items-center justify-center text-white">

            <h2 className="text-3xl font-bold mb-4">
              {score >= WIN_SCORE ? "🎉 You Win!" : "😢 You Lost"}
            </h2>

            <p className="mb-2">Final Score: {score}</p>

            <p className="mb-6 text-sm text-gray-400">
              Needed: {WIN_SCORE} to win
            </p>

            {score >= WIN_SCORE ? (
              <button
                onClick={() => navigate("/level2")}
                className="bg-green-500 px-6 py-3 rounded-lg font-semibold hover:scale-110 transition"
              >
                🚀 Next Level
              </button>
            ) : (
              <button
                onClick={restartGame}
                className="bg-white text-purple-700 px-6 py-3 rounded-lg font-semibold hover:scale-110 transition"
              >
                🔁 Try Again
              </button>
            )}
          </div>
        )}
      </div>

      {/* 🎮 CONTROLS */}
      {!gameOver && (
        <p className="mt-4 text-sm text-gray-400">
          Use ← → arrow keys to move
        </p>
      )}
    </div>
  );
}
