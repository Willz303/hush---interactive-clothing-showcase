
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-brand-bg px-8 py-12">
      <div className="max-w-7xl mx-auto text-center">
        <div>
          <h3 className="text-2xl font-black text-brand-text mb-4">HUSH</h3>
          <p className="text-sm text-brand-accent">Minimalist apparel for the modern individual.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-brand-accent/20 text-center text-xs text-brand-accent">
        <p>&copy; {new Date().getFullYear()} Hush Industries. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
