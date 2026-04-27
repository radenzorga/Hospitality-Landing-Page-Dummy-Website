import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden border-b border-artistic-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="label-caps text-artistic-gold mb-6 block">Hospitality Advisors</span>
              <h1 className="text-7xl md:text-[7rem] leading-[0.85] font-light tracking-tighter text-artistic-black mb-12">
                Crafting <br/><span className="italic">Timeless</span> <br/>Destinations.
              </h1>
              <p className="text-xl font-sans text-artistic-black/70 max-w-md leading-relaxed mb-12">
                Specialized pre-opening consultancy for luxury hotels and Michelin-caliber restaurants. We turn architectural blueprints into living, breathing legacies.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <button className="bg-artistic-black text-artistic-cream px-10 py-5 rounded-none label-caps hover:bg-artistic-black/90 transition-all flex items-center justify-center gap-3">
                  The Approach <ArrowRight size={16} />
                </button>
                <button className="border border-artistic-black/20 text-artistic-black px-10 py-5 rounded-none label-caps hover:bg-artistic-sand transition-all">
                  Our Portfolio
                </button>
              </div>
            </motion.div>
          </div>
          
          <div className="mt-16 lg:mt-0 lg:col-span-5 border-l border-artistic-border lg:pl-16 relative py-12">
            <div className="mb-16">
              <h3 className="label-caps opacity-40 mb-8">Core Expertise</h3>
              <ul className="space-y-6">
                {['Pre-Opening Strategy', 'Concept & Narrative Design', 'Operational Excellence', 'Staff Training & Culture'].map((item, i) => (
                  <motion.li 
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="flex justify-between items-center border-b border-artistic-border pb-3 group"
                  >
                    <span className="text-2xl font-serif">{item}</span>
                    <span className="font-sans italic text-[10px] opacity-40">0{i+1}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="relative aspect-square overflow-hidden rounded-bl-[120px]"
            >
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2070"
                alt="Luxury Hotel Exterior"
                className="w-full h-full object-cover grayscale-[0.2] hover:scale-105 transition-transform duration-[2s]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Decorative vertical line */}
      <div className="absolute right-12 top-0 h-full w-px bg-artistic-border hidden xl:block">
        <div className="absolute top-[20%] right-full mr-4 rotate-90 whitespace-nowrap label-caps opacity-20">
          Est. London MMXXIV
        </div>
      </div>
    </section>
  );
}
