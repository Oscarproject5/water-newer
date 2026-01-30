import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import InstallationSection from "@/components/InstallationSection";
import ProductsSection from "@/components/ProductsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingPhone from "@/components/FloatingPhone";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <FloatingPhone />
      <section id="home">
        <HeroSection />
      </section>
      <section id="installation">
        <InstallationSection />
      </section>
      <section id="products">
        <ProductsSection />
      </section>
      <section id="about">
        <WhyChooseUs />
      </section>
      <section id="process">
        <HowItWorks />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
      <Footer />
    </main>
  );
}