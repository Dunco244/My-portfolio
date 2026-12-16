import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com/Dunco244', name: 'GitHub' },
    { icon: <FaLinkedin />, url: 'https://linkedin.com/in/duncan-kibet', name: 'LinkedIn' },
    { icon: <FaTwitter />, url: 'https://twitter.com/dunkankibet', name: 'Twitter' },
    { icon: <FaEnvelope />, url: 'mailto:kibetdan202@gmail.com', name: 'Email' }
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleLinkClick = () => {
    window.scrollTo(0, 0);
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="footer-logo">
            <span className="logo-text">Duncan Kibet</span>
            <span className="logo-dot">.</span>
          </div>
          <p className="footer-description">
            Full Stack Developer passionate about creating exceptional digital experiences 
            through innovative design and powerful functionality.
          </p>
          <div className="footer-social">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                className="footer-social-link"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                aria-label={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <Link to={link.path} className="footer-link" onClick={handleLinkClick}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="footer-title">Get In Touch</h3>
          <ul className="footer-contact">
            <li>📧 kibetdan202@gmail.com</li>
            <li>📞 +254 718 010 222</li>
            <li>📍 Nairobi & Kericho, Kenya</li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="footer-copyright">
          © {currentYear} Duncan Kibet. Made with <FaHeart className="heart-icon" /> using React & Node.js
        </p>
      </motion.div>

      <div className="footer-decoration">
        <motion.div
          className="decoration-circle"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </footer>
  );
};

export default Footer;
