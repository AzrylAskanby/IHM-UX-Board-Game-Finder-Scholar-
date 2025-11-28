"use client";

import Image from "next/image";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";
import SearchBar from "./components/SearchBar";
import { useRouter } from "next/navigation";

export default function HomePage() {
    const router = useRouter();

    // Recherche par adresse → redirection vers la map
    const handleSearch = (value: string) => {
        if (!value) return;
        router.push(`/map?adresse=${encodeURIComponent(value)}`);
    };

    return (
        <div className="flex flex-col min-h-screen bg-[#f3e9dd]">
            {/* SECTION HERO */}
            <section className="relative w-full h-[100vh]">
                <Image
                    src="/images/home-banner.png"
                    alt="Board Game Finder background"
                    fill
                    className="object-cover brightness-75"
                    priority
                />

                <div className="absolute top-0 left-0 w-full z-20">
                    <Header />
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-10 px-4 gap-10">
                    <h1 className="font-inter font-semibold text-[64px] leading-[120%] drop-shadow-[0_5px_14.8px_rgba(0,0,0,0.41)]">
                        Où jouer à Rennes
                    </h1>

                    <p className="font-inter font-normal text-[24px] leading-[150%] drop-shadow-[0_5px_14.8px_rgba(0,0,0,0.41)]">
                        Vous voulez trouver des jeux ou des lieux où jouer ?<br />
                        Vous êtes au bon endroit !
                    </p>

                    {/* BOUTON SCROLL VERS SECTION */}
                    <Button
                        label="Commencer ma recherche"
                        onClick={() => {
                            document.getElementById("autour-section")?.scrollIntoView({
                                behavior: "smooth",
                            });
                        }}
                    />
                </div>
            </section>

            {/* SECTION CONTENU PRINCIPAL */}
            <section
                id="autour-section"
                className="flex flex-col gap-20 py-24 px-10 sm:px-20 bg-[#f3e9dd] text-black"
            >
                {/* Bloc 1 : Autour de vous */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 items-center min-h-[400px]">
                    {/* Texte + bouton */}
                    <div className="flex items-center justify-center h-full">
                        <div className="flex flex-col items-center text-center w-full max-w-xl">
                            <h2 className="text-5xl font-semibold mb-4 leading-tight">
                                Autour de vous
                            </h2>

                            <p className="text-gray-600 text-[20px] mb-6">
                                Cherchez où jouer au plus proche de votre position actuelle
                            </p>

                            {/* 👉 REDIRECTION VERS /map */}
                            <Button
                                label="Autour de moi"
                                onClick={() => router.push("/map")}
                            />
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative w-full h-[250px] sm:h-[320px] rounded-lg overflow-hidden shadow-md">
                        <Image
                            src="/images/pions.png"
                            alt="Autour de vous"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Bloc 2 : Recherche par adresse */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 items-center min-h-[400px]">
                    {/* Image */}
                    <div className="relative w-full h-[250px] sm:h-[320px] rounded-lg overflow-hidden shadow-md order-2 sm:order-1">
                        <Image
                            src="/images/dominos.png"
                            alt="Recherche par adresse"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Texte + barre de recherche */}
                    <div className="order-1 sm:order-2 flex items-center justify-center h-full">
                        <div className="flex flex-col items-center text-center w-full max-w-xl">
                            <h2 className="text-5xl font-semibold mb-4 leading-tight">
                                Recherche par Adresse
                            </h2>

                            <p className="text-gray-600 text-[20px] mb-6">
                                Entrez une adresse pour trouver où jouer à proximité
                            </p>

                            {/* 👉 Recherche + redirection */}
                            <SearchBar onSearch={handleSearch} errorMessage="Remplissez ce champ avant de faire une recherche par adresse."/>
                        </div>
                    </div>
                </div>

                {/* Bloc 3 : Catégorie particulière */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 items-center min_h-[400px]">
                    {/* Texte + boutons */}
                    <div className="flex items-center justify-center h-full">
                        <div className="flex flex-col items-center text-center w-full max-w-xl">
                            <h2 className="text-5xl font-semibold mb-4 leading-tight">
                                Catégorie particulière
                            </h2>

                            <p className="text-gray-600 text-[20px] mb-8">
                                Vous recherchez plutôt :
                            </p>

                            {/* Grille 2x2 */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 w-full max-w-md">
                                <Button label="Un festival" onClick={() => router.push("/map?type=festival")} />
                                <Button label="Une boutique" onClick={() => router.push("/map?type=boutique")} />
                                <Button label="Un tournoi" onClick={() => router.push("/map?type=tournoi")} />
                                <Button label="Un bar à jeux" onClick={() => router.push("/map?type=bar")} />
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative w-full h-[250px] sm:h-[320px] rounded-lg overflow-hidden shadow-md">
                        <Image
                            src="/images/cartes.png"
                            alt="Catégories"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
