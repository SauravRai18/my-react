import { useEffect, useState, useRef } from "react";

export default function CategoryDropdown({ category, setCategory }) {
  const [width, setWidth] = useState(80);
  const spanRef = useRef(null);

  useEffect(() => {
    if (spanRef.current) {
      setWidth(spanRef.current.offsetWidth + 40); // padding buffer
    }
  }, [category]);

  return (
    <div className="relative">

      {/* hidden span to measure text width */}
      <span
        ref={spanRef}
        className="absolute invisible whitespace-nowrap px-2 py-2 text-sm"
      >
        {category}
      </span>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ width: `${width}px` }}
        className="bg-gray-200 text-black px-2 py-2 rounded-l-md outline-none transition-all duration-200"
      >
        <option>All</option>
        <option>Electronics</option>
        <option>Computers & Accessories</option>
        <option>Mobile Phones</option>
        <option>TV & Home Entertainment</option>
        <option>Appliances</option>
        <option>Home & Furniture</option>
        <option>Men's Fashion</option>
        <option>Women's Fashion</option>
        <option>Books</option>
        <option>Sports & Fitness</option>
        <option>Toys & Games</option>
        <option>Grocery</option>
      </select>

    </div>
  );
}