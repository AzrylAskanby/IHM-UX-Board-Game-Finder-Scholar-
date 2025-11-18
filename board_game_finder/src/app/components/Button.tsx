"use client";

interface ButtonProps {
    label: string;
    onClick: () => void;
}

export default function Button({ label, onClick }: ButtonProps) {
    return (
        <button
            onClick={onClick}
            className="
        bg-black text-[#f3e9dd] text-[24px] font-normal
        px-8 py-3 rounded-xl
        cursor-pointer
        hover:bg-gray-800
        hover:scale-105
        hover:shadow-lg
        transition-all duration-200
        drop-shadow-[0_5px_14.8px_rgba(0,0,0,0.30)]
      "
        >
            {label}
        </button>
    );
}
