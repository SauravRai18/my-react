import { useNavigate } from "react-router-dom";

export default function Returns() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/orders")}
      className="text-left leading-tight cursor-pointer hover:opacity-80 relative z-50 pointer-events-auto"
    >
      <p className="text-xs">Returns</p>
      <p className="text-sm font-bold">& Orders</p>
    </button>
  );
}