import React from 'react';
import { motion } from 'framer-motion';
import About from '../components/About';
import '../styles/Pages.css';

const AboutPage = () => {
  return (
    <motion.div 
      className="page about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="page-header">
        <motion.h1 
          className="page-title"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          About <span className="gradient-text">Me</span>
        </motion.h1>
        <motion.p 
          className="page-subtitle"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Get to know Duncan Kibet - Full Stack Developer & Designer
        </motion.p>
      </div>
      <About />
    </motion.div>
  );
};

export default AboutPage;
