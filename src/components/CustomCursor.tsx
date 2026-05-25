import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    let raf: number;
    const animate = () => {
      dotPos.current.x += (pos.current.x - dotPos.current.x) * 0.15;
      dotPos.current.y += (pos.current.y - dotPos.current.y) * 0.15;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${dotPos.current.x - 20}px, ${dotPos.current.y - 20}px)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const handleMouseEnter = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '1';
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = '1';
    };
    const handleMouseLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = '0';
    };

    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Hover effect on interactive elements
    const addHoverClass = () => {
      if (cursorRef.current) cursorRef.current.style.width = '50px';
      if (cursorRef.current) cursorRef.current.style.height = '50px';
      if (cursorRef.current) cursorRef.current.style.borderColor = 'rgba(212, 175, 55, 0.5)';
    };
    const removeHoverClass = () => {
      if (cursorRef.current) cursorRef.current.style.width = '40px';
      if (cursorRef.current) cursorRef.current.style.height = '40px';
      if (cursorRef.current) cursorRef.current.style.borderColor = 'rgba(212, 175, 55, 0.3)';
    };

    const interactives = document.querySelectorAll('a, button, input, textarea, .magnetic-btn, [role="button"]');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', addHoverClass);
      el.addEventListener('mouseleave', removeHoverClass);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(raf);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', addHoverClass);
        el.removeEventListener('mouseleave', removeHoverClass);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor"
        style={{
          width: '40px',
          height: '40px',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          borderRadius: '50%',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s, opacity 0.3s',
          opacity: 0,
        }}
      />
      <div
        ref={cursorDotRef}
        className="custom-cursor"
        style={{
          width: '8px',
          height: '8px',
          backgroundColor: '#D4AF37',
          borderRadius: '50%',
          transition: 'opacity 0.3s',
          opacity: 0,
        }}
      />
    </>
  );
}