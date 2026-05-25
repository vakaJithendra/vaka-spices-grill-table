import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax image
      gsap.to('.about-image-1', {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.about-image-2', {
        y: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-matte-black via-deep-burgundy/5 to-matte-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Label */}
        <div className="about-reveal flex items-center gap-4 mb-16">
          <div className="w-16 h-px bg-rich-gold" />
          <span className="text-rich-gold text-xs tracking-[0.4em] uppercase font-light">
            Our Story
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Images */}
          <div className="relative">
            <div className="about-image-1 relative">
              <img
                src="/images/spices.jpg"
                alt="Authentic spices"
                className="w-full h-[400px] md:h-[500px] object-cover rounded-sm"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/40 to-transparent rounded-sm" />
            </div>
            {/* Floating accent image */}
            <div className="about-image-2 absolute -bottom-8 -right-4 md:right-8 w-48 md:w-64 border-4 border-matte-black shadow-2xl">
              <img
                src="/images/chef.jpg"
                alt="Our chef"
                className="w-full h-48 md:h-64 object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border border-rich-gold/20 rounded-sm" />
          </div>

          {/* Right: Content */}
          <div className="lg:pl-8">
            <h2 className="about-reveal font-[Playfair_Display] text-3xl md:text-4xl lg:text-5xl font-bold text-warm-ivory leading-tight mb-8">
              Where <span className="text-gold-gradient">Fire</span> Meets
              <br />
              Authentic <span className="text-gold-gradient">Spice</span>
            </h2>

            <div className="about-reveal gold-divider mb-8" />

            <p className="about-reveal text-warm-ivory/60 leading-relaxed text-lg mb-6">
              At VAKA SPICES GRILL & TABLE, we celebrate the ancient art of
              fire-grilled cuisine elevated by the world's finest spice blends.
              Every dish tells a story of tradition, passion, and culinary mastery.
            </p>

            <p className="about-reveal text-warm-ivory/50 leading-relaxed mb-10">
              Our kitchen is a theater of flame and flavor, where premium cuts meet
              hand-ground spice blends passed down through generations. From the
              smoky tandoor to the searing grill, each preparation is a performance
              of culinary excellence.
            </p>

            {/* Stats */}
            <div className="about-reveal grid grid-cols-3 gap-6">
              {[
                { number: '15+', label: 'Spice Blends' },
                { number: '8', label: 'Years of Craft' },
                { number: '50+', label: 'Signature Dishes' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-[Playfair_Display] text-3xl md:text-4xl font-bold text-rich-gold">
                    {stat.number}
                  </div>
                  <div className="text-warm-ivory/40 text-xs tracking-widest uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}