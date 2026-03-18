import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Level2() {
  const navigate = useNavigate();
  const BOARD_WIDTH = 350;
  const BOY_WIDTH = 40;

  const [playerX, setPlayerX] = useState(150);
  const [ballX, setBallX] = useState(150); // Ball starts ahead of boy
  const [ballY, setBallY] = useState(50);
  const [ballKicked, setBallKicked] = useState(false);
  const [score, setScore] = useState(0);
  const [action, setAction] = useState("running");
  const [goalkeeperX, setGoalkeeperX] = useState(125);
  const [gameOver, setGameOver] = useState(false);
  const MAX_GOALS = 5;

  // Controls
  const moveLeft = () => {
    if (gameOver) return;
    setPlayerX(prev => {
      const next = Math.max(prev - 20, 0);
      if (!ballKicked) setBallX(next + 20); // keep ball ahead of boy
      return next;
    });
  };

  const moveRight = () => {
    if (gameOver) return;
    setPlayerX(prev => {
      const next = Math.min(prev + 20, BOARD_WIDTH - BOY_WIDTH);
      if (!ballKicked) setBallX(next + 20); // keep ball ahead of boy
      return next;
    });
  };

  const kickBall = () => {
    if (ballKicked || gameOver) return;
    setBallKicked(true);
    setAction("kicking");
    setBallY(50);
    setTimeout(() => setAction("running"), 300);
  };

  // Keyboard events
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === "ArrowLeft") moveLeft();
      if (e.code === "ArrowRight") moveRight();
      if (e.code === "Space") kickBall();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [ballKicked, gameOver]);

  // Ball movement after kick
  useEffect(() => {
    if (!ballKicked) return;
    const interval = setInterval(() => {
      setBallY(prev => {
        const next = prev + 10;
        if (next >= 150) {
          // Check goal
          const ballInGoal = ballX > 125 && ballX < 225;
          if (ballInGoal) setScore(prev => prev + 1);

          setBallKicked(false);
          setBallX(playerX + 20); // reset ball ahead of boy
          setBallY(50);
          return 50;
        }
        return next;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [ballKicked, ballX, playerX]);

  // Goalkeeper random movement
  useEffect(() => {
    const interval = setInterval(() => {
      if (gameOver) return;
      setGoalkeeperX(prev => {
        let next = prev + (Math.random() > 0.5 ? 10 : -10);
        if (next < 0) next = 0;
        if (next > BOARD_WIDTH - 40) next = BOARD_WIDTH - 40;
        return next;
      });
    }, 500);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Game over
  useEffect(() => {
    if (score >= MAX_GOALS) setGameOver(true);
  }, [score]);

  const restart = () => {
    setPlayerX(150);
    setBallX(150);
    setBallY(50);
    setBallKicked(false);
    setScore(0);
    setAction("running");
    setGameOver(false);
  };

  const getEmoji = () => {
    switch (action) {
      case "running":
        return "🏃‍♂️";
      case "kicking":
        return "🤾‍♂️";
      default:
        return "🏃‍♂️";
    }
  };

  return (
    <div className="flex flex-col items-center text-white">
      <h2 className="text-2xl font-bold mb-2">⚽ Football Match</h2>
      <p>Goals Scored: {score}</p>

      <div className="relative w-[350px] h-[250px] bg-green-700 rounded-lg overflow-hidden border-2 border-white">
        {/* Goal */}
        <div className="absolute top-0 left-[125px] w-[100px] h-10 border-2 border-yellow-300 flex justify-center items-center text-yellow-300 font-bold">
          GOAL
        </div>

        {/* Goalkeeper */}
        <div className="absolute top-10 text-2xl" style={{ left: goalkeeperX }}>🧤</div>

        {/* Ball */}
        <div className="absolute text-2xl" style={{ left: ballX, bottom: 10 + ballY }}>⚽</div>

        {/* Player */}
        <div className="absolute bottom-10 text-4xl" style={{ left: playerX }}>
          {getEmoji()}
        </div>

        {/* Game over */}
        {gameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center">
            <h2 className="text-3xl mb-4">🎉 You Scored {score} Goals!</h2>
            <button onClick={() => navigate("/level3")} className="bg-green-500 px-6 py-3 rounded-lg mb-2">Next Level</button>
            <button onClick={restart} className="bg-white text-black px-6 py-3 rounded-lg">Restart</button>
          </div>
        )}
      </div>

      {/* Controls */}
      {!gameOver && (
        <div className="flex gap-4 mt-4">
          <button onClick={moveLeft} onTouchStart={moveLeft} className="bg-blue-500 px-6 py-3 rounded-lg">⬅️</button>
          <button onClick={moveRight} onTouchStart={moveRight} className="bg-blue-500 px-6 py-3 rounded-lg">➡️</button>
          <button onClick={kickBall} onTouchStart={kickBall} className="bg-green-500 px-6 py-3 rounded-lg">⚽ Kick</button>
        </div>
      )}
    </div>
  );
}


