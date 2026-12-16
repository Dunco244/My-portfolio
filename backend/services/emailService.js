const brevo = require('@getbrevo/brevo');

// Initialize Brevo API client
let apiInstance = new brevo.TransactionalEmailsApi();
apiInstance.setApiKey(
  brevo.TransactionalEmailsApiApiKeys.apiKey,
  process.env.BREVO_API_KEY
);

/**
 * Send notification email to you when someone contacts you
 */
async function sendNotificationEmail(contactData) {
  const { name, email, subject, message } = contactData;

  const sendSmtpEmail = new brevo.SendSmtpEmail();

  sendSmtpEmail.subject = `🔔 New Portfolio Contact: ${subject}`;
  sendSmtpEmail.to = [{ email: process.env.EMAIL_USER, name: 'Duncan Kibet' }];
  sendSmtpEmail.sender = { name: 'DK Portfolio', email: process.env.EMAIL_USER };
  sendSmtpEmail.replyTo = { email: email, name: name };
  sendSmtpEmail.htmlContent = `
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

  try {
    const data = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('✅ Notification email sent:', data.messageId);
    return { success: true, messageId: data.messageId };
  } catch (error) {
    console.error('❌ Error sending notification email:', error);
    throw error;
  }
}

/**
 * Send auto-reply email to the person who contacted you
 */
async function sendAutoReplyEmail(contactData) {
  const { name, email } = contactData;

  const sendSmtpEmail = new brevo.SendSmtpEmail();

  sendSmtpEmail.subject = 'Thank you for contacting Duncan Kibet';
  sendSmtpEmail.to = [{ email: email, name: name }];
  sendSmtpEmail.sender = { name: 'Duncan Kibet', email: process.env.EMAIL_USER };
  sendSmtpEmail.htmlContent = `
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

  try {
    const data = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('✅ Auto-reply email sent:', data.messageId);
    return { success: true, messageId: data.messageId };
  } catch (error) {
    console.error('❌ Error sending auto-reply email:', error);
    throw error;
  }
}

module.exports = {
  sendNotificationEmail,
  sendAutoReplyEmail
};
