import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaPalette, FaLaptopCode, FaServer, FaMobileAlt, FaBolt, FaShieldAlt } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: FaPalette,
    title: 'Web Design',
    description: 'Beautiful, modern designs that capture your brand essence and engage your audience.'
  },
  {
    icon: FaLaptopCode,
    title: 'Frontend Development',
    description: 'Lightning-fast, responsive websites built with modern frameworks and best practices.'
  },
  {
    icon: FaServer,
    title: 'Backend Development',
    description: 'Robust server-side solutions with clean APIs and scalable architecture.'
  },
  {
    icon: FaMobileAlt,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.'
  },
  {
    icon: FaBolt,
    title: 'Performance',
    description: 'Optimization for speed, SEO, and accessibility to ensure your site performs at its best.'
  },
  {
    icon: FaShieldAlt,
    title: 'Security',
    description: 'Secure coding practices and protection against vulnerabilities and threats.'
  }
];

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.section-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: '.section-header',
            start: 'top 80%',
          }
        }
      );

      gsap.fromTo('.service-card',
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 75%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="services" id="services" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>My Services</h2>
          <p>Comprehensive solutions for your digital needs</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              className="service-card" 
              key={index}
              style={{ '--delay': `${index * 0.1}s` }}
            >
              <span className="service-icon"><service.icon /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
