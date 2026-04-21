import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Logo from "./Logo";
import Location from "./Location";
import CategoryDropdown from "./CategoryDropdown";
import SearchBar from "./SearchBar";
import LanguageSelect from "./LanguageSelect";
import Account from "./Account";
import Returns from "./Returns";
import Cart from "./Cart";

export function Navbar() {
  const navigate = useNavigate();

  const [location, setLocation] = useState({
    city: "Detecting...",
    pincode: "",
  });

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // 📍 LOCATION (FINAL FIXED)
  useEffect(() => {
  if (!navigator.geolocation) {
    setLocation({
      city: "Geolocation not supported",
      pincode: "",
    });
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
        );

        const data = await res.json();

        setLocation({
          city:
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Unknown",
          pincode: data.address.postcode || "",
        });
      } catch (err) {
        setLocation({
          city: "API error",
          pincode: "",
        });
      }
    },
    (err) => {
      console.log("Location error:", err);

      // IMPORTANT: fallback UI instead of fake message
      setLocation({
        city: "Location blocked",
        pincode: "",
      });
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    }
  );
}, []);

  // 🔍 SEARCH
  const handleSearch = (value) => {
    if (!value.trim()) return;
    navigate(`/search?q=${value}&category=${category}`);
  };

  return (
    <nav className="relative z-50 flex items-center justify-between bg-gray-900 text-white p-3">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-4">
        <Logo />
        <Location location={location} />
      </div>

      {/* CENTER SEARCH */}
      <div className="flex flex-1 mx-4 items-center">

        <CategoryDropdown
          category={category}
          setCategory={setCategory}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
        />

      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-5 z-50">

        <LanguageSelect />

        <Account />
        <Returns />
        <Cart />

      </div>

    </nav>
  );
}