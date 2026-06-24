import { Link } from 'wouter';
import { SiFacebook, SiYoutube, SiInstagram, SiTiktok, SiPinterest } from 'react-icons/si';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import logoImg from '@/assets/images/riviera-logo.jpg';

interface HeaderProps {
  onMobileMenuToggle: () => void;
  mobileMenuOpen: boolean;
}

export function Header({ onMobileMenuToggle, mobileMenuOpen }: HeaderProps) {
  const { getCount, openCart } = useCartStore();
  const count = getCount();

  return (
    <header className="bg-white border-b border-border">
      {/* Desktop layout */}
      <div className="hidden md:flex items-center justify-between px-6 lg:px-10 py-4">
        {/* Left: social icons */}
        <div className="flex gap-4 text-foreground w-1/3">
          <a href="#" aria-label="Facebook" className="hover:text-gray-400 transition-colors"><SiFacebook size={17} /></a>
          <a href="#" aria-label="YouTube" className="hover:text-gray-400 transition-colors"><SiYoutube size={17} /></a>
          <a href="#" aria-label="Instagram" className="hover:text-gray-400 transition-colors"><SiInstagram size={17} /></a>
          <a href="#" aria-label="TikTok" className="hover:text-gray-400 transition-colors"><SiTiktok size={17} /></a>
          <a href="#" aria-label="Pinterest" className="hover:text-gray-400 transition-colors"><SiPinterest size={17} /></a>
        </div>
        {/* Center: logo */}
        <div className="w-1/3 flex justify-center">
          <Link href="/">
            <img src={logoImg} alt="RIVIERA Fabrics" className="h-20 w-auto object-contain" />
          </Link>
        </div>
        {/* Right: action icons */}
        <div className="flex gap-5 justify-end w-1/3 text-foreground">
          <button aria-label="Account" className="hover:text-gray-400 transition-colors"><User size={22} strokeWidth={1.5} /></button>
          <button aria-label="Search" className="hover:text-gray-400 transition-colors"><Search size={22} strokeWidth={1.5} /></button>
          <button aria-label="Cart" onClick={openCart} className="hover:text-gray-400 transition-colors relative" data-testid="button-open-cart">
            <ShoppingBag size={22} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#111] text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile layout */}
      <div className="flex md:hidden items-center justify-between px-4 py-3">
        {/* Left: hamburger */}
        <button
          onClick={onMobileMenuToggle}
          aria-label="Toggle menu"
          className="text-foreground p-1"
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>

        {/* Center: logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <img src={logoImg} alt="RIVIERA Fabrics" className="h-12 w-auto object-contain" />
        </Link>

        {/* Right: search + cart */}
        <div className="flex items-center gap-3 text-foreground">
          <button aria-label="Search" className="hover:text-gray-400 transition-colors"><Search size={20} strokeWidth={1.5} /></button>
          <button aria-label="Cart" onClick={openCart} className="hover:text-gray-400 transition-colors relative" data-testid="button-open-cart-mobile">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#111] text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
