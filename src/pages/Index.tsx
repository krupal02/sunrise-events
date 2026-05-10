
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PhotoCarousel from "@/components/PhotoCarousel";
import WhyChooseUs from "@/components/WhyChooseUs";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <PhotoCarousel />
      <WhyChooseUs />
    </main>
  );
};

export default Index;
