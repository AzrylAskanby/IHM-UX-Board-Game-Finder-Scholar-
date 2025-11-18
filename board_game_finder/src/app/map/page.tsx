"use client";

import Header from "../components/Header";
import MapSection from "../components/MapSection";
import Footer from "../components/Footer";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function MapPage() {

    const params = useSearchParams();
    let selection : boolean[] = [true, true, true, true]; //fstb

    if (params.get('adresse')) {
        console.log("hehe, j'm'en cogne");
    }
    if (params.get('type')) {
        switch (params.get('type')) {
            case 'festival':
                selection = [true, false, false, false];
                break;
            case 'boutique':
                selection = [false, true, false, false];
                break;
            case 'tournoi':
                selection = [false, false, true, false];
                break;
            case 'bar':
                selection = [false, false, false, true];
                break;
        }
    }

    return (
        <div className="min-h-screen bg-[#ecded0] text-[#1a1612]">
            <Header />
            <MapSection
                f={selection[0]}
                s={selection[1]}
                t={selection[2]}
                b={selection[3]}
            />
            <Footer />
        </div>
    );
}