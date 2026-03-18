import GameBoard from "../components/GameBoard";

export default function Game() {
  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-900 text-white p-4">
      <h1 className="text-2xl font-bold mb-4">🍎 Apple Runner</h1>
      <GameBoard />
    </div>
  );
}
