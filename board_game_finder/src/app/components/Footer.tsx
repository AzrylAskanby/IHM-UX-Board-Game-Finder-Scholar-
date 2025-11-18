"use client";

import Link from "next/link";
import { Facebook, Linkedin, Instagram } from "lucide-react";

import { useRouter } from "next/navigation";

export default function Footer() {
    const router = useRouter();
    return (
        <footer className="mt-16 flex flex-col sm:flex-row items-center justify-between px-6 py-8 lg:px-12 gap-6 text-[#1a1612]">

            {/* Icônes sociales */}
            <div className="flex gap-4">
                <Link
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                >
                    <Facebook className="h-8 w-8" />
                </Link>

                <Link
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                >
                    <Linkedin className="h-8 w-8" />
                </Link>

                <Link
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition-opacity"
                >
                    <Instagram className="h-8 w-8" />
                </Link>
            </div>

            {/* Navigation : BOUTONS STYLE HEADER */}
            <nav className="flex gap-3">

                <button onClick={() => router.push("/")}
                        className="bg-transparent border-[#171717] hover:bg-[#c4b4a0] px-3 py-2 rounded-md text-sm font-medium">
                    Accueil
                </button>
                <button onClick={() => router.push("/map")}
                        className="bg-transparent border-[#171717] hover:bg-[#c4b4a0] px-3 py-2 rounded-md text-sm font-medium">
                    Carte
                </button>
                <button onClick={() => router.push("/about")}
                        className="bg-transparent border-[#171717] hover:bg-[#c4b4a0] px-3 py-2 rounded-md text-sm font-medium">
                    A propos
                </button>

            </nav>

        </footer>
    );
}
