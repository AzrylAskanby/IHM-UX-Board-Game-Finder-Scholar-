"use client";
import Image from "next/image";
import HomePage from "./pages/HomePage";
import MapPage from "./pages/MapPage";
import AboutPage from "./pages/AboutPage";

export default function Home() {
  return (
    <div>
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <HomePage/>
        <MapPage/>
        <AboutPage/>
      </main>
    </div>
  );
}
