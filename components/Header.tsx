import React from 'react';

interface HeaderProps {
  onAboutClick: () => void;
  onContactClick: () => void;
  onCartClick: () => void;
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onAboutClick, onContactClick, onCartClick, cartCount }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 md:p-8 mix-blend-difference">
      <div className="flex justify-between items-center text-brand-text">
        <div className="text-2xl md:text-3xl font-black tracking-tighter">
          HUSH
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <button onClick={onAboutClick} className="hover:opacity-75 transition-opacity bg-transparent border-none p-0 cursor-pointer">ABOUT</button>
          <button onClick={onContactClick} className="hover:opacity-75 transition-opacity bg-transparent border-none p-0 cursor-pointer">CONTACT</button>
        </nav>
        <button onClick={onCartClick} className="text-sm font-medium tracking-wide hover:opacity-75 transition-opacity bg-transparent border-none p-0 cursor-pointer">
          CART ({cartCount})
        </button>
      </div>
    </header>
  );
};
