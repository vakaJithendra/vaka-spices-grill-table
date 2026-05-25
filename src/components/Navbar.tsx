import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

type NavLink = {
  label: string;
  href: string;
};

const links: NavLink[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Dishes', href: '#dishes' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reserve', href: '#reservation' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled
          ? 'glass py-3'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
          className="flex flex-col items-start group"
        >
          <span className="font-[Playfair_Display] text-xl md:text-2xl font-bold tracking-wider text-rich-gold group-hover:text-gold-light transition-colors">
            VAKA
          </span>
          <span className="text-[0.6rem] tracking-[0.3em] text-warm-ivory/50 uppercase">
            Spices · Grill & Table
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="text-warm-ivory/70 hover:text-rich-gold transition-colors duration-300 text-sm tracking-widest uppercase font-light relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-rich-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Reserve Button */}
        <a
          href="#reservation"
          onClick={(e) => { e.preventDefault(); handleNavClick('#reservation'); }}
          className="hidden lg:block magnetic-btn px-6 py-2.5 border border-rich-gold/40 text-rich-gold text-sm tracking-widest uppercase rounded-sm hover:bg-rich-gold/10 transition-all duration-300"
        >
          Reserve
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-rich-gold p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 glass transition-all duration-500 overflow-hidden ${
          mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="text-warm-ivory/70 hover:text-rich-gold transition-colors duration-300 text-sm tracking-widest uppercase font-light py-2 border-b border-rich-gold/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservation"
            onClick={(e) => { e.preventDefault(); handleNavClick('#reservation'); }}
            className="mt-2 text-center px-6 py-3 border border-rich-gold/40 text-rich-gold text-sm tracking-widest uppercase rounded-sm hover:bg-rich-gold/10 transition-all duration-300"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </nav>
  );
}