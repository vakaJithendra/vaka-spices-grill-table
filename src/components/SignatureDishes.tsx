import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const dishes = [
  {
    name: 'Royal Spice Grill',
    description: 'Premium lamb chops marinated in our signature 12-spice blend, charcoal-grilled to perfection.',
    image: '/images/dish-steak.jpg',
    price: '$48',
    tag: 'Chef\'s Choice',
  },
  {
    name: 'Smoked Butter Chicken',
    description: 'Tender chicken in rich smoked tomato-butter sauce with aromatic fenugreek and saffron.',
    image: '/images/dish-butter-chicken.jpg',
    price: '$36',
    tag: 'Signature',
  },
  {
    name: 'Firewood Tandoori Platter',
    description: 'An opulent selection of tandoori delicacies served on sizzling charcoal with fresh naan.',
    image: '/images/dish-tandoori.jpg',
    price: '$52',
    tag: 'Best Seller',
  },
  {
    name: 'Signature Spice Steak',
    description: 'Dry-aged ribeye crusted with our proprietary spice blend, served with truffle jus.',
    image: '/images/dish-steak.jpg',
    price: '$62',
    tag: 'Premium',
  },
  {
    name: 'Luxury Dessert Collection',
    description: 'Artisan dessert trio featuring saffron panna cotta, cardamom chocolate fondant, and rose kulfi.',
    image: '/images/dish-dessert.jpg',
    price: '$28',
    tag: 'Must Try',
  },
];

export default function SignatureDishes() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dish-card',
        { opacity: 0, y: 80, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  };

  return (
    <section
      ref={sectionRef}
      id="dishes"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-matte-black" />
      {/* Subtle gradient accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rich-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-rich-gold" />
            <span className="text-rich-gold text-xs tracking-[0.4em] uppercase font-light">
              Signature Collection
            </span>
            <div className="w-12 h-px bg-rich-gold" />
          </div>
          <h2 className="font-[Playfair_Display] text-3xl md:text-5xl lg:text-6xl font-bold text-warm-ivory">
            Curated <span className="text-gold-gradient">Excellence</span>
          </h2>
          <p className="mt-4 text-warm-ivory/50 max-w-lg mx-auto">
            Each dish is a masterpiece, crafted with precision and passion
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {dishes.map((dish, index) => (
            <div
              key={dish.name}
              className={`dish-card group relative overflow-hidden rounded-sm bg-gradient-to-b from-white/[0.03] to-transparent border border-rich-gold/10 transition-all duration-500 ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={(e) => { setHoveredIndex(null); handleMouseLeave(e); }}
              onMouseMove={handleMouseMove}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Image */}
              <div className="relative h-56 md:h-64 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/20 to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-rich-gold/90 text-matte-black text-xs font-semibold tracking-wider uppercase rounded-sm">
                  {dish.tag}
                </div>

                {/* Price */}
                <div className="absolute bottom-4 right-4 font-[Playfair_Display] text-2xl font-bold text-rich-gold">
                  {dish.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-[Playfair_Display] text-xl font-semibold text-warm-ivory mb-2 group-hover:text-rich-gold transition-colors duration-300">
                  {dish.name}
                </h3>
                <p className="text-warm-ivory/50 text-sm leading-relaxed">
                  {dish.description}
                </p>
              </div>

              {/* Hover border glow */}
              <div
                className={`absolute inset-0 border border-rich-gold/0 rounded-sm transition-all duration-500 ${hoveredIndex === index ? 'border-rich-gold/30 shadow-[0_0_30px_rgba(212,175,55,0.1)]' : ''}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}