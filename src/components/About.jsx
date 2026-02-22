import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-image img',
        { clipPath: 'inset(0 100% 0 0)' },
        { 
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.5,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.about-image',
            start: 'top 80%',
          }
        }
      );

      gsap.fromTo('.about-image img',
        { scale: 1.1 },
        { 
          scale: 1,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: '.about-image',
            start: 'top 80%',
          }
        }
      );

      gsap.fromTo('.about-content h2',
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
          }
        }
      );

      gsap.fromTo('.about-content p',
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          delay: 0.2,
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
          }
        }
      );

      gsap.fromTo('.stat',
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.about-stats',
            start: 'top 85%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <img 
              src="https://as2.ftcdn.net/v2/jpg/07/78/33/73/1000_F_778337308_Df9ifwfSsjaDwah7wFXRVHawSn8euos1.jpg" 
              alt="Developer" 
              className="developer-img"
            />
          </div>
          <div className="about-content">
            <h2>About <span>Me</span></h2>
            <p>
              I'm a passionate Full Stack Developer with expertise in building 
              powerful web solutions. From frontend elegance to backend robustness, 
              I craft digital experiences that energize and inspire. Let's build 
              something amazing together!
            </p>
            <div className="about-stats">
              <div className="stat">
                <div className="stat-number" data-target="5">0</div>
                <div className="stat-label">Years Coding</div>
              </div>
              <div className="stat">
                <div className="stat-number" data-target="8">0</div>
                <div className="stat-label">Projects Done</div>
              </div>
              <div className="stat">
                <div className="stat-number" data-target="5">0</div>
                <div className="stat-label">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
