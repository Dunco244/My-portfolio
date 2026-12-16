import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaMobile, FaPalette, FaServer, FaRocket, FaCogs } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Creating responsive and dynamic websites using modern frameworks like React, Vue, and Angular with clean, maintainable code.',
      technologies: ['React', 'Vue.js', 'Angular', 'Next.js']
    },
    {
      icon: <FaMobile />,
      title: 'Mobile Development',
      description: 'Building cross-platform mobile applications with React Native and Flutter for iOS and Android platforms.',
      technologies: ['React Native', 'Flutter', 'iOS', 'Android']
    },
    {
      icon: <FaServer />,
      title: 'Backend Development',
      description: 'Developing robust server-side applications and RESTful APIs using Node.js, Express, and various databases.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL']
    },
    {
      icon: <FaPalette />,
      title: 'UI/UX Design',
      description: 'Designing intuitive and engaging user interfaces with focus on user experience, accessibility, and modern design principles.',
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'Photoshop']
    },
    {
      icon: <FaRocket />,
      title: 'Performance Optimization',
      description: 'Optimizing web applications for maximum speed and efficiency, ensuring fast load times and smooth user experience.',
      technologies: ['Lighthouse', 'Webpack', 'Vite', 'CDN']
    },
    {
      icon: <FaCogs />,
      title: 'DevOps & Deployment',
      description: 'Setting up CI/CD pipelines, containerization, and cloud deployment for scalable and reliable applications.',
      technologies: ['Docker', 'AWS', 'Azure', 'GitHub Actions']
    }
  ];

  return (
    <section className="services">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">My <span className="gradient-text">Services</span></h2>
        <p className="section-subtitle">What I offer to clients</p>
      </motion.div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="service-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
          >
            <div className="service-card-inner">
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
                <div className="icon-glow"></div>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-tech">
                {service.technologies.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
