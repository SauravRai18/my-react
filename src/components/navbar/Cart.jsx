import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/cart")}
      className="flex items-end gap-1 cursor-pointer hover:opacity-80 relative z-50 pointer-events-auto"
    >
      <span className="text-2xl">🛒</span>
      <p className="text-sm font-bold">Cart</p>

      <span className="absolute -top-2 left-4 bg-yellow-400 text-black text-xs px-1 rounded-full">
        0
      </span>
    </button>
  );
}