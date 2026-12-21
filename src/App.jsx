import { useState } from "react";
import { AboutSection } from "./components/AboutSection.jsx";
import { Footer } from "./components/Footer.jsx";
import { OrderIndicator } from "./components/OrderIndicator.jsx";
import { menuKopi } from "./data/kopi.js";
import { HeroSection } from "./components/HeroSection.jsx";
import { ProductsSection } from "./components/ProductsSection.jsx";
import { Navbar } from "./components/Navbar.jsx";

function App() {
  const [totalPesanan, setTotalPesanan] = useState(0);

  function pesanKopi(kopi) {
    if (!kopi.tersedia) {
      alert(`Maaf, ${kopi.nama} saat ini tidak tersedia.`);
      return;
    }

    setTotalPesanan((total) => total + 1);
  }

  return (
    <div className="min-h-screen bg-amber-50 text-amber-950">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection onOrder={pesanKopi} products={menuKopi} />
      </main>

      <Footer />
      <OrderIndicator total={totalPesanan} />
    </div>
  );
}

export default App;
