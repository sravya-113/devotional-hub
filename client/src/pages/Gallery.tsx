import { motion } from "framer-motion";
import { PageHeader } from "@/components/ui/PageHeader";

const IMAGES = [
  "https://www.harekrishnavizag.org/assets/img/slider3c.jpg",
  "https://images.unsplash.com/photo-1589115745163-1d0172db776b?auto=format&fit=crop&q=80&w=800",
  "https://www.harekrishnavizag.org/assets/img/slider8c.jpg",
  "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800",
  "https://www.harekrishnavizag.org/assets/img/slider11c.jpg",
  "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800",
  "https://www.harekrishnavizag.org/assets/img/slider6c.jpg",
  "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800",
  "https://media.istockphoto.com/id/2047574995/photo/festive-season-delights-traditional-cuisine.jpg?s=612x612&w=0&k=20&c=pxrn6BxN5YJ0lUw60wxuK624YHRooKo-3qzeIOmQjXY=",
];

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <PageHeader 
        title="Gallery" 
        subtitle="A visual journey of our culinary devotion."
        imageUrl="https://www.harekrishnavizag.org/assets/img/slider3c.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {IMAGES.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="relative overflow-hidden rounded-2xl break-inside-avoid group cursor-pointer"
            >
              <img 
                src={src} 
                alt={`Gallery image ${idx + 1}`} 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <span className="text-white font-display text-xl font-bold tracking-wider drop-shadow-md">
                  Govinda's
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
