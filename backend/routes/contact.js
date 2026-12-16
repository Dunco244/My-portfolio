const express = require('express');
const router = express.Router();
const contactService = require('../services/contactService');
const { sendNotificationEmail, sendAutoReplyEmail } = require('../services/emailService');

// POST /api/contact - Handle contact form submissions
router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required'
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email address'
    });
  }

  // Get client info for spam prevention
  const clientInfo = {
    ip_address: req.ip || req.connection.remoteAddress,
    user_agent: req.headers['user-agent']
  };

  try {
    // Save to database first
    const saveResult = await contactService.saveMessage({
      name,
      email,
      subject,
      message,
      ...clientInfo
    });

    if (!saveResult.success) {
      console.error('Failed to save message to database:', saveResult.error);
      // Continue even if database save fails
    }

    // Send notification email to you using Brevo
    await sendNotificationEmail({ name, email, subject, message });

    // Send auto-reply to the sender using Brevo
    await sendAutoReplyEmail({ name, email });

    // Log success
    console.log('✅ Contact form submitted successfully:', {
      name,
      email,
      subject,
      timestamp: new Date().toISOString(),
      saved_to_db: saveResult.success
    });

    res.status(200).json({
      success: true,
      message: 'Message sent successfully! I will get back to you soon.'
    });

  } catch (error) {
    console.error('❌ Error processing contact form:', error);
    
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.'
    });
  }
});

// GET /api/contact/stats - Get contact statistics (for admin)
router.get('/stats', async (req, res) => {
  try {
    const stats = await contactService.getStatistics();
    res.json(stats);
  } catch (error) {
    console.error('Error fetching contact stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics'
    });
  }
});

// GET /api/contact - Get contact information
router.get('/', (req, res) => {
  res.json({
    success: true,
    contact: {
      name: 'Duncan Kibet',
      email: 'kibetdan202@gmail.com',
      phone: '+254 718 010 222',
      location: 'Nairobi & Kericho, Kenya',
      social: {
        github: 'https://github.com/dunkankibet',
        linkedin: 'https://linkedin.com/in/dunkankibet',
        twitter: 'https://twitter.com/dunkankibet'
      }
    }
  });
});

module.exports = router;
