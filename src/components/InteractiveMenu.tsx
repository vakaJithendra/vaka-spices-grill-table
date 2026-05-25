import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const menuCategories = [
  {
    id: 'starters',
    label: 'Starters',
    items: [
      { name: 'Spiced Lamb Samosa', desc: 'Crispy pastry with spiced lamb, mint chutney', price: '$16' },
      { name: 'Tandoori Prawns', desc: 'Jumbo prawns marinated in tandoori spices', price: '$22' },
      { name: 'Saffron Soup', desc: 'Velvet cream soup with saffron and truffle oil', price: '$14' },
      { name: 'Charred Corn Tikka', desc: 'Fire-roasted corn with spice butter and lime', price: '$12' },
    ],
  },
  {
    id: 'grill',
    label: 'Grill Specials',
    items: [
      { name: 'Royal Spice Grill', desc: '12-spice marinated lamb chops, charcoal grilled', price: '$48' },
      { name: 'Firewood Tandoori Platter', desc: 'Assorted tandoori delicacies on sizzling charcoal', price: '$52' },
      { name: 'Signature Spice Steak', desc: 'Dry-aged ribeye with proprietary spice crust', price: '$62' },
      { name: 'Smoked Butter Chicken', desc: 'Tomato-butter sauce with fenugreek and saffron', price: '$36' },
    ],
  },
  {
    id: 'mains',
    label: 'Main Course',
    items: [
      { name: 'Biryani Royale', desc: 'Slow-cooked saffron rice with tender lamb and gold leaf', price: '$38' },
      { name: 'Paneer Tikka Masala', desc: 'Cottage cheese in rich spiced tomato gravy', price: '$28' },
      { name: 'Coastal Fish Curry', desc: 'Fresh catch in coconut and curry leaf sauce', price: '$34' },
      { name: 'Dal Makhani Deluxe', desc: '24-hour slow-cooked black lentils with cream', price: '$24' },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      { name: 'Saffron Panna Cotta', desc: 'Silky panna cotta with saffron and pistachio', price: '$16' },
      { name: 'Cardamom Chocolate Fondant', desc: 'Warm fondant with cardamom ice cream', price: '$18' },
      { name: 'Rose & Pistachio Kulfi', desc: 'Traditional frozen dessert with rose petals', price: '$14' },
      { name: 'Gold Leaf Gulab Jamun', desc: 'Saffron-infused milk dumplings with gold leaf', price: '$16' },
    ],
  },
  {
    id: 'drinks',
    label: 'Signature Drinks',
    items: [
      { name: 'Spiced Old Fashioned', desc: 'Bourbon, cardamom bitters, cinnamon smoke', price: '$22' },
      { name: 'Saffron Martini', desc: 'Gin, saffron infusion, elderflower', price: '$20' },
      { name: 'Mango Chili Margarita', desc: 'Tequila, fresh mango, chili, lime', price: '$18' },
      { name: 'Rose Petal Spritz', desc: 'Prosecco, rose syrup, sparkling water', price: '$16' },
    ],
  },
];

export default function InteractiveMenu() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState('starters');
  const [isAnimating, setIsAnimating] = useState(false);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.menu-reveal',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === activeCategory || isAnimating) return;
    setIsAnimating(true);

    if (itemsRef.current) {
      gsap.to(itemsRef.current.children, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        stagger: 0.05,
        ease: 'power2.in',
        onComplete: () => {
          setActiveCategory(categoryId);
          requestAnimationFrame(() => {
            if (itemsRef.current) {
              gsap.fromTo(
                itemsRef.current.children,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power3.out' }
              );
            }
            setIsAnimating(false);
          });
        },
      });
    }
  };

  const activeItems = menuCategories.find((c) => c.id === activeCategory)?.items || [];

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-matte-black via-deep-burgundy/5 to-matte-black" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rich-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="menu-reveal flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-rich-gold" />
            <span className="text-rich-gold text-xs tracking-[0.4em] uppercase font-light">
              Culinary Journey
            </span>
            <div className="w-12 h-px bg-rich-gold" />
          </div>
          <h2 className="menu-reveal font-[Playfair_Display] text-3xl md:text-5xl lg:text-6xl font-bold text-warm-ivory">
            Our <span className="text-gold-gradient">Menu</span>
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="menu-reveal flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-5 py-2.5 text-xs md:text-sm tracking-widest uppercase transition-all duration-400 rounded-sm border ${
                activeCategory === cat.id
                  ? 'bg-rich-gold text-matte-black border-rich-gold font-semibold'
                  : 'text-warm-ivory/60 border-rich-gold/15 hover:text-rich-gold hover:border-rich-gold/40 font-light'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div
          ref={itemsRef}
          className="max-w-3xl mx-auto space-y-0"
        >
          {activeItems.map((item, index) => (
            <div
              key={`${activeCategory}-${index}`}
              className="group flex items-start justify-between py-6 border-b border-rich-gold/10 hover:border-rich-gold/25 transition-colors duration-300"
            >
              <div className="flex-1 pr-6">
                <h3 className="font-[Playfair_Display] text-lg md:text-xl font-semibold text-warm-ivory group-hover:text-rich-gold transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-warm-ivory/40 text-sm mt-1">{item.desc}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-[Playfair_Display] text-xl font-bold text-rich-gold">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="menu-reveal text-center mt-12">
          <p className="text-warm-ivory/40 text-sm mb-4">Experience our full collection of flavors</p>
          <button className="magnetic-btn px-8 py-3 border border-rich-gold/30 text-rich-gold text-sm tracking-widest uppercase hover:bg-rich-gold/10 transition-all duration-300">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}