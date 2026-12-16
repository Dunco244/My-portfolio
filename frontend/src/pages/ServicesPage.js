import React from 'react';
import { motion } from 'framer-motion';
import Services from '../components/Services';
import '../styles/Pages.css';

const ServicesPage = () => {
  return (
    <motion.div 
      className="page services-page"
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
          My <span className="gradient-text">Services</span>
        </motion.h1>
        <motion.p 
          className="page-subtitle"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Professional web development and design solutions
        </motion.p>
      </div>
      <Services />
    </motion.div>
  );
};

export default ServicesPage;
