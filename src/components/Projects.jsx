import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Plant Nursery Booking & Inventory',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop',
    description: 'A web-based Plant Nursery Booking & Inventory Management System using PHP and MySQL. Features include admin dashboard to manage plants, categories, stock levels, and customer booking with optimized database queries.',
    features: ['Admin Dashboard', 'Plant Management', 'Category Management', 'Stock Level Tracking', 'Customer Booking', 'Inventory Reports']
  },
  {
    title: 'Resume Builder',
    tags: ['PHP', 'MySQL', 'HTML/CSS'],
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop',
    description: 'A Resume Builder web app using PHP and MySQL. Users can create, edit, and manage professional resumes easily with a clean and user-friendly interface.',
    features: ['Create Resume', 'Edit Resume', 'Manage Resumes', 'Professional Templates', 'Export Options', 'User-friendly Interface']
  },
  {
    title: 'Movie Recommendation System',
    tags: ['React', 'Python', 'Pandas'],
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=600&fit=crop',
    description: 'A Netflix-style movie recommendation system using React, HTML, CSS, JavaScript, and Python. Implements content-based filtering with Pandas and Scikit-learn to recommend movies based on metadata.',
    features: ['Content-based Filtering', 'Movie Search', 'Movie Cards', 'Responsive UI', 'User Experience', 'Recommendation Engine']
  },
  {
    title: 'Airbnb Clone',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
    description: 'An Airbnb clone built using MERN stack. Users can add, view, edit, and delete listings with property details like title, location, and price. Features clean UI with responsive design.',
    features: ['Add Listings', 'View Listings', 'Edit Listings', 'Delete Listings', 'Property Details', 'Responsive Design']
  },
  {
    title: 'Shine - Jewelry Website',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop',
    description: 'A full-stack jewelry e-commerce website named "Shine" built with MERN stack. Features include elegant product catalog, shopping cart, checkout process, and comprehensive admin panel for managing products, orders, and customers.',
    features: ['Product Catalog', 'Shopping Cart', 'Checkout Process', 'Admin Panel', 'Order Management', 'Customer Management', 'Product Reviews', 'Search & Filter']
  }
];

const Projects = () => {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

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

      gsap.fromTo('.project-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 420;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section className="projects" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <p>Selected works showcasing my expertise</p>
        </div>
        
        <div className="projects-navigation">
          <button className="scroll-btn scroll-left" onClick={() => scroll('left')}>
            ←
          </button>
          
          <div className="projects-scroll-container" ref={scrollRef}>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <div 
                  className="project-card" 
                  key={index}
                  onClick={() => openModal(project)}
                >
                  <img src={project.image} alt={project.title} />
                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <div className="project-tags">
                      {project.tags.map((tag, i) => (
                        <span className="project-tag" key={i}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="scroll-btn scroll-right" onClick={() => scroll('right')}>
            →
          </button>
        </div>
      </div>

      {selectedProject && (
        <div className="project-modal" onClick={closeModal}>
          <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-image">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>
            <div className="modal-details">
              <h2>{selectedProject.title}</h2>
              <div className="project-tags">
                {selectedProject.tags.map((tag, i) => (
                  <span className="project-tag" key={i}>{tag}</span>
                ))}
              </div>
              <p className="modal-description">{selectedProject.description}</p>
              <div className="modal-features">
                <h4>Key Features</h4>
                <ul>
                  {selectedProject.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
