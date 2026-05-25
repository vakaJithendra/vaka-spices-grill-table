import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const interiors = [
  {
    image: '/images/interior-1.jpg',
    title: 'The Grand Hall',
    subtitle: 'Where elegance meets warmth',
  },
  {
    image: '/images/interior-2.jpg',
    title: 'Private Dining',
    subtitle: 'Intimate luxury experiences',
  },
  {
    image: '/images/interior-3.jpg',
    title: 'The Bar Lounge',
    subtitle: 'Crafted cocktails & ambiance',
  },
  {
    image: '/images/hero-restaurant.jpg',
    title: 'The Terrace',
    subtitle: 'Al fresco under the stars',
  },
];

export default function DiningInterior() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-reveal',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Horizontal scroll
      if (scrollContainerRef.current && window.innerWidth >= 768) {
        const container = scrollContainerRef.current;
        const scrollWidth = container.scrollWidth - window.innerWidth;

        gsap.to(container, {
          x: -scrollWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${scrollWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative py-24 md:py-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-matte-black" />

      <div className="relative z-10">
        {/* Header - only visible on md+ when pinned */}
        <div className="md:pt-24 md:pb-12 px-6 max-w-7xl mx-auto">
          <div className="gallery-reveal flex items-center gap-4 mb-6">
            <div className="w-16 h-px bg-rich-gold" />
            <span className="text-rich-gold text-xs tracking-[0.4em] uppercase font-light">
              The Space
            </span>
          </div>
          <h2 className="gallery-reveal font-[Playfair_Display] text-3xl md:text-5xl font-bold text-warm-ivory">
            Dining <span className="text-gold-gradient">Interior</span>
          </h2>
        </div>

        {/* Mobile: Vertical layout */}
        <div className="md:hidden px-6 space-y-6 pb-12">
          {interiors.map((item) => (
            <div key={item.title} className="gallery-reveal group relative overflow-hidden rounded-sm">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h3 className="font-[Playfair_Display] text-xl font-semibold text-warm-ivory">
                  {item.title}
                </h3>
                <p className="text-warm-ivory/50 text-sm">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Horizontal scroll */}
        <div
          ref={scrollContainerRef}
          className="hidden md:flex gap-6 px-6 pb-24"
          style={{ width: 'max-content' }}
        >
          {interiors.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-sm flex-shrink-0"
              style={{ width: '500px' }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-[Playfair_Display] text-2xl font-semibold text-warm-ivory">
                  {item.title}
                </h3>
                <p className="text-warm-ivory/50 text-sm mt-1">{item.subtitle}</p>
              </div>
              {/* Hover border */}
              <div className="absolute inset-0 border border-rich-gold/0 group-hover:border-rich-gold/20 rounded-sm transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}