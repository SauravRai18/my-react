import { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";

export default function SearchBar({ search, setSearch, handleSearch }) {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!search.trim()) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        const filtered = data
          .filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => item.title);

        setSuggestions(filtered.slice(0, 6));
      } catch (err) {
        console.log(err);
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [search]);

  return (
    <div className="relative flex flex-1 z-40">

      {/* INPUT */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 px-3 py-2 bg-white text-black outline-none"
        placeholder="Search products..."
      />

      {/* BUTTON (FIXED CLICK ISSUE) */}
      <button
        type="button"
        onClick={() => handleSearch(search)}
        className="bg-yellow-400 px-4 py-2 flex items-center justify-center shrink-0 cursor-pointer z-50"
      >
        <IoSearch className="text-black text-xl" />
      </button>

      {/* SUGGESTIONS */}
      {suggestions.length > 0 && (
        <ul className="absolute top-12 left-0 w-full bg-white text-black z-40 max-h-60 overflow-y-auto shadow-lg">

          {suggestions.map((s, i) => (
            <li
              key={i}
              onClick={() => handleSearch(s)}
              className="p-2 hover:bg-gray-200 cursor-pointer"
            >
              🔍 {s}
            </li>
          ))}

        </ul>
      )}

    </div>
  );
}