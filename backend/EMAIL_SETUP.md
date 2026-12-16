# 📧 Email Notification Setup Guide

Complete guide to set up email notifications for your portfolio contact form.

---

## ✅ Current Configuration

Your email is already configured in `backend/.env`:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=kibetdan202@gmail.com
EMAIL_PASSWORD=irgsnxcusrcagaom  # App Password
EMAIL_FROM=kibetdan202@gmail.com
```

---

## 🎯 What You Get

When someone fills out your contact form:

### 1. **Notification Email (To You)**
You receive a beautifully formatted email with:
- ✅ Sender's name and email
- ✅ Subject line
- ✅ Full message
- ✅ Timestamp
- ✅ Reply-to set to sender's email (click reply to respond)

### 2. **Auto-Reply Email (To Sender)**
The person who contacted you receives:
- ✅ Thank you message
- ✅ Your contact information
- ✅ Expected response time
- ✅ Social media links
- ✅ Professional branded email

### 3. **Database Storage**
All messages are saved to Supabase:
- ✅ Full message details
- ✅ Read/unread status tracking
- ✅ Spam prevention (IP and user agent)
- ✅ Reply tracking

---

## 🧪 Test Your Email Setup

### Step 1: Test Email Configuration

Run this command from the backend folder:

```bash
cd backend
node test-email.js
```

**Expected Output:**
```
🔧 Testing Email Configuration...

Environment Variables:
  EMAIL_HOST: smtp.gmail.com
  EMAIL_PORT: 587
  EMAIL_USER: kibetdan202@gmail.com
  EMAIL_PASSWORD: ✅ SET
  EMAIL_FROM: kibetdan202@gmail.com

📧 Sending test email...

Verifying SMTP connection...
✅ SMTP connection verified

✅ Test email sent successfully!
📬 Message ID: <some-id@gmail.com>
📧 Check your inbox at: kibetdan202@gmail.com

🎉 Your email configuration is working correctly!
```

**Check your inbox** - you should receive a test email!

### Step 2: Test Contact Form API

Start the backend server:

```bash
cd backend
npm run dev
```

Test the contact endpoint using curl or Postman:

```bash
curl -X POST http://localhost:5000/api/contact ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"subject\":\"Test Message\",\"message\":\"This is a test message from the contact form.\"}"
```

You should receive:
1. ✅ API response: `{"success": true, "message": "Message sent successfully!"}`
2. ✅ Notification email to kibetdan202@gmail.com
3. ✅ Auto-reply to test@example.com

---

## 📧 Email Templates

### Notification Email (What You Receive)

```
Subject: 🔔 New Portfolio Contact: [Subject]

┌─────────────────────────────────────┐
│ 📧 New Contact Form Message         │
└─────────────────────────────────────┘

Contact Information:
━━━━━━━━━━━━━━━━━━━
Name: [Sender Name]
Email: [sender@email.com]
Subject: [Message Subject]
Date: [Timestamp]

Message:
━━━━━━━━━━━━━━━━━━━
[Full message content here]

Reply directly to sender@email.com
```

### Auto-Reply Email (What Sender Receives)

```
Subject: Thank you for contacting Duncan Kibet

┌─────────────────────────────────────┐
│ ✅ Thank You for Contacting Me!     │
└─────────────────────────────────────┘

Hi [Name],

Thank you for reaching out! I have received 
your message and will get back to you as soon 
as possible.

I typically respond within 24-48 hours.

Best regards,
Duncan Kibet
Full Stack Developer & Designer

📧 kibetdan202@gmail.com
📞 +254 718 010 222
📍 Nairobi & Kericho, Kenya
```

---

## 🔧 Configuration Details

### Gmail App Password Setup

Your Gmail App Password is already configured: `irgsnxcusrcagaom`

**How Gmail App Passwords Work:**
1. They're 16-character passwords for apps
2. More secure than using your regular password
3. Can be revoked individually
4. Specific to your portfolio app

**To generate a new one (if needed):**
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" as the app
3. Select "Other" as the device
4. Name it "Portfolio Contact Form"
5. Click "Generate"
6. Copy the 16-character password to `EMAIL_PASSWORD`

### SMTP Settings Explained

```env
EMAIL_HOST=smtp.gmail.com    # Gmail's SMTP server
EMAIL_PORT=587               # TLS port (secure)
EMAIL_USER=your@gmail.com    # Your Gmail address
EMAIL_PASSWORD=xxxxx         # 16-char App Password
EMAIL_FROM=your@gmail.com    # "From" address in emails
```

**Alternative Ports:**
- **Port 587** - TLS (recommended) ✅
- **Port 465** - SSL (also works)
- **Port 25** - Not recommended

---

## 🚨 Troubleshooting

### Issue: "EAUTH - Authentication failed"

**Solution:**
1. Verify you're using an **App Password**, not your Gmail password
2. Check the App Password has no spaces
3. Generate a new App Password if needed
4. Update `EMAIL_PASSWORD` in `.env`

### Issue: "ECONNECTION - Connection timeout"

**Solution:**
1. Check your internet connection
2. Verify firewall isn't blocking port 587
3. Try port 465 instead (update `EMAIL_PORT`)
4. If using port 465, add `EMAIL_SECURE=true`

### Issue: "Email sent but not received"

**Solution:**
1. Check spam/junk folder
2. Verify `EMAIL_FROM` matches `EMAIL_USER`
3. Wait a few minutes (server delays)
4. Check Gmail's "Sent" folder

### Issue: "550 5.7.1 Relay access denied"

**Solution:**
1. `EMAIL_FROM` must match authenticated email
2. Use your Gmail address as `EMAIL_FROM`

### Issue: Test email works but contact form doesn't

**Solution:**
1. Check backend server is running: `npm run dev`
2. Verify frontend is hitting correct API: `http://localhost:5000/api/contact`
3. Check browser console for errors
4. Check backend logs for error messages

---

## 📊 Email Features

### Spam Prevention
- ✅ IP address logging
- ✅ User agent tracking
- ✅ Email validation
- ✅ Required field validation
- ✅ Database logging for review

### Professional Features
- ✅ HTML email templates
- ✅ Mobile-responsive design
- ✅ Gradient headers
- ✅ Professional formatting
- ✅ Social media links
- ✅ Reply-to functionality

### Reliability
- ✅ Error handling
- ✅ Specific error messages
- ✅ Database backup (Supabase)
- ✅ Email confirmation
- ✅ Auto-retry logic

---

## 🎨 Customizing Email Templates

Email templates are in `backend/routes/contact.js`:

### Notification Email
Function: `getNotificationEmailHTML(name, email, subject, message)`

### Auto-Reply Email
Function: `getAutoReplyEmailHTML(name)`

**To customize:**
1. Open `backend/routes/contact.js`
2. Find the template functions
3. Edit HTML/CSS as needed
4. Save and restart server

---

## 📈 Monitoring & Analytics

### View Contact Statistics

GET endpoint available:
```
GET http://localhost:5000/api/contact/stats
```

Returns:
```json
{
  "success": true,
  "data": {
    "total": 50,
    "unread": 12,
    "read": 38,
    "replied": 25,
    "pending": 25
  }
}
```

### Check Database

All messages saved to Supabase `contact_messages` table:
- View in Supabase Dashboard → Table Editor
- Track read/unread status
- Mark as replied
- Export for backup

---

## ✅ Verification Checklist

Before going live:

- [ ] Run `node test-email.js` successfully
- [ ] Received test email in inbox
- [ ] Test contact form from frontend
- [ ] Received notification email
- [ ] Verified auto-reply sent to test address
- [ ] Checked message saved in Supabase
- [ ] Reply-to works when clicking reply
- [ ] Email looks good on mobile
- [ ] Spam folder checked
- [ ] Error handling tested

---

## 🚀 You're All Set!

Your contact form email system is configured and ready to use!

**What happens when someone contacts you:**

1. 📝 Form submitted on website
2. 💾 Message saved to Supabase database
3. 📧 You receive notification email
4. 📨 Sender receives auto-reply
5. 📊 Statistics updated
6. ✅ Success message shown to user

**Next Steps:**
1. Run the test: `node test-email.js`
2. Start the server: `npm run dev`
3. Test the contact form
4. Verify emails received
5. Customize templates if needed

---

## 📞 Need Help?

If you encounter issues:
1. Check this guide's troubleshooting section
2. Run the test script for diagnostics
3. Check backend console for error logs
4. Verify .env configuration
5. Check Gmail App Password status

**Email Configuration:**
- ✅ Gmail App Password configured
- ✅ SMTP settings correct
- ✅ Templates professional
- ✅ Auto-reply enabled
- ✅ Database integration ready

**Happy emailing! 📧**
