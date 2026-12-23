import { AboutSection } from "./components/AboutSection.jsx";
import { Footer } from "./components/Footer.jsx";
import { HeroSection } from "./components/HeroSection.jsx";
import { ProductsSection } from "./components/ProductsSection.jsx";
import { Navbar } from "./components/Navbar.jsx";

function App() {
  return (
    <div className="min-h-screen bg-amber-50 text-amber-950">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection/>
      </main>

      <Footer />
    </div>
  );
}

export default App;
