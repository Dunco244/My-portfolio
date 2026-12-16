import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaPaintBrush, FaRocket, FaLightbulb } from 'react-icons/fa';
import './About.css';

const About = () => {
  const skills = [
    { name: 'React', level: 95, color: '#61dafb' },
    { name: 'Node.js', level: 90, color: '#68a063' },
    { name: 'TypeScript', level: 88, color: '#3178c6' },
    { name: 'MongoDB', level: 85, color: '#4db33d' },
    { name: 'Python', level: 82, color: '#3776ab' },
    { name: 'UI/UX Design', level: 90, color: '#ff61f6' }
  ];

  const qualities = [
    { icon: <FaCode />, title: 'Clean Code', desc: 'Writing maintainable and scalable code' },
    { icon: <FaPaintBrush />, title: 'Modern Design', desc: 'Creating beautiful user interfaces' },
    { icon: <FaRocket />, title: 'Performance', desc: 'Optimized for speed and efficiency' },
    { icon: <FaLightbulb />, title: 'Innovation', desc: 'Always learning new technologies' }
  ];

  return (
    <section className="about">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        <p className="section-subtitle">Get to know me better</p>
      </motion.div>

      <div className="about-container">
        <motion.div
          className="about-image-section"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="about-card">
            <div className="card-glow"></div>
            <div className="about-image-wrapper">
              <img src="/images/profile.jpg" alt="About DK" className="about-image" />
            </div>
            <div className="about-info">
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <p className="info-label">Location</p>
                  <p className="info-value">Nairobi & Kericho, Kenya</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <p className="info-label">Phone Number</p>
                  <p className="info-value">+254 718 010 222</p>
                </div>
              </div>
              <motion.button
                className="download-cv-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download CV
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="about-content-section"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="about-heading">Full Stack Developer & Creative Designer</h3>
          <p className="about-text">
            Hello! I'm Duncan Kibet, a passionate full-stack developer focused on building 
            modern, responsive applications with cutting-edge technologies. I specialize 
            in creating seamless digital experiences that merge innovative design 
            with exceptional functionality using React, Node.js, and modern web frameworks.
          </p>
          <p className="about-text">
            With over 1 year of hands-on experience in web development, I've built 
            impactful solutions including e-commerce platforms, government civic 
            engagement systems, and farm-to-table ordering applications. My passion 
            for technology drives me to constantly learn, adapt to new challenges, 
            and deliver high-quality solutions that make a real difference.
          </p>

          <div className="qualities-grid">
            {qualities.map((quality, index) => (
              <motion.div
                key={index}
                className="quality-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="quality-icon">{quality.icon}</div>
                <h4 className="quality-title">{quality.title}</h4>
                <p className="quality-desc">{quality.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="skills-section">
            <h4 className="skills-heading">Technical Skills</h4>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="skill-item"
                  initial={{ opacity: 0, width: 0 }}
                  whileInView={{ opacity: 1, width: '100%' }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-progress"
                      style={{ backgroundColor: skill.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
