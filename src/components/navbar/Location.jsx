import { useState } from "react";

export default function Location({ location }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      className="cursor-pointer leading-tight px-2 py-1 hover:bg-gray-800 rounded"
    >
      <p className="text-xs text-gray-300">Delivering to</p>

      <p className="text-sm font-bold flex items-center gap-1">
        📍 {location.city} {location.pincode}
      </p>

      <p className="text-xs text-blue-400 hover:underline">
        Update location
      </p>
    </div>
  );
}