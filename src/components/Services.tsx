import { motion } from 'motion/react';
import { Hotel, Utensils, ClipboardCheck, BarChart3 } from 'lucide-react';

const services = [
  {
    title: 'Pre-Opening Strategy',
    description: 'From architecture liaison to first guest check-in, we manage every milestone of your luxury property launch.',
    icon: <Hotel className="text-artistic-gold" size={32} />,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2070',
    tags: ['Brand Design', 'SOP Development']
  },
  {
    title: 'Narrative Design',
    description: 'Expert menu engineering and operational flow design for high-traffic, fine-dining establishments.',
    icon: <Utensils className="text-artistic-gold" size={32} />,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2070',
    tags: ['Menu Design', 'Chef Training']
  },
  {
    title: 'Operational Excellence',
    description: 'Comprehensive analysis of existing operations to identify revenue leakage and service improvements.',
    icon: <ClipboardCheck className="text-artistic-gold" size={32} />,
    image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=2070',
    tags: ['Performance Analysis', 'Quality Control']
  },
  {
    title: 'Revenue Systems',
    description: 'Advanced data-driven strategies to maximize RevPAR and optimize pricing structures across all channels.',
    icon: <BarChart3 className="text-artistic-gold" size={32} />,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426',
    tags: ['Yield Strategy', 'Distribution']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-artistic-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="label-caps text-artistic-gold mb-6 block">Our Expertise</span>
            <h2 className="text-5xl md:text-6xl font-serif text-artistic-black mb-8 leading-tight">
              Specialized Consulting for the <br/><span className="italic">Elite</span> Market
            </h2>
            <p className="text-artistic-black/60 text-xl font-sans font-light leading-relaxed">
              Whether you are launching a flagship hotel or a signature restaurant, our proven frameworks ensure a seamless debut.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="aspect-[16/9] overflow-hidden rounded-tr-[100px] mb-8 bg-artistic-sand">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start border-b border-artistic-border pb-8">
                <div className="max-w-sm">
                  <h3 className="text-3xl font-serif text-artistic-black mb-4">{service.title}</h3>
                  <p className="text-artistic-black/60 leading-relaxed font-sans font-light text-base mb-6">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {service.tags.map(tag => (
                      <span key={tag} className="label-caps text-artistic-gold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-artistic-black/20 italic font-serif text-2xl">
                  0{index + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
