import { motion } from 'motion/react';
import { Target, Zap, ShieldCheck, Users, Quote } from 'lucide-react';

const benefits = [
  {
    title: 'Precision Strategy',
    desc: 'Every decision is backed by market data and decades of luxury hospitality intuition.',
    icon: <Target className="text-white" size={24} />,
    color: 'bg-brand-emerald'
  },
  {
    title: 'Rapid Deployment',
    desc: 'Our pre-opening templates reduce launch timeframes by up to 30% through optimized SOPs.',
    icon: <Zap className="text-white" size={24} />,
    color: 'bg-brand-gold'
  },
  {
    title: 'Uncompromised Integrity',
    desc: 'We operate with full transparency, ensuring your brand equity is protected at every turn.',
    icon: <ShieldCheck className="text-white" size={24} />,
    color: 'bg-stone-800'
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-32 bg-artistic-cream border-y border-artistic-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          <div className="lg:w-1/2">
            <span className="label-caps text-artistic-gold mb-6 block">The Advantage</span>
            <h2 className="text-5xl font-serif text-artistic-black mb-8 leading-[1.1]">
              Why Visionaries Choose <br />
              <span className="italic">Luxe & Ledger</span>
            </h2>
            <p className="text-artistic-black/60 text-lg font-sans font-light mb-12 leading-relaxed">
              We don't just consult; we partner. Our approach is designed for stakeholders who demand excellence in every guest interaction.
            </p>
            
            <div className="space-y-12">
              {benefits.map((benefit, i) => (
                <motion.div 
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 group"
                >
                  <div className={`flex-shrink-0 w-12 h-12 bg-artistic-black rounded-none flex items-center justify-center transition-transform group-hover:rotate-45`}>
                    {benefit.icon}
                  </div>
                  <div className="border-b border-artistic-border pb-6 flex-grow">
                    <h4 className="text-2xl font-serif text-artistic-black mb-3">{benefit.title}</h4>
                    <p className="text-artistic-black/60 font-sans font-light leading-relaxed">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative lg:sticky lg:top-32">
            <div className="bg-artistic-black text-artistic-cream p-16 rounded-tr-[120px] relative overflow-hidden">
              <div className="relative z-10">
                <Quote className="text-artistic-gold mb-8 opacity-40" size={48} />
                <p className="italic text-2xl font-serif mb-10 leading-snug">
                  "Maison & Co. didn't just help us open; they defined our identity. Their precision is unmatched in the luxury sector."
                </p>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-[1px] bg-artistic-gold"></div>
                  <span className="label-caps !text-artistic-cream">Julian V., The Grand Alpine</span>
                </div>
              </div>
              
              {/* Subtle background detail */}
              <div className="absolute -right-12 -bottom-12 w-64 h-64 border border-artistic-cream/5 rounded-full"></div>
            </div>
            
            <div className="mt-12 grid grid-cols-3 gap-8 pt-12 border-t border-artistic-border">
              <div>
                <h4 className="label-caps opacity-40 mb-3">Launch Speed</h4>
                <p className="text-3xl font-serif">30% <span className="text-sm italic opacity-60">Faster</span></p>
              </div>
              <div>
                <h4 className="label-caps opacity-40 mb-3">Market Lift</h4>
                <p className="text-3xl font-serif">22% <span className="text-sm italic opacity-60">Yield</span></p>
              </div>
              <div>
                <h4 className="label-caps opacity-40 mb-3">Retention</h4>
                <p className="text-3xl font-serif">98% <span className="text-sm italic opacity-60">Rate</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
