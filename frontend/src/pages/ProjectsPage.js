import React from 'react';
import { motion } from 'framer-motion';
import Projects from '../components/Projects';
import '../styles/Pages.css';

const ProjectsPage = () => {
  return (
    <motion.div 
      className="page projects-page"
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
          My <span className="gradient-text">Projects</span>
        </motion.h1>
        <motion.p 
          className="page-subtitle"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Showcase of my recent work and achievements
        </motion.p>
      </div>
      <Projects />
    </motion.div>
  );
};

export default ProjectsPage;
