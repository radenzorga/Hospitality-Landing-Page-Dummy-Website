import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-artistic-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-artistic-cream border border-artistic-border flex flex-col lg:flex-row overflow-hidden">
          <div className="lg:w-1/3 bg-artistic-black p-12 md:p-16 text-artistic-cream flex flex-col justify-between">
            <div>
              <span className="label-caps !text-artistic-gold mb-6 block">Inquire</span>
              <h2 className="text-4xl font-serif mb-8 leading-tight">Begin Your <br/><span className="italic">Journey</span></h2>
              <p className="text-artistic-cream/60 mb-12 font-sans font-light leading-relaxed">
                Unlock the full potential of your property. Contact our team today for a confidential strategy consultation.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-10 h-10 border border-artistic-cream/20 flex items-center justify-center group-hover:border-artistic-gold transition-colors">
                    <Mail size={16} className="text-artistic-gold" />
                  </div>
                  <span className="text-sm font-sans tracking-wide">concierge@luxeledger.com</span>
                </div>
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-10 h-10 border border-artistic-cream/20 flex items-center justify-center group-hover:border-artistic-gold transition-colors">
                    <Phone size={16} className="text-artistic-gold" />
                  </div>
                  <span className="text-sm font-sans tracking-wide">+1 (888) LUXE-LEDG</span>
                </div>
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-10 h-10 border border-artistic-cream/20 flex items-center justify-center group-hover:border-artistic-gold transition-colors">
                    <MapPin size={16} className="text-artistic-gold" />
                  </div>
                  <span className="text-sm font-sans tracking-wide">London | New York | Dubai</span>
                </div>
              </div>
            </div>
            
            <div className="mt-16 pt-8 border-t border-white/10">
              <div className="label-caps opacity-40 mb-3">Est. MMXXIV</div>
              <div className="text-xs font-light opacity-60">© Luxe & Ledger Consulting</div>
            </div>
          </div>
          
          <div className="lg:w-2/3 p-12 md:p-16 bg-white">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3 border-b border-artistic-border pb-2 focus-within:border-artistic-gold transition-colors">
                <label className="label-caps opacity-40">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent px-0 py-1 focus:outline-none placeholder:text-stone-300 italic font-serif text-lg"
                  placeholder="Johnathan Doe"
                />
              </div>
              <div className="space-y-3 border-b border-artistic-border pb-2 focus-within:border-artistic-gold transition-colors">
                <label className="label-caps opacity-40">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent px-0 py-1 focus:outline-none placeholder:text-stone-300 italic font-serif text-lg"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-3 border-b border-artistic-border pb-2 focus-within:border-artistic-gold transition-colors md:col-span-2">
                <label className="label-caps opacity-40">Interested In</label>
                <select className="w-full bg-transparent px-0 py-1 focus:outline-none appearance-none font-serif text-lg italic">
                  <option>Pre-Opening Strategy</option>
                  <option>Narrative & Concept Design</option>
                  <option>Operational Excellence</option>
                  <option>Other Services</option>
                </select>
              </div>
              <div className="space-y-3 border-b border-artistic-border pb-2 focus-within:border-artistic-gold transition-colors md:col-span-2">
                <label className="label-caps opacity-40">Project Overview</label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent px-0 py-1 focus:outline-none placeholder:text-stone-300 italic font-serif text-lg resize-none"
                  placeholder="Tell us about your property..."
                ></textarea>
              </div>
              <div className="md:col-span-2 pt-6">
                <button className="bg-artistic-black text-artistic-cream px-12 py-5 rounded-none label-caps hover:bg-artistic-black/90 transition-all flex items-center justify-center gap-3">
                  Submit Inquiry <Send size={14} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
