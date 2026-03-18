import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-white/10 backdrop-blur-md text-white flex justify-between items-center px-6 py-4 fixed w-full top-0 z-50">

      <Link to="/" className="text-xl font-bold">
        🎮 Apple Runner
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-gray-200">
          Home
        </Link>

        <button
          onClick={() => navigate("/game")}
          className="bg-white text-purple-700 px-4 py-2 rounded-lg font-semibold hover:scale-110 transition"
        >
          Play
        </button>
      </div>
    </nav>
  );
}
