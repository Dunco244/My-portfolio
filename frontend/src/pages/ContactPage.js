import React from 'react';
import { motion } from 'framer-motion';
import Contact from '../components/Contact';
import '../styles/Pages.css';

const ContactPage = () => {
  return (
    <motion.div 
      className="page contact-page"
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
          Get In <span className="gradient-text">Touch</span>
        </motion.h1>
        <motion.p 
          className="page-subtitle"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Let's work together on your next project
        </motion.p>
      </div>
      <Contact />
    </motion.div>
  );
};

export default ContactPage;
