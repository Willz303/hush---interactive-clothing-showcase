
import React, { useState } from 'react';
import type { ClothingItem } from '../types';

interface ClothingItemCardProps {
  item: ClothingItem;
  index: number;
  total: number;
  isMobile?: boolean;
  onAddToCart: (item: ClothingItem) => void;
}

export const ClothingItemCard: React.FC<ClothingItemCardProps> = ({ item, index, total, isMobile = false, onAddToCart }) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCartClick = () => {
    onAddToCart(item);
    setIsAdded(true);
    setTimeout(() => {
        setIsAdded(false);
    }, 1500);
  };

  if (isMobile) {
    return (
      <div className="flex flex-col w-full">
        <div className="aspect-square bg-brand-accent/5 overflow-hidden rounded-lg">
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
        </div>
        <div className="mt-4 text-center">
            <p className="text-xs font-bold tracking-widest text-brand-accent uppercase">{item.category}</p>
            <h3 className="text-2xl font-black mt-1">{item.name}</h3>
            <p className="text-sm text-brand-accent mt-2 max-w-xs mx-auto">{item.description}</p>
            <p className="font-bold text-lg mt-2">${item.price.toFixed(2)}</p>
            <button 
              onClick={handleAddToCartClick} 
              disabled={isAdded}
              className={`mt-4 w-full text-brand-bg font-bold py-3 px-8 rounded-full hover:scale-105 transition-all duration-300 ${isAdded ? 'bg-green-500' : 'bg-brand-text'}`}
            >
              {isAdded ? 'Added!' : 'Add to Cart'}
            </button>
        </div>
      </div>
    );
  }

  const isEven = index % 2 === 0;

  return (
    <div className="flex-shrink-0 w-screen h-screen flex items-center justify-center snap-center p-8 md:p-16">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-16 max-w-7xl w-full">
        <div className={`w-full aspect-square bg-brand-accent/5 overflow-hidden rounded-xl shadow-2xl ${!isEven ? 'md:order-last' : ''}`}>
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col text-left justify-center">
          <p className="text-base font-bold tracking-widest text-brand-accent uppercase">{item.category}</p>
          <h2 className="text-5xl lg:text-7xl font-black my-4 leading-tight">{item.name}</h2>
          <p className="text-base lg:text-lg text-brand-accent max-w-md leading-relaxed">{item.description}</p>
          <p className="font-bold text-2xl mt-4">${item.price.toFixed(2)}</p>
          <div className="flex items-center space-x-4 mt-8">
            <button 
              onClick={handleAddToCartClick} 
              disabled={isAdded}
              className={`text-brand-bg font-bold py-3 px-8 rounded-full hover:scale-105 transition-all duration-300 ${isAdded ? 'bg-green-500' : 'bg-brand-text'}`}
            >
               {isAdded ? 'Added!' : 'Add to Cart'}
            </button>
            <span className="font-mono text-brand-accent">{`${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
