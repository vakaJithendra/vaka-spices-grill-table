import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Location() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.location-reveal',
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
      id="contact"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-matte-black" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rich-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="location-reveal flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-rich-gold" />
            <span className="text-rich-gold text-xs tracking-[0.4em] uppercase font-light">
              Find Us
            </span>
            <div className="w-12 h-px bg-rich-gold" />
          </div>
          <h2 className="location-reveal font-[Playfair_Display] text-3xl md:text-5xl font-bold text-warm-ivory">
            Location & <span className="text-gold-gradient">Contact</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="location-reveal relative overflow-hidden rounded-sm h-[400px]">
            <div className="absolute inset-0 bg-deep-burgundy/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.097745634768!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064e2b1c8c5%3A0x1234567890!2sSan+Francisco%2C+CA!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(0.9)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="VAKA Spices Location"
              />
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="location-reveal glass-light p-8 rounded-sm">
              <h3 className="font-[Playfair_Display] text-xl font-semibold text-warm-ivory mb-6">
                Get in Touch
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-rich-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-warm-ivory/70 text-sm">Address</div>
                    <div className="text-warm-ivory/50 text-sm mt-1">
                      42 Spice Lane, Financial District<br />San Francisco, CA 94104
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-rich-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-warm-ivory/70 text-sm">Phone</div>
                    <div className="text-warm-ivory/50 text-sm mt-1">+1 (415) 555-VAKA</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-rich-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-warm-ivory/70 text-sm">Email</div>
                    <div className="text-warm-ivory/50 text-sm mt-1">reserve@vakaspices.com</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="location-reveal glass-light p-8 rounded-sm">
              <h3 className="font-[Playfair_Display] text-xl font-semibold text-warm-ivory mb-6">
                Opening Hours
              </h3>
              <div className="space-y-3">
                {[
                  { day: 'Monday – Friday', hours: '12:00 PM – 11:00 PM' },
                  { day: 'Saturday', hours: '11:00 AM – 12:00 AM' },
                  { day: 'Sunday', hours: '10:00 AM – 10:00 PM' },
                ].map((schedule) => (
                  <div key={schedule.day} className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-rich-gold/60 flex-shrink-0" />
                    <span className="text-warm-ivory/60 text-sm">{schedule.day}</span>
                    <span className="text-warm-ivory/40 text-sm ml-auto">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="location-reveal flex items-center gap-4">
              <span className="text-warm-ivory/40 text-sm">Follow Us</span>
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
                    className="w-10 h-10 border border-rich-gold/20 rounded-sm flex items-center justify-center text-rich-gold/60 hover:text-rich-gold hover:border-rich-gold/50 transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}