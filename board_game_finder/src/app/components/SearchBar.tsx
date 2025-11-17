"use client";

import { Search } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  onSearch?: (value: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (onSearch) onSearch(value);
  };

  return (
    <div className="flex w-full max-w-2xl items-stretch">
      {/* Champ de recherche */}
      <div className="relative flex-grow bg-[#f9f3e7] border-b-[2px] border-black rounded-t-[8px] shadow-sm">
        {/* Label interne */}
        <label className="absolute top-1 left-3 text-[12px] text-gray-600 select-none">
          adresse
        </label>

        {/* Input */}
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Où voulez-vous jouer ?"
          autoComplete="off"
          data-dashlane="disabled"
          className="w-full pt-5 pb-3 px-3 bg-transparent text-[18px] text-gray-800 focus:outline-none"
        />
      </div>

      {/* Bouton recherche */}
      <button
        onClick={handleSubmit}
        className="bg-black text-white px-5 flex items-center justify-center rounded-tr-[8px] hover:bg-gray-800 transition-all"
      >
        <Search size={22} />
      </button>
    </div>
  );
}
