import Header from "../components/Header";
import Map from "../components/MapSection";
import Footer from "../components/Footer";

export default function AboutPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <Header/>
            <h1 className="text-4xl font-bold mb-4">About Board Game Finder</h1>
            {/* Presentation Title 
            Description of the project            Image insertion
            Team members          
            */}
            <Footer/>
        </div>
    );
}