import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import SpiceParticles from './SpiceParticles';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      const titleChars = titleRef.current?.querySelectorAll('.char') || [];
      gsap.fromTo(
        titleChars,
        { opacity: 0, y: 80, rotateX: -90 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.04,
          ease: 'power4.out',
          delay: 0.5,
        }
      );

      // Subtitle
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          delay: 1.8,
        }
      );

      // Buttons
      gsap.fromTo(
        btnsRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: 2.2,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const splitText = (text: string) =>
    text.split('').map((char, i) => (
      <span
        key={i}
        className="char inline-block"
        style={{
          display: char === ' ' ? 'inline' : 'inline-block',
          marginRight: char === ' ' ? '0.3em' : undefined,
          perspective: '600px',
        }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-restaurant.jpg"
          alt="VAKA Spices Restaurant"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-matte-black/80 via-matte-black/60 to-matte-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black/50 to-transparent" />
      </div>

      {/* Three.js Particles */}
      <SpiceParticles />

      {/* Mouse Glow */}
      <div
        ref={glowRef}
        className="absolute z-[1] pointer-events-none"
        style={{
          left: mousePos.x - 200,
          top: mousePos.y - 200,
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
          transition: 'left 0.3s ease-out, top 0.3s ease-out',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8 opacity-0 animate-fade-in" style={{ animation: 'fadeIn 1s ease 0.3s forwards' }}>
          <div className="w-12 h-px bg-rich-gold/50" />
          <span className="text-rich-gold/60 text-xs tracking-[0.4em] uppercase font-light">
            Est. 2024
          </span>
          <div className="w-12 h-px bg-rich-gold/50" />
        </div>

        {/* Main Title */}
        <h1
          ref={titleRef}
          className="font-[Playfair_Display] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6"
          style={{ perspective: '600px' }}
        >
          <span className="text-gold-gradient block">{splitText('VAKA SPICES')}</span>
          <span className="text-warm-ivory block mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">
            {splitText('GRILL & TABLE')}
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-warm-ivory/60 text-lg md:text-xl tracking-[0.3em] uppercase font-light mb-12"
        >
          Fire. Flavor. Fine Dining.
        </p>

        {/* CTA Buttons */}
        <div ref={btnsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => handleScrollTo('#reservation')}
            className="magnetic-btn group relative px-10 py-4 bg-rich-gold text-matte-black font-semibold text-sm tracking-widest uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.3)]"
          >
            <span className="relative z-10">Reserve Table</span>
            <div className="absolute inset-0 bg-gold-light transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
          </button>
          <button
            onClick={() => handleScrollTo('#menu')}
            className="magnetic-btn group px-10 py-4 border border-rich-gold/40 text-rich-gold text-sm tracking-widest uppercase transition-all duration-300 hover:bg-rich-gold/10 hover:border-rich-gold/60"
          >
            Explore Menu
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-warm-ivory/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-rich-gold/50 to-transparent relative overflow-hidden">
          <div
            className="w-full h-4 bg-rich-gold absolute top-0"
            style={{
              animation: 'scrollDown 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollDown {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}