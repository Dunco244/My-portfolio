import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com/Dunco244', name: 'GitHub' },
    { icon: <FaLinkedin />, url: 'https://linkedin.com/in/duncan-kibet', name: 'LinkedIn' },
    { icon: <FaTwitter />, url: 'https://twitter.com/dunkankibet', name: 'Twitter' },
    { icon: <FaEnvelope />, url: 'mailto:kibetdan202@gmail.com', name: 'Email' }
  ];

  return (
    <section className="hero">
      <motion.div
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-content" variants={itemVariants}>
          <motion.div className="hero-tag" variants={itemVariants}>
            <span className="tag-dot"></span>
            Available for Work
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Hello, I'm <span className="gradient-text">Duncan Kibet</span>
          </motion.h1>

          <motion.h2 className="hero-subtitle" variants={itemVariants}>
            Full Stack Developer & Designer
          </motion.h2>

          <motion.p className="hero-description" variants={itemVariants}>
            I craft exceptional digital experiences that blend innovative design 
            with powerful functionality. Specializing in modern web technologies 
            and creating solutions that drive results.
          </motion.p>

          <motion.div className="hero-stats" variants={itemVariants}>
            <div className="stat-item">
              <h3 className="stat-number">6+</h3>
              <p className="stat-label">Projects Completed</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h3 className="stat-number">1+</h3>
              <p className="stat-label">Years Experience</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h3 className="stat-number">10+</h3>
              <p className="stat-label">Happy Clients</p>
            </div>
          </motion.div>

          <motion.div className="hero-buttons" variants={itemVariants}>
            <Link to="/projects">
              <motion.button
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.button>
            </Link>
            <Link to="/contact">
              <motion.button
                className="btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.button>
            </Link>
          </motion.div>

          <motion.div className="hero-social" variants={itemVariants}>
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                className="social-link"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                aria-label={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-container"
          variants={imageVariants}
        >
          <motion.div
            className="floating-image"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0, -5, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="image-glow"></div>
            <img
              src="/images/profile.jpg"
              alt="DK Portfolio"
              className="hero-image"
            />
            <motion.div
              className="image-ring"
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            ></motion.div>
          </motion.div>

          <motion.div
            className="floating-badge badge-1"
            animate={{
              y: [0, -15, 0],
              x: [0, 10, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <span className="badge-icon">💼</span>
            <span className="badge-text">Open to Work</span>
          </motion.div>

          <motion.div
            className="floating-badge badge-2"
            animate={{
              y: [0, 15, 0],
              x: [0, -10, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            <span className="badge-icon">🚀</span>
            <span className="badge-text">Full Stack</span>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="scroll-line"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
