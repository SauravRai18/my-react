import { useState } from "react";

export default function LanguageSelect() {
  const languages = [
    { code: "IN", flag: "https://flagcdn.com/w40/in.png" },
    { code: "EN", flag: "https://flagcdn.com/w40/us.png" },
    { code: "FR", flag: "https://flagcdn.com/w40/fr.png" },
  ];

  const [selected, setSelected] = useState(languages[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 cursor-pointer"
      >
        <img src={selected.flag} className="w-5 h-4" />
        <span>{selected.code}</span>
      </div>

      {open && (
        <div className="absolute top-10 left-0 bg-gray-900 border border-gray-700 rounded-md z-50 w-max shadow-lg">
          {languages.map((l, i) => (
            <div
              key={i}
              onClick={() => {
                setSelected(l);
                setOpen(false);
              }}
              className="flex items-center gap-2 px-2 py-2 hover:bg-gray-700 cursor-pointer whitespace-nowrap"
            >
              <img src={l.flag} className="w-4 h-3 flex-shrink-0" />
              <span className="text-sm">{l.code}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
