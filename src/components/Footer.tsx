import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-brand-cream py-12 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-serif font-bold tracking-tight text-brand-emerald">
            Luxe <span className="italic font-normal text-brand-gold">&</span> Ledger
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-stone-500 uppercase tracking-widest">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-gold transition-colors">LinkedIn</a>
          </div>
          
          <div className="text-stone-400 text-xs font-bold uppercase tracking-widest">
            © 2026 Luxe & Ledger Consulting. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
