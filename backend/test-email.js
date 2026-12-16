/**
 * Email Configuration Test Script
 * Run this to verify your email setup is working
 * 
 * Usage: node test-email.js
 */

require('dotenv').config();
const nodemailer = require('nodemailer');

console.log('🔧 Testing Email Configuration...\n');
console.log('Nodemailer version:', nodemailer.version || 'unknown');
console.log('Nodemailer type:', typeof nodemailer);
console.log('');

// Check environment variables
console.log('Environment Variables:');
console.log('  EMAIL_HOST:', process.env.EMAIL_HOST || '❌ NOT SET');
console.log('  EMAIL_PORT:', process.env.EMAIL_PORT || '❌ NOT SET');
console.log('  EMAIL_USER:', process.env.EMAIL_USER || '❌ NOT SET');
console.log('  EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? '✅ SET' : '❌ NOT SET');
console.log('  EMAIL_FROM:', process.env.EMAIL_FROM || '❌ NOT SET');
console.log('');

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
  console.error('❌ ERROR: EMAIL_USER or EMAIL_PASSWORD not set in .env file');
  process.exit(1);
}

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Test email HTML
const testEmailHTML = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
    .success { background: #d4edda; color: #155724; padding: 15px; border-radius: 5px; margin: 15px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✅ Email Test Successful!</h1>
    </div>
    <div class="content">
      <div class="success">
        <strong>Congratulations!</strong> Your email configuration is working correctly.
      </div>
      <p>This is a test email from your DK Portfolio contact form system.</p>
      <p><strong>Configuration Details:</strong></p>
      <ul>
        <li>Host: ${process.env.EMAIL_HOST}</li>
        <li>Port: ${process.env.EMAIL_PORT}</li>
        <li>From: ${process.env.EMAIL_FROM}</li>
        <li>Time: ${new Date().toLocaleString()}</li>
      </ul>
      <p>Your contact form is now ready to receive and send emails!</p>
    </div>
  </div>
</body>
</html>
`;

// Send test email
async function sendTestEmail() {
  console.log('📧 Sending test email...\n');
  
  try {
    // Verify connection
    console.log('Verifying SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP connection verified\n');

    // Send email
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: '✅ Portfolio Contact Form - Email Test',
      html: testEmailHTML
    });

    console.log('✅ Test email sent successfully!');
    console.log('📬 Message ID:', info.messageId);
    console.log('📧 Check your inbox at:', process.env.EMAIL_USER);
    console.log('\n🎉 Your email configuration is working correctly!');
    console.log('You can now receive contact form notifications.\n');

  } catch (error) {
    console.error('\n❌ Error sending test email:', error.message);
    
    if (error.code === 'EAUTH') {
      console.error('\n⚠️  Authentication failed!');
      console.error('Possible solutions:');
      console.error('1. Make sure you\'re using an App Password, not your regular Gmail password');
      console.error('2. Enable "Less secure app access" in Gmail (not recommended)');
      console.error('3. Verify your EMAIL_USER and EMAIL_PASSWORD in .env file');
      console.error('4. Check https://myaccount.google.com/apppasswords to generate App Password\n');
    } else if (error.code === 'ECONNECTION' || error.code === 'ETIMEDOUT') {
      console.error('\n⚠️  Connection failed!');
      console.error('Possible solutions:');
      console.error('1. Check your internet connection');
      console.error('2. Verify EMAIL_HOST and EMAIL_PORT are correct');
      console.error('3. Check if your firewall is blocking port', process.env.EMAIL_PORT);
      console.error('4. Try using port 465 with secure: true\n');
    } else {
      console.error('\nFull error:', error);
    }
    
    process.exit(1);
  }
}

// Run the test
sendTestEmail();
