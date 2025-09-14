import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import InstallationSection from "@/components/InstallationSection";
import ProductsSection from "@/components/ProductsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <InstallationSection />
      <ProductsSection />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  );
}