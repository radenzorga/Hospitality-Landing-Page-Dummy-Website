import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const stories = [
  {
    quote: "Luxe & Ledger transformed our concept from a vision into the highest-rated boutique hotel in the city within six months of opening.",
    author: "Elena Rossi",
    role: "Proprietor, Palazzo Vista",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1080"
  },
  {
    quote: "Their restaurant pre-opening framework is sheer brilliance. We achieved operational profitability in the first quarter—unheard of in fine dining.",
    author: "Marcus Thorne",
    role: "CEO, Thorne Group Restaurants",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=1080"
  }
];

export default function Testimonials() {
  return (
    <section id="success-stories" className="py-32 bg-artistic-black text-artistic-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="label-caps !text-artistic-gold mb-6 block">Legacy Built</span>
            <h2 className="text-5xl md:text-6xl font-serif">Success Stories That <br/><span className="italic">Inspire</span></h2>
          </div>
          <div className="flex gap-8 border-l border-artistic-cream/10 pl-8">
            <div className="text-right">
              <div className="text-artistic-gold text-4xl font-serif mb-2">50+</div>
              <div className="label-caps !text-[8px] opacity-40">Markets</div>
            </div>
            <div className="text-right">
              <div className="text-artistic-gold text-4xl font-serif mb-2">$200M+</div>
              <div className="label-caps !text-[8px] opacity-40">Portfolio</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {stories.map((story, idx) => (
            <motion.div 
              key={story.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group border-t border-artistic-cream/10 pt-12 relative"
            >
              <Quote className="text-artistic-gold absolute top-12 right-0 opacity-20" size={48} />
              
              <p className="text-2xl md:text-3xl font-serif italic mb-12 leading-[1.3] text-artistic-cream/90">
                "{story.quote}"
              </p>
              
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-none overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img src={story.image} alt={story.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-serif text-xl">{story.author}</div>
                  <div className="label-caps !text-artistic-gold !font-normal mt-1">{story.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
