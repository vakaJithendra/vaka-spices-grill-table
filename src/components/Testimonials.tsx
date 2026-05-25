import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Alexandra Chen',
    title: 'Food Critic, The Culinary Review',
    text: 'VAKA SPICES is a revelation. The interplay of fire and spice creates flavors that linger in memory long after the last bite. A truly transcendent dining experience.',
    rating: 5,
  },
  {
    name: 'James Harrington',
    title: 'Michelin Guide Inspector',
    text: 'Rarely does one encounter a restaurant that so perfectly balances tradition with innovation. The Royal Spice Grill alone is worth the journey.',
    rating: 5,
  },
  {
    name: 'Priya Mehta',
    title: 'Editor, Gourmet Living',
    text: 'From the moment you enter, VAKA envelops you in warmth and elegance. The butter chicken is the finest I\'ve tasted — rich, nuanced, and utterly divine.',
    rating: 5,
  },
  {
    name: 'Marcus Bellini',
    title: 'Celebrity Chef & Author',
    text: 'The spice alchemy at VAKA is unmatched. Each dish tells a story of heritage and mastery. This is dining elevated to an art form.',
    rating: 5,
  },
  {
    name: 'Sophie Laurent',
    title: 'Travel & Leisure Magazine',
    text: 'An extraordinary culinary journey. The ambiance, the service, the flavors — everything is orchestrated to perfection. VAKA sets a new standard.',
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonial-reveal',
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-matte-black via-deep-burgundy/5 to-matte-black" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="testimonial-reveal flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-rich-gold" />
            <span className="text-rich-gold text-xs tracking-[0.4em] uppercase font-light">
              Testimonials
            </span>
            <div className="w-12 h-px bg-rich-gold" />
          </div>
          <h2 className="testimonial-reveal font-[Playfair_Display] text-3xl md:text-5xl font-bold text-warm-ivory">
            Words of <span className="text-gold-gradient">Praise</span>
          </h2>
        </div>

        {/* Swiper */}
        <div className="testimonial-reveal">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop

className="pb-16"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="glass-light p-8 md:p-12 rounded-sm text-center max-w-3xl mx-auto">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-rich-gold"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <blockquote className="font-[Playfair_Display] text-lg md:text-xl lg:text-2xl text-warm-ivory/80 italic leading-relaxed mb-8">
                    "{t.text}"
                  </blockquote>

                  <div>
                    <div className="font-semibold text-warm-ivory tracking-wide">
                      {t.name}
                    </div>
                    <div className="text-rich-gold/60 text-sm mt-1">{t.title}</div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}