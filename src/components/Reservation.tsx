import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Reservation() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '', email: '', guests: '', date: '', time: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reserve-reveal',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', guests: '', date: '', time: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      ref={sectionRef}
      id="reservation"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/interior-2.jpg"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-matte-black/85" />
      </div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rich-gold/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Info */}
          <div>
            <div className="reserve-reveal flex items-center gap-4 mb-6">
              <div className="w-16 h-px bg-rich-gold" />
              <span className="text-rich-gold text-xs tracking-[0.4em] uppercase font-light">
                Reservation
              </span>
            </div>

            <h2 className="reserve-reveal font-[Playfair_Display] text-3xl md:text-5xl font-bold text-warm-ivory leading-tight mb-6">
              Reserve Your
              <br />
              <span className="text-gold-gradient">Experience</span>
            </h2>

            <p className="reserve-reveal text-warm-ivory/50 leading-relaxed mb-10">
              Secure your place at VAKA SPICES GRILL & TABLE for an unforgettable
              dining journey. We recommend booking in advance for the best experience.
            </p>

            <div className="reserve-reveal space-y-4">
              {[
                { label: 'Lunch', time: '12:00 PM – 3:00 PM' },
                { label: 'Dinner', time: '6:00 PM – 11:00 PM' },
                { label: 'Sunday Brunch', time: '10:00 AM – 2:00 PM' },
              ].map((schedule) => (
                <div key={schedule.label} className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-rich-gold rounded-full" />
                  <span className="text-warm-ivory/70 text-sm">{schedule.label}</span>
                  <span className="text-warm-ivory/40 text-sm ml-auto">{schedule.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reserve-reveal">
            <div className="glass p-8 md:p-10 rounded-sm">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="font-[Playfair_Display] text-3xl font-bold text-rich-gold mb-4">
                    Thank You
                  </div>
                  <p className="text-warm-ivory/60">
                    Your reservation request has been received. We\'ll confirm shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="floating-label-group">
                    <input
                      type="text"
                      name="name"
                      placeholder=" "
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <label>Your Name</label>
                  </div>

                  <div className="floating-label-group">
                    <input
                      type="email"
                      name="email"
                      placeholder=" "
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <label>Email Address</label>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="floating-label-group">
                      <input
                        type="number"
                        name="guests"
                        placeholder=" "
                        min="1"
                        max="20"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                      />
                      <label>Guests</label>
                    </div>
                    <div className="floating-label-group">
                      <input
                        type="date"
                        name="date"
                        placeholder=" "
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="[color-scheme:dark]"
                      />
                      <label>Date</label>
                    </div>
                    <div className="floating-label-group">
                      <input
                        type="time"
                        name="time"
                        placeholder=" "
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="[color-scheme:dark]"
                      />
                      <label>Time</label>
                    </div>
                  </div>

                  <div className="floating-label-group">
                    <textarea
                      name="message"
                      placeholder=" "
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                    />
                    <label>Special Requests</label>
                  </div>

                  <button
                    type="submit"
                    className="magnetic-btn w-full py-4 bg-rich-gold text-matte-black font-semibold text-sm tracking-widest uppercase transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                  >
                    Reserve Now
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}