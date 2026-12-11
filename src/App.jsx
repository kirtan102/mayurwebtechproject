import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import HeroSection from "./pages/HeroSection";
import PropertyCategory from "./pages/PropertyCategory";
import FeaturedProperty from "./pages/FeaturedProperty";
import FAQSection from "./pages/FAQSection";
import ExploreCities from "./pages/ExploreCities";
import AllPropertySection from "./pages/AllPropertySection";
import PartnerDeveloperSection from "./pages/PartnerDeveloperSection";
import Footer from "./components/Footer";

const App = () => {
    return (
        <>
            <header>
                <Topbar />
                <Navbar />
            </header>

            <main>
                <HeroSection />
                <PropertyCategory />
                <FeaturedProperty />
                <FAQSection />
                <ExploreCities />
                <AllPropertySection />
                <PartnerDeveloperSection />
            </main>

            <Footer />
        </>
    );
};

export default App;