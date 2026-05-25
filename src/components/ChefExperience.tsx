import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ChefExperience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.chef-reveal',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax on chef image
      gsap.to('.chef-image', {
        y: -40,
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
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-matte-black via-deep-burgundy/8 to-matte-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image */}
          <div className="chef-reveal relative">
            <div className="chef-image relative overflow-hidden rounded-sm">
              <img
                src="/images/chef.jpg"
                alt="Our Executive Chef"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-matte-black/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/60 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 md:right-8 glass p-6 rounded-sm max-w-[220px]">
              <div className="font-[Playfair_Display] text-4xl font-bold text-rich-gold mb-1">25+</div>
              <div className="text-warm-ivory/60 text-sm">Years of Culinary Excellence</div>
            </div>

            {/* Decorative frame */}
            <div className="absolute -top-3 -left-3 w-full h-full border border-rich-gold/15 rounded-sm -z-10" />
          </div>

          {/* Right: Content */}
          <div className="lg:pl-8">
            <div className="chef-reveal flex items-center gap-4 mb-8">
              <div className="w-16 h-px bg-rich-gold" />
              <span className="text-rich-gold text-xs tracking-[0.4em] uppercase font-light">
                The Chef
              </span>
            </div>

            <h2 className="chef-reveal font-[Playfair_Display] text-3xl md:text-4xl lg:text-5xl font-bold text-warm-ivory leading-tight mb-8">
              Crafted by
              <br />
              <span className="text-gold-gradient">Master Hands</span>
            </h2>

            {/* Quote */}
            <blockquote className="chef-reveal relative mb-10 pl-6 border-l-2 border-rich-gold/40">
              <p className="font-[Playfair_Display] text-xl md:text-2xl text-warm-ivory/80 italic leading-relaxed">
                "Every dish is crafted with passion, flame, and authentic spices."
              </p>
              <cite className="block mt-4 text-rich-gold text-sm tracking-widest uppercase not-italic">
                — Executive Chef, VAKA
              </cite>
            </blockquote>

            <p className="chef-reveal text-warm-ivory/50 leading-relaxed mb-8">
              Our executive chef brings over two decades of culinary mastery,
              blending traditional fire-grilling techniques with innovative spice
              alchemy. Each plate is a canvas, each flame a brushstroke.
            </p>

            <div className="chef-reveal flex flex-wrap gap-3">
              {['Fire Grill Master', 'Spice Alchemist', 'Michelin Trained', 'Farm to Table'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 border border-rich-gold/20 text-rich-gold/70 text-xs tracking-widest uppercase rounded-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}