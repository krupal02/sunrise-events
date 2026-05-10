
import { useState } from 'react';
import { Motion, Presence } from '@/components/ui/motion';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';


interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop", alt: "Elegant wedding ceremony setup", category: "Weddings" },
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop", alt: "Wedding floral arrangements", category: "Weddings" },
  { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&auto=format&fit=crop", alt: "Wedding couple celebration", category: "Weddings" },
  { src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=800&auto=format&fit=crop", alt: "Grand reception hall", category: "Receptions" },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&auto=format&fit=crop", alt: "Reception table settings", category: "Receptions" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&auto=format&fit=crop", alt: "Outdoor reception party", category: "Receptions" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop", alt: "Corporate conference stage", category: "Corporate" },
  { src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&auto=format&fit=crop", alt: "Team building event", category: "Corporate" },
  { src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&auto=format&fit=crop", alt: "Corporate gala dinner", category: "Corporate" },
  { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop", alt: "Traditional ceremony", category: "Cultural" },
  { src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop", alt: "Colorful cultural festival", category: "Cultural" },
  { src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=800&auto=format&fit=crop", alt: "Heritage celebration", category: "Cultural" },
];

const categories = ["All", "Weddings", "Receptions", "Corporate", "Cultural"];

const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filteredImages = activeCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <Motion
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Our Portfolio</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Event Gallery</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Browse our portfolio of stunning events — each one a testament to our passion for perfection
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-accent text-white shadow-md"
                  : "bg-secondary text-foreground/70 hover:bg-accent/10 hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Presence>
            {filteredImages.map((image, index) => (
              <Motion
                key={image.src}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative overflow-hidden rounded-xl shadow-md aspect-[4/3]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                    <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white font-semibold text-sm">{image.alt}</p>
                      <span className="text-white/70 text-xs">{image.category}</span>
                    </div>
                  </div>
                </div>
              </Motion>
            ))}
          </Presence>
        </div>

        {/* Lightbox */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-3xl p-2 bg-black/95 border-0">
            <DialogTitle className="sr-only">{selectedImage?.alt}</DialogTitle>
            {selectedImage && (
              <img
                src={selectedImage.src.replace('w=800', 'w=1200')}
                alt={selectedImage.alt}
                className="w-full h-auto rounded-lg"
              />
            )}
          </DialogContent>
        </Dialog>
      </Motion>
    </main>
  );
};

export default GalleryPage;
