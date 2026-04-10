import CursorAndProgress from "./components/CursorAndProgress";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import MenuSection from "./components/MenuSection";
import DrinkShowcase from "./components/DrinkShowcase";
import GallerySection from "./components/GallerySection";
import Testimonials from "./components/Testimonials";
import VisitSection from "./components/VisitSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <CursorAndProgress />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <DrinkShowcase />
        <GallerySection />
        <Testimonials />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
