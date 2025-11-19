import Header from "./components/header/Header";
import Hero from "./components/hero-section/Hero";
import ThreeBackground from "./components/ThreeBackground";
import Footer from "./components/footer/Footer";

export default function App() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-[#050510]">
      <div className="absolute inset-0 z-0">
        <ThreeBackground />
      </div>

      <div className="relative z-10">
        <Header />
        <Hero />
        <Footer />
      </div>
    </div>
  );
}
