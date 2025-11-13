"use client";

import Header from "../components/Header";
import MapSection from "../components/MapSection";
import Footer from "../components/Footer";

export default function HomePage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <Header/>
            <MapSection/>
            <Footer/>
        </div>
    );
}