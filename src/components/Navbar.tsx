import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav id="navbar" className="fixed top-0 left-0 w-full z-50 bg-artistic-cream/80 backdrop-blur-md border-b border-artistic-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 flex items-center"
          >
            <span className="text-2xl font-serif font-bold tracking-tighter text-artistic-black">
              LUXE <span className="italic font-light text-artistic-gold">&</span> LEDGER
            </span>
          </motion.div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-12">
              {['Services', 'Benefits', 'Success Stories', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="label-caps text-artistic-black/60 hover:text-artistic-gold transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
              <button className="bg-artistic-black text-artistic-cream px-8 py-3 rounded-none label-caps hover:bg-artistic-black/90 transition-all active:scale-95">
                Inquire
              </button>
            </div>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-artistic-black hover:text-artistic-gold p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-artistic-cream border-b border-artistic-border"
        >
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3">
            {['Services', 'Benefits', 'Success Stories', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="block label-caps text-artistic-black/60 hover:text-artistic-gold px-4 py-4"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
