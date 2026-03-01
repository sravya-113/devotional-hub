import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Leaf, ShieldCheck, HeartHandshake, Utensils, Star, ArrowRight } from "lucide-react";

const HERO_IMAGES = [
  "https://www.harekrishnavizag.org/assets/img/slider3c.jpg",
  "https://www.harekrishnavizag.org/assets/img/slider8c.jpg",
  "https://www.harekrishnavizag.org/assets/img/slider11c.jpg",
  "https://www.harekrishnavizag.org/assets/img/slider6c.jpg",
];

const FEATURES = [
  { icon: ShieldCheck, title: "100% Pure Veg", desc: "Strictly vegetarian ingredients without onion and garlic." },
  { icon: HeartHandshake, title: "Prepared as Prasadam", desc: "Cooked with devotion and offered to the Lord first." },
  { icon: Utensils, title: "Hygienic & Traditional", desc: "Maintained with the highest standards of temple cleanliness." },
  { icon: Star, title: "Devotional Atmosphere", desc: "Infusing your events with a calm, spiritual aura." },
];

export default function Home() {
  const [emblaRef] = useEmblaCarousel({ loop: true, duration: 40 }, [Autoplay({ delay: 5000 })]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0" ref={emblaRef}>
          <div className="flex h-full">
            {HERO_IMAGES.map((src, idx) => (
              <div key={idx} className="relative flex-[0_0_100%] h-full">
                <img src={src} alt={`Hero ${idx + 1}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-6">
              <Leaf className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium tracking-wider uppercase">Food That Nourishes Body & Soul</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Pure Vegetarian Catering with <span className="text-primary">Devotion</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed font-light">
              Elevate your special occasions with spiritually enriching Prasadam. 
              Prepared with love, offered to Krishna, and served to your guests with utmost care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/services" className="px-8 py-4 bg-primary text-white text-center font-medium rounded-full shadow-lg shadow-primary/30 hover:bg-primary/90 hover:-translate-y-1 transition-all duration-300">
                View Our Menu
              </Link>
              <Link href="/contact" className="px-8 py-4 bg-white text-foreground text-center font-medium rounded-full shadow-lg hover:bg-white/90 hover:-translate-y-1 transition-all duration-300">
                Book for Event
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* home page about preview prasadam offering */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1200" 
                  alt="Traditional Indian Food" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 glass rounded-2xl p-8 max-w-xs hidden md:block">
                <p className="font-display text-2xl text-primary mb-2">15+ Years</p>
                <p className="text-muted-foreground">Of serving spiritually blessed food to thousands of satisfied guests.</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                Food that nourishes the <span className="text-gradient">Soul</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                At Hare Krishna Movement Visakhapatnam, we believe that food is not just about physical nourishment. When prepared with devotion and offered to the Supreme Lord, it transforms into 'Prasadam' — food that purifies the heart and uplifts the consciousness.
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Whether it's a grand wedding, a corporate event, or an intimate housewarming, our catering service ensures your guests receive the highest quality satvik food, prepared in a pristine temple environment without onion and garlic.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all duration-300 group">
                Read our story <ArrowRight className="w-5 h-5 text-primary" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              The <span className="text-primary">AnandBhog</span> Difference
            </h2>
            <p className="text-muted-foreground text-lg">
              We go beyond conventional catering to provide an experience that is deeply rooted in Vedic traditions of hospitality and purity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-background rounded-2xl p-8 hover-lift border border-border/50 text-center group"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://www.harekrishnavizag.org/assets/img/slider6c.jpg" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/90 backdrop-blur-sm mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <Leaf className="w-12 h-12 text-white/50 mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to make your event memorable?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            Contact us to discuss your catering requirements. We offer customizable menus for gatherings of all sizes.
          </p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-white text-primary font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Request a Quote Today
          </Link>
        </div>
      </section>
    </div>
  );
}
