import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = titleRef.current.querySelectorAll('.char');
      
      gsap.fromTo(chars, 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.05, 
          ease: 'power4.out',
          delay: 0.5
        }
      );

      gsap.fromTo('.hero-subtitle',
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1, delay: 1.2, ease: 'power3.out' }
      );

      gsap.fromTo('.scroll-indicator',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 1.5 }
      );

      gsap.fromTo('.hero-shape',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 0.3, duration: 1.5, stagger: 0.3, ease: 'power2.out', delay: 0.2 }
      );

      gsap.to('.hero-shape', {
        y: -50,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.5
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const title = "Full Stack   Developer";

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-bg">
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title" ref={titleRef}>
          {title.split('').map((char, index) => (
            <span key={index} className="char">
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>
        <p className="hero-subtitle">
          Building powerful web solutions with <span>energy</span> & excellence
        </p>
      </div>
      <div className="scroll-indicator">
        <span>SCROLL</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
