import { motion } from "framer-motion";
import { PageHeader } from "@/components/ui/PageHeader";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="About Us" 
        subtitle="Discover the spiritual essence behind our service and the roots of the Hare Krishna Movement."
        imageUrl="https://www.harekrishnavizag.org/assets/img/slider11c.jpg"
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Movement Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                The Hare Krishna <span className="text-primary">Movement</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                The core mission of the Hare Krishna Movement is to provide a life of happiness, good health, peace of mind, and all good qualities through God Consciousness.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Modern life brings immense pressure from expectations, unhappy relationships, and poor work-life balance—resulting in anxiety, struggle, and discontentment. HKMI Visakhapatnam addresses these by extracting insights from ancient Vedic scriptures to answer life's important questions.
              </p>
              <p className="text-lg text-muted-foreground">
                Founded by Srila Prabhupada, who traveled to New York at age 70, the movement ignited a global phenomenon. It offers life-changing wisdom from the Bhagavad-gita, focusing on holistic well-being—physical, emotional, and spiritual health.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
            >
              {/* srila prabhupada spiritual founder portrait */}
              <img 
                src="https://pixabay.com/get/g2fd8ed625aeb54bcb5e02f00188f9a616a24f43766e084018e13dfdaa8ecf921a58b4659cdc320a8d7efe9db2a5de4b441f3e369b23b4a1a8c1e2792c4c15d0b_1280.jpg" 
                alt="Spiritual Leader" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
                <p className="text-white font-display text-xl">"Spiritual life begins with purified senses."</p>
              </div>
            </motion.div>
          </div>

          {/* Prasadam Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-col-reverse lg:flex-row-reverse">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                The Spiritual Importance of <span className="text-primary">Prasadam</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                'Prasadam' literally translates to 'mercy'. According to Vedic teachings, food that is prepared with devotion and offered to Lord Krishna becomes spiritualized.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                When you honor Prasadam, you are not merely satisfying physical hunger; you are cleansing your consciousness. The energy, mood, and consciousness of the cook transfer into the food. At our temple kitchens, the cooking is accompanied by the continuous chanting of the Holy Names.
              </p>
              <p className="text-lg text-muted-foreground">
                Our catering service is an extension of this philosophy. By serving Prasadam at your events, you bestow immense spiritual benefit upon all your guests, making your celebration truly auspicious and unforgettable.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
            >
              <img 
                src="https://www.harekrishnavizag.org/assets/img/slider8c.jpg" 
                alt="Prasadam preparation" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

        </div>
      </section>

      {/* Quote Banner */}
      <section className="py-24 bg-primary text-white text-center px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-3xl md:text-5xl leading-tight mb-8">
              "We must eat to maintain the body, but if we eat only for sense gratification, we become entangled in material reactions. Eating Prasadam frees one from all such reactions."
            </h3>
            <p className="text-xl font-medium text-white/80">— A.C. Bhaktivedanta Swami Prabhupada</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
