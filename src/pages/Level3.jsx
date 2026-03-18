import { useState, useEffect } from "react";

export default function Level3() {
  const BOARD_SIZE = 10;
  const INITIAL_SNAKE = [[5, 5]];
  const INITIAL_DIRECTION = [0, 1]; // moving right
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState([Math.floor(Math.random()*BOARD_SIZE), Math.floor(Math.random()*BOARD_SIZE)]);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e) => {
      if (gameOver) return;
      switch(e.code){
        case "ArrowUp": setDirection([-1,0]); break;
        case "ArrowDown": setDirection([1,0]); break;
        case "ArrowLeft": setDirection([0,-1]); break;
        case "ArrowRight": setDirection([0,1]); break;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gameOver]);

  // Touch controls
  const moveUp = () => setDirection([-1,0]);
  const moveDown = () => setDirection([1,0]);
  const moveLeft = () => setDirection([0,-1]);
  const moveRight = () => setDirection([0,1]);

  // Game loop
  useEffect(() => {
    if(gameOver) return;
    const interval = setInterval(() => {
      setSnake(prev => {
        const head = [prev[0][0]+direction[0], prev[0][1]+direction[1]];

        // Collision
        if(head[0]<0||head[0]>=BOARD_SIZE||head[1]<0||head[1]>=BOARD_SIZE||prev.some(p=>p[0]===head[0]&&p[1]===head[1])){
          setGameOver(true);
          return prev;
        }

        let newSnake = [head, ...prev];

        // Eat food
        if(head[0]===food[0] && head[1]===food[1]){
          setScore(prevScore=>prevScore+1);
          setFood([Math.floor(Math.random()*BOARD_SIZE), Math.floor(Math.random()*BOARD_SIZE)]);
        } else {
          newSnake.pop();
        }

        return newSnake;
      })
    }, 300);
    return () => clearInterval(interval);
  }, [snake, direction, food, gameOver]);

  const restart = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood([Math.floor(Math.random()*BOARD_SIZE), Math.floor(Math.random()*BOARD_SIZE)]);
    setGameOver(false);
    setScore(0);
  }

  return (
    <div className="flex flex-col items-center text-white">
      <h2 className="text-2xl font-bold mb-2">🐍 Snake</h2>
      <p>Score: {score}</p>
      <div className="grid grid-cols-10 grid-rows-10 gap-0 w-[300px] h-[300px] bg-gray-800">
        {Array.from({length: BOARD_SIZE*BOARD_SIZE}, (_, i)=>{
          const x = Math.floor(i/BOARD_SIZE), y=i%BOARD_SIZE;
          const isSnake = snake.some(p=>p[0]===x && p[1]===y);
          const isFood = food[0]===x && food[1]===y;
          return <div key={i} className={`border border-gray-700 ${isSnake?'bg-green-400':isFood?'bg-red-500':''}`}></div>
        })}
      </div>

      {/* Touch Buttons */}
      <div className="grid grid-cols-3 gap-2 mt-4">
        <div></div>
        <button onTouchStart={moveUp} onClick={moveUp} className="bg-blue-500 px-4 py-2 rounded-lg">⬆️</button>
        <div></div>
        <button onTouchStart={moveLeft} onClick={moveLeft} className="bg-blue-500 px-4 py-2 rounded-lg">⬅️</button>
        <div></div>
        <button onTouchStart={moveRight} onClick={moveRight} className="bg-blue-500 px-4 py-2 rounded-lg">➡️</button>
        <div></div>
        <button onTouchStart={moveDown} onClick={moveDown} className="bg-blue-500 px-4 py-2 rounded-lg">⬇️</button>
        <div></div>
      </div>

      {gameOver && (
        <div className="mt-4">
          <h2 className="text-xl mb-2">Game Over 😢</h2>
          <button onClick={restart} className="bg-white text-black px-4 py-2 rounded-lg">Restart</button>
        </div>
      )}
    </div>
  );
}
