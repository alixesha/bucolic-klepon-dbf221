import { useState, useEffect } from 'react';
import { Menu, X, Scale } from 'lucide-react';
import { Page } from '../hooks/useRouter';

interface HeaderProps {
  currentPage: Page;
  navigate: (page: Page) => void;
}

const navLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Criminal Defense', page: 'criminal' },
  { label: 'Family Law', page: 'family' },
  { label: 'Business Law', page: 'business' },
  { label: 'Contact', page: 'contact' },
];

export default function Header({ currentPage, navigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: Page) => {
    navigate(page);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-dark/95 backdrop-blur-md shadow-[0_2px_40px_rgba(0,0,0,0.6)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 border border-gold flex items-center justify-center group-hover:bg-gold/10 transition-colors">
            <Scale size={18} className="text-gold" />
          </div>
          <span className="font-serif text-gold text-sm tracking-[0.12em] uppercase font-semibold leading-tight">
            Law Office<br />of Micheal
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => handleNav(page)}
              className={`text-sm tracking-wide transition-colors duration-200 relative group ${
                currentPage === page ? 'text-gold' : 'text-gray-300 hover:text-white'
              }`}
            >
              {label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                  currentPage === page ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </button>
          ))}
          <button
            onClick={() => handleNav('contact')}
            className="ml-4 px-5 py-2 border border-gold text-gold text-sm tracking-wide hover:bg-gold hover:text-dark-DEFAULT transition-all duration-300"
          >
            Free Consultation
          </button>
        </div>

        <button
          className="lg:hidden text-gray-300 hover:text-gold transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-dark-card border-t border-dark-border">
          {navLinks.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => handleNav(page)}
              className={`block w-full text-left px-6 py-4 text-sm tracking-wide border-b border-dark-border transition-colors ${
                currentPage === page ? 'text-gold' : 'text-gray-300 hover:text-gold'
              }`}
            >
              {label}
            </button>
          ))}
          <div className="p-6">
            <button
              onClick={() => handleNav('contact')}
              className="w-full py-3 border border-gold text-gold text-sm tracking-wide hover:bg-gold hover:text-dark-DEFAULT transition-all"
            >
              Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
