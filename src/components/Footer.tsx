import { useState } from 'react';
import { Instagram, Facebook, Twitter, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-matte-black border-t border-rich-gold/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="font-[Playfair_Display] text-2xl font-bold text-rich-gold">
                VAKA
              </span>
              <div className="text-warm-ivory/40 text-xs tracking-[0.3em] uppercase mt-1">
                Spices · Grill & Table
              </div>
            </div>
            <p className="text-warm-ivory/40 text-sm leading-relaxed">
              Where fire meets authentic spice. A cinematic dining experience
              crafted with passion and precision.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-[Playfair_Display] text-sm font-semibold text-warm-ivory tracking-widest uppercase mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Menu', 'Dishes', 'Gallery', 'Reserve', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-warm-ivory/40 hover:text-rich-gold transition-colors duration-300 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-[Playfair_Display] text-sm font-semibold text-warm-ivory tracking-widest uppercase mb-5">
              Newsletter
            </h4>
            <p className="text-warm-ivory/40 text-sm mb-4">
              Stay updated with our latest culinary creations and events.
            </p>
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-white/[0.03] border border-rich-gold/15 text-warm-ivory text-sm px-4 py-2.5 outline-none focus:border-rich-gold/40 transition-colors rounded-l-sm placeholder:text-warm-ivory/30"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-rich-gold text-matte-black text-xs font-semibold tracking-wider uppercase hover:bg-gold-light transition-colors rounded-r-sm"
              >
                {subscribed ? '✓' : 'Join'}
              </button>
            </form>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-[Playfair_Display] text-sm font-semibold text-warm-ivory tracking-widest uppercase mb-5">
              Connect
            </h4>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 border border-rich-gold/15 rounded-sm flex items-center justify-center text-warm-ivory/40 hover:text-rich-gold hover:border-rich-gold/40 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <div className="mt-6 text-warm-ivory/30 text-xs">
              42 Spice Lane, San Francisco
              <br />
              +1 (415) 555-VAKA
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-rich-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-warm-ivory/25 text-xs">
            © 2024 VAKA SPICES GRILL & TABLE. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 border border-rich-gold/15 rounded-sm flex items-center justify-center text-warm-ivory/40 hover:text-rich-gold hover:border-rich-gold/40 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}