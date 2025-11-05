import Header from "../components/Header";
import Map from "../components/Map";
import Footer from "../components/Footer";

export default function HomePage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <Header/>
            {/* Filter to add */}
            <Map/>
            <Footer/>
        </div>
    );
}