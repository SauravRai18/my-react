import { useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/login")}
      className="text-left leading-tight cursor-pointer hover:opacity-80 relative z-50 pointer-events-auto"
    >
      <p className="text-xs">Hello, sign in</p>
      <p className="text-sm font-bold">Account & Lists</p>
    </button>
  );
}