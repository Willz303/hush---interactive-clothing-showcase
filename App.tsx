
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { CLOTHING_ITEMS } from './constants';
import { ClothingItemCard } from './components/ClothingItemCard';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import type { ClothingItem } from './types';

type CartItem = ClothingItem & { quantity: number };

// MODAL COMPONENTS

const ModalWrapper: React.FC<{ onClose: () => void; children: React.ReactNode; isSidebar?: boolean;}> = ({ onClose, children, isSidebar = false }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const sidebarAnimation = isSidebar ? 'animate-slide-in' : 'animate-fade-in-scale';

  return (
    <div 
      className="fixed inset-0 z-[100] flex bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className={`bg-[#1a1a1a] shadow-xl text-brand-text relative transition-transform transform duration-300 ${isSidebar ? 'w-full max-w-md h-full ml-auto' : 'w-full max-w-2xl p-8 rounded-lg m-auto'} ${sidebarAnimation}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-brand-accent hover:text-brand-text text-2xl transition-colors z-10" aria-label="Close">
          &times;
        </button>
        {children}
      </div>
      <style>{`
        @keyframes fade-in-scale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale { animation: fade-in-scale 0.2s ease-out forwards; }
        @keyframes slide-in {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
        .animate-slide-in { animation: slide-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};


const AnimatedText: React.FC<{ text: string }> = ({ text }) => {
    const words = useMemo(() => text.split(' '), [text]);

    return (
        <p className="leading-relaxed">
            {words.map((word, index) => (
                <span key={index} className="inline-block animate-word-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                    {word}&nbsp;
                </span>
            ))}
            <style>{`
                @keyframes word-fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-word-fade-in { 
                    opacity: 0;
                    animation: word-fade-in 0.5s ease forwards;
                }
            `}</style>
        </p>
    );
};

const AboutModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <ModalWrapper onClose={onClose}>
    <h2 className="text-3xl font-black mb-4">OUR PHILOSOPHY</h2>
    <AnimatedText text="Hush is more than a brand; it's a way of being. We believe in the power of simplicity, crafting timeless apparel from the finest materials. Our pieces are designed to be the quiet foundation of your personal style, offering understated comfort and confidence for the modern individual." />
  </ModalWrapper>
);

const ContactModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <ModalWrapper onClose={onClose}>
            <h2 className="text-3xl font-black mb-4">GET IN TOUCH</h2>
            {submitted ? (
                <p className="text-center text-lg">Thank you for your message! We'll get back to you soon.</p>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input type="text" placeholder="Your Name" required className="bg-brand-bg border border-brand-accent/20 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-brand-accent/50" />
                    <input type="email" placeholder="Your Email" required className="bg-brand-bg border border-brand-accent/20 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-brand-accent/50" />
                    <textarea placeholder="Your Message" rows={5} required className="bg-brand-bg border border-brand-accent/20 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-brand-accent/50 resize-none"></textarea>
                    <button type="submit" className="bg-brand-text text-brand-bg font-bold py-3 px-8 rounded-full hover:scale-105 transition-transform self-start">Send Message</button>
                </form>
            )}
        </ModalWrapper>
    );
};

const CartModal: React.FC<{ onClose: () => void; cartItems: CartItem[]; onUpdateQuantity: (itemId: number, quantity: number) => void }> = ({ onClose, cartItems, onUpdateQuantity }) => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
      <ModalWrapper onClose={onClose} isSidebar>
        <div className="flex flex-col h-full p-6">
            <h2 className="text-3xl font-black mb-6">YOUR CART</h2>
            {cartItems.length === 0 ? (
                <p className="text-brand-accent flex-grow flex items-center justify-center">Your cart is empty.</p>
            ) : (
                <div className="flex-grow overflow-y-auto -mr-6 pr-6 space-y-4">
                    {cartItems.map(item => (
                        <div key={item.id} className="flex items-center gap-4">
                            <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                            <div className="flex-grow">
                                <h3 className="font-bold">{item.name}</h3>
                                <p className="text-sm text-brand-accent">${item.price.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 border border-brand-accent/50 rounded-full flex items-center justify-center">-</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 border border-brand-accent/50 rounded-full flex items-center justify-center">+</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {cartItems.length > 0 && (
                 <div className="border-t border-brand-accent/20 pt-4 mt-4">
                    <div className="flex justify-between font-bold text-lg">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <button className="w-full mt-4 bg-brand-text text-brand-bg font-bold py-3 rounded-full hover:scale-105 transition-transform">
                        Checkout
                    </button>
                </div>
            )}
        </div>
      </ModalWrapper>
    );
};

const useWindowSize = () => {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return size;
};

const HorizontalScrollView: React.FC<{ onAddToCart: (item: ClothingItem) => void }> = ({ onAddToCart }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const horizontalSliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current || !horizontalSliderRef.current) return;

      const { top, height } = scrollContainerRef.current.getBoundingClientRect();
      const scrollableHeight = height - window.innerHeight;
      
      if (scrollableHeight <= 0) return;

      const scrollProgress = Math.max(0, Math.min(1, -top / scrollableHeight));

      const sliderWidth = horizontalSliderRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const maxTranslate = sliderWidth - viewportWidth;

      const translateX = -scrollProgress * maxTranslate;
      horizontalSliderRef.current.style.setProperty('--scroll-x', `${translateX}px`);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={scrollContainerRef} className="h-[400vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div
          ref={horizontalSliderRef}
          className="absolute top-0 left-0 h-full flex items-center pr-[10vw] [transform:translateX(var(--scroll-x,0))] will-change-transform"
        >
          {CLOTHING_ITEMS.map((item, index) => (
            <ClothingItemCard key={item.id} item={item} index={index} total={CLOTHING_ITEMS.length} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </div>
  );
};

const VerticalScrollView: React.FC<{ onAddToCart: (item: ClothingItem) => void }> = ({ onAddToCart }) => (
  <div className="w-full px-4 pt-24 pb-12">
    <div className="flex flex-col items-center gap-16">
      {CLOTHING_ITEMS.map((item, index) => (
        <div key={item.id} className="w-full max-w-md">
           <ClothingItemCard item={item} index={index} total={CLOTHING_ITEMS.length} isMobile={true} onAddToCart={onAddToCart} />
        </div>
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  const { width } = useWindowSize();
  const isMobile = width < 768;

  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (itemToAdd: ClothingItem) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === itemToAdd.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...itemToAdd, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: number, quantity: number) => {
    if (quantity <= 0) {
        setCartItems(prev => prev.filter(item => item.id !== itemId));
    } else {
        setCartItems(prev => prev.map(item => item.id === itemId ? {...item, quantity} : item));
    }
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-bg">
      <Header 
        onAboutClick={() => setActiveModal('about')}
        onContactClick={() => setActiveModal('contact')}
        onCartClick={() => setActiveModal('cart')}
        cartCount={cartCount}
      />
      <main>
        {isMobile ? <VerticalScrollView onAddToCart={handleAddToCart} /> : <HorizontalScrollView onAddToCart={handleAddToCart} />}
      </main>
      <Footer />

      {activeModal === 'about' && <AboutModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'contact' && <ContactModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'cart' && <CartModal onClose={() => setActiveModal(null)} cartItems={cartItems} onUpdateQuantity={handleUpdateQuantity} />}
    </div>
  );
};

export default App;
