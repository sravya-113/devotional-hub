import { motion } from "framer-motion";
import { PageHeader } from "@/components/ui/PageHeader";

const MENU_CATEGORIES = [
  {
    title: "Rice Varieties",
    items: ["Vegetable Biryani", "Jeera Rice", "Tamarind Rice (Pulihora)", "Curd Rice", "Sweet Pongal", "Bisi Bele Bath"],
    image: "https://media.istockphoto.com/id/1292443759/photo/hyderabadi-veg-paneer-dum-biryani-with-mixed-veggies-like-paneer-potato-carrots-peas-cooked.webp?a=1&b=1&s=612x612&w=0&k=20&c=xzrbSon0E2z9O0wclI8cD_IaDeXKoB62rNDUMpgkyzk="
  },
  {
    title: "Exquisite Curries",
    items: ["Paneer Butter Masala", "Mix Veg Korma", "Gutti Vankaya", "Dal Makhani", "Chana Masala", "Aloo Gobi"],
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Sweets & Desserts",
    items: ["Gulab Jamun", "Rasgulla", "Carrot Halwa", "Payasam", "Rasmalai", "Mysore Pak"],
    image: "https://media.istockphoto.com/id/2047574995/photo/festive-season-delights-traditional-cuisine.jpg?s=612x612&w=0&k=20&c=pxrn6BxN5YJ0lUw60wxuK624YHRooKo-3qzeIOmQjXY="
  },
  {
    title: "Snacks & Starters",
    items: ["Veg Samosa", "Mirchi Bajji", "Punugulu", "Paneer Tikka", "Hara Bhara Kebab", "Pakora"],
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Our Menu & Services" 
        subtitle="Explore our wide variety of pure, satvik dishes perfectly crafted for your celebrations."
        imageUrl="https://www.harekrishnavizag.org/assets/img/slider6c.jpg"
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Sample Packages</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We customize menus based on your event scale and preferences. Here's a glimpse of the variety we offer. All items are strictly free of onion and garlic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {MENU_CATEGORIES.map((category, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-border flex flex-col sm:flex-row group"
              >
                <div className="sm:w-2/5 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 sm:w-3/5">
                  <h3 className="font-display text-2xl font-bold text-primary mb-4">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-foreground/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary-foreground" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      
      {/* Event Types */}
      <section className="py-20 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12">Suitable For All Occasions</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {["Weddings", "Corporate Events", "Housewarmings", "Festivals"].map((event, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-accent text-accent-foreground font-semibold text-lg border border-primary/20">
                {event}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
