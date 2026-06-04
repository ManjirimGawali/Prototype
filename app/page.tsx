import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";
import { CartDrawer } from "../components/cart/cart-drawer";
import { HeroSection } from "../components/sections/hero";
import { StatsSection } from "../components/sections/stats";
import { FeaturedSection } from "../components/sections/featured";
import { SignatureDishesSection } from "../components/sections/signature-dishes";
import { MenuSection } from "../components/sections/menu-section";
import { GallerySection } from "../components/sections/gallery";
import { TestimonialsSection } from "../components/sections/testimonials";
import { AboutSection } from "../components/sections/about";
import { ContactSection } from "../components/sections/contact";
import { ReservationsSection } from "../components/sections/reservation";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0B0B] overflow-x-hidden">
      <Navbar />
      <CartDrawer />
      <HeroSection />
      
      <StatsSection />
      <div className="h-10 lg:h-10" />
      <FeaturedSection />
      <div className="h-10 lg:h-10" />
      <SignatureDishesSection />
      
      <MenuSection />
      <div className="h-10 lg:h-10" />
      <GallerySection />
      <div className="h-10 lg:h-10" />
      <TestimonialsSection />
      <div className="h-10 lg:h-10" />
      <AboutSection />
      <div className="h-10 lg:h-10" />
      <ContactSection />
      <div className="h-10 lg:h-10" />
      <ReservationsSection />
      <div className="h-10 lg:h-10" />
      <Footer />
    </main>
  );
}
