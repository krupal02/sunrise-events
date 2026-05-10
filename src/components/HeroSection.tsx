
import { Link } from "react-router-dom";
import { ArrowDownCircle } from "lucide-react";
import { Motion } from "@/components/ui/motion";

const HeroSection = () => {
  const scrollToServices = () => {
    const servicesSection = document.getElementById("services");
    servicesSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div
        className="absolute inset-0 bg-cover bg-center z-0 blur-[2px]"
        style={{
          backgroundImage: 'url("/lovable-uploads/cb0ec52d-76c4-43be-9689-eeeff9d00fa2.png")',
        }}
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <Motion
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 drop-shadow-lg">
            Sunrise Events
          </h1>
        </Motion>

        <Motion
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="font-playfair text-white/90 text-xl md:text-2xl max-w-2xl mx-auto mb-10 italic drop-shadow-md">
            Creating magical moments that last a lifetime
          </p>
        </Motion>

        <Motion
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <Link
            to="/booking"
            className="bg-accent hover:bg-accent-hover text-white px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg font-semibold text-lg hover:shadow-xl hover:scale-105 transform"
          >
            Book Now
          </Link>
          <Link
            to="/gallery"
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg font-semibold text-lg border border-white/30 hover:scale-105 transform"
          >
            View Our Work
          </Link>
        </Motion>

        {/* Stats Bar */}
        <Motion
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-center justify-center gap-4 md:gap-8 text-white/80 text-sm md:text-base"
        >
          <span className="font-semibold">500+ Events</span>
          <span className="text-white/40">|</span>
          <span className="font-semibold">10+ Years</span>
          <span className="text-white/40">|</span>
          <span className="font-semibold">⭐ 4.9/5 Rating</span>
        </Motion>
      </div>

      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/80 hover:text-white transition-colors duration-300 animate-bounce"
      >
        <ArrowDownCircle size={32} />
      </button>
    </section>
  );
};

export default HeroSection;
