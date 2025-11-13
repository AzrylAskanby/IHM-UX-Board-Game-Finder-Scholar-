"use client";

import Header from "../components/Header";
import MapSection from "../components/MapSection";
import Footer from "../components/Footer";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[#ecded0] text-[#1a1612]">
            <Header/>
            <MapSection/>
            <Footer/>
        </div>
    );
}