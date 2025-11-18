"use client";

import { Search } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
    onSearch?: (value: string) => void;
    errorMessage?: string; // <-- message d’erreur optionnel
}

export default function SearchBar({ onSearch, errorMessage }: SearchBarProps) {
    const [value, setValue] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = () => {
        if (!value.trim()) {
            // champ vide → afficher l’erreur
            setError(errorMessage || "Veuillez remplir ce champ.");
            return;
        }

        // champ OK → clear l’erreur + chercher
        setError("");
        onSearch?.(value.trim());
    };

    return (
        <div className="flex flex-col w-full max-w-2xl">
            <div className="flex items-stretch">
                {/* Champ de recherche */}
                <div className="relative flex-grow bg-[#f9f3e7] border-b-[2px] border-black rounded-t-[8px] shadow-sm">
                    <label className="absolute top-1 left-3 text-[12px] text-gray-600 select-none">
                        adresse
                    </label>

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

            {/* Message d’erreur */}
            {error && (
                <p className="text-red-600 text-sm mt-2 ml-1">
                    {error}
                </p>
            )}
        </div>
    );
}
