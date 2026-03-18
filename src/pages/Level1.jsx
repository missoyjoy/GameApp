import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Level1() {
  const navigate = useNavigate();
  const BOARD_WIDTH = 350; // width of game board
  const BOY_WIDTH = 40; // approximate width of boy emoji

  const [boyPos, setBoyPos] = useState(150);
  const [apples, setApples] = useState([]);
  const [score, setScore] = useState(0);
  const [spawned, setSpawned] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [action, setAction] = useState("running"); // running / hands
  const MAX_APPLES = 30;
  const WIN_SCORE = 20;

  // Spawn apples
  useEffect(() => {
    if (gameOver || spawned >= MAX_APPLES) return;
    const interval = setInterval(() => {
      setApples(prev => [
        ...prev,
        { id: Date.now(), left: Math.random() * (BOARD_WIDTH - BOY_WIDTH), top: 0 }
      ]);
      setSpawned(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [spawned, gameOver]);

  // Move apples down
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setApples(prev => prev.map(a => ({ ...a, top: a.top + 6 })).filter(a => a.top < 400));
    }, 50);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Collision detection
  useEffect(() => {
    apples.forEach(a => {
      if (a.top > 300 && a.left > boyPos - 30 && a.left < boyPos + 30) {
        setScore(prev => prev + 1);
        setApples(prev => prev.filter(ap => ap.id !== a.id));
        setAction("hands"); // raise hands when collecting apple
        setTimeout(() => setAction("running"), 300);
      }
    });
  }, [apples, boyPos]);

  // Game over
  useEffect(() => {
    if (spawned >= MAX_APPLES && apples.length === 0) setGameOver(true);
  }, [spawned, apples]);

  // Keyboard controls
  useEffect(() => {
    const handleKey = e => {
      if (gameOver) return;
      if (e.code === "ArrowLeft") moveLeft();
      if (e.code === "ArrowRight") moveRight();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gameOver]);

  // Move functions
  const moveLeft = () => setBoyPos(prev => Math.max(prev - 20, 0));
  const moveRight = () => setBoyPos(prev => Math.min(prev + 20, BOARD_WIDTH - BOY_WIDTH));

  const restart = () => {
    setBoyPos(150);
    setApples([]);
    setScore(0);
    setSpawned(0);
    setGameOver(false);
    setAction("running");
  };

  const getEmoji = () => {
    switch (action) {
      case "running":
        return "🏃‍♂️";
      case "hands":
        return "🙌"; // raised hands when collecting apple
      default:
        return "🧍‍♂️";
    }
  };

  return (
    <div className="flex flex-col items-center text-white">
      <h2 className="text-2xl font-bold mb-2">🍎 Apple Runner</h2>
      <p>Score: {score}</p>

      <div className="relative w-[350px] h-[400px] bg-gray-800 rounded-xl overflow-hidden">
        {/* Boy */}
        <div className="absolute bottom-2 text-4xl" style={{ left: boyPos }}>
          {getEmoji()}
        </div>

        {/* Apples */}
        {apples.map(a => (
          <div key={a.id} className="absolute text-2xl" style={{ left: a.left, top: a.top }}>
            🍎
          </div>
        ))}

        {/* Game over */}
        {gameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-90 flex flex-col items-center justify-center">
            <h2 className="text-3xl mb-4">{score >= WIN_SCORE ? "🎉 You Win!" : "😢 You Lost"}</h2>
            {score >= WIN_SCORE ? (
              <button onClick={() => navigate("/level2")} className="bg-green-500 px-6 py-3 rounded-lg">
                Next Level
              </button>
            ) : (
              <button onClick={restart} className="bg-white px-6 py-3 rounded-lg text-purple-700">
                Try Again
              </button>
            )}
          </div>
        )}
      </div>

      {/* Mobile / touch buttons */}
      {!gameOver && (
        <div className="flex gap-4 mt-4">
          <button onClick={moveLeft} onTouchStart={moveLeft} className="bg-blue-500 px-6 py-3 rounded-lg">
            ⬅️
          </button>
          <button onClick={moveRight} onTouchStart={moveRight} className="bg-blue-500 px-6 py-3 rounded-lg">
            ➡️
          </button>
        </div>
      )}
    </div>
  );
}

