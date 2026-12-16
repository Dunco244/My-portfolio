const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const contactService = require('../services/contactService');

// Create nodemailer transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

// Email template for notification
const getNotificationEmailHTML = (name, email, subject, message) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .info-box { background: white; padding: 20px; margin: 15px 0; border-radius: 5px; border-left: 4px solid #667eea; }
        .info-box h3 { margin-top: 0; color: #667eea; }
        .info-row { margin: 10px 0; }
        .label { font-weight: bold; color: #666; }
        .message-box { background: white; padding: 20px; margin: 15px 0; border-radius: 5px; border: 1px solid #ddd; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📧 New Contact Form Message</h1>
          <p>You have received a new message from your portfolio website</p>
        </div>
        
        <div class="content">
          <div class="info-box">
            <h3>Contact Information</h3>
            <div class="info-row">
              <span class="label">Name:</span> ${name}
            </div>
            <div class="info-row">
              <span class="label">Email:</span> <a href="mailto:${email}">${email}</a>
            </div>
            <div class="info-row">
              <span class="label">Subject:</span> ${subject}
            </div>
            <div class="info-row">
              <span class="label">Date:</span> ${new Date().toLocaleString()}
            </div>
          </div>
          
          <div class="info-box">
            <h3>Message</h3>
            <div class="message-box">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <div class="footer">
            <p>This message was sent from your portfolio contact form</p>
            <p>Reply directly to <a href="mailto:${email}">${email}</a></p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Auto-reply email template
const getAutoReplyEmailHTML = (name) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .message { background: white; padding: 20px; margin: 15px 0; border-radius: 5px; }
        .footer { text-align: center; margin-top: 20px; padding-top: 20px; border-top: 2px solid #ddd; }
        .social-links { margin: 20px 0; }
        .social-links a { margin: 0 10px; color: #667eea; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Thank You for Contacting Me!</h1>
        </div>
        
        <div class="content">
          <div class="message">
            <p>Hi ${name},</p>
            
            <p>Thank you for reaching out! I have received your message and will get back to you as soon as possible.</p>
            
            <p>I typically respond within 24-48 hours. If your inquiry is urgent, feel free to reach out to me directly at <a href="mailto:kibetdan202@gmail.com">kibetdan202@gmail.com</a> or call me at <strong>+254 718 010 222</strong>.</p>
            
            <p>In the meantime, feel free to check out my portfolio and recent projects on my website.</p>
            
            <p>Best regards,<br>
            <strong>Duncan Kibet</strong><br>
            Full Stack Developer & Designer</p>
          </div>
          
          <div class="footer">
            <div class="social-links">
              <p>Connect with me:</p>
              <a href="mailto:kibetdan202@gmail.com">Email</a> |
              <a href="tel:+254718010222">Phone</a> |
              <a href="https://github.com/dunkankibet">GitHub</a> |
              <a href="https://linkedin.com/in/dunkankibet">LinkedIn</a>
            </div>
            <p style="font-size: 12px; color: #666;">
              📍 Nairobi & Kericho, Kenya
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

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

    // Send notification email to you
    const transporter = createTransporter();
    
    const notificationMailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `🔔 New Portfolio Contact: ${subject}`,
      html: getNotificationEmailHTML(name, email, subject, message)
    };

    await transporter.sendMail(notificationMailOptions);

    // Send auto-reply to the sender
    const autoReplyMailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: email,
      subject: `Thank you for contacting Duncan Kibet`,
      html: getAutoReplyEmailHTML(name)
    };

    await transporter.sendMail(autoReplyMailOptions);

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
    
    // More specific error messages
    let errorMessage = 'Failed to send message. Please try again later.';
    
    if (error.code === 'EAUTH') {
      errorMessage = 'Email configuration error. Please contact support.';
      console.error('⚠️ Email authentication failed. Check EMAIL_USER and EMAIL_PASSWORD in .env');
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Could not connect to email server. Please try again.';
    }

    res.status(500).json({
      success: false,
      message: errorMessage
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
