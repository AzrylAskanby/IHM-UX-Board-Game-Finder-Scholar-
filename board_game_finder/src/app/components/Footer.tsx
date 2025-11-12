import Link from "next/link";
import { Facebook, Linkedin, Youtube, Instagram } from "lucide-react";

export default function Footer(){
    return(
            <footer className="mt-16 flex items-center justify-between px-6 py-8 lg:px-12">
                <div className="flex gap-4">
                    <Link
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1a1612] hover:opacity-70 transition-opacity"
                    >
                        <Facebook className="h-8 w-8" />
                    </Link>
                    <Link
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1a1612] hover:opacity-70 transition-opacity"
                    >
                        <Linkedin className="h-8 w-8" />
                    </Link>
                    <Link
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1a1612] hover:opacity-70 transition-opacity"
                    >
                        <Instagram className="h-8 w-8" />
                    </Link>
                </div>
                <nav className="flex gap-6">
                    <Link href="/" className="hover:underline">
                        Accueil
                    </Link>
                    <Link href="/carte" className="hover:underline">
                        Carte
                    </Link>
                    <Link href="/about" className="hover:underline">
                        À propos
                    </Link>
                </nav>
            </footer>
        //Remember to make it responsive to screen sizes !!
        // icons with social media links
        // Button towards map
        // Button towards home page
        // Button towards about page
    )
}