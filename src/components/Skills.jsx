import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'React / Next.js', percent: 90 },
  { name: 'Node.js / Express', percent: 85 },
  { name: 'PHP / MySQL', percent: 85 },
  { name: 'MongoDB / Database', percent: 80 },
  { name: 'Python / Django', percent: 75 },
  { name: 'Bootstrap / Tailwind', percent: 85 },
];

const techTags = [
  'React', 'Next.js', 'Node.js', 'Express', 'PHP', 'MySQL', 
  'MongoDB', 'Python', 'Django', 'Bootstrap', 'JavaScript', 
  'TypeScript', 'HTML', 'CSS', 'REST APIs', 'Git'
];

const Skills = () => {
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

      gsap.fromTo('.skill-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 75%',
          }
        }
      );

      gsap.fromTo('.skill-fill',
        { width: 0 },
        {
          width: (i, target) => target.dataset.percent + '%',
          duration: 1.5,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 75%',
          }
        }
      );

      gsap.fromTo('.tech-tag',
        { opacity: 0, y: 20, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.tech-tags',
            start: 'top 90%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Skills & Expertise</h2>
          <p>Technologies I work with</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-item" key={index}>
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent">{skill.percent}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-fill" 
                  data-percent={skill.percent}
                  style={{ width: 0 }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div className="tech-tags">
          {techTags.map((tag, index) => (
            <span className="tech-tag" key={index}>{tag}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
