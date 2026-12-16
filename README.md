# DK Portfolio Website

A modern, responsive portfolio website built with React and Node.js, featuring a stunning UI with gradient colors and email-integrated contact form.

## ✅ **INTEGRATION STATUS: FULLY CONFIGURED**

Your portfolio is **100% ready** with:
- ✅ **React Frontend** - Running on port 3000
- ✅ **Express Backend API** - Running on port 5000
- ✅ **Email Notifications** - Working with Gmail SMTP
- ✅ **Professional Email Templates** - Notification + Auto-reply
- ✅ **Supabase Database** - Contact messages stored
- ✅ **CORS Enabled** - Frontend-backend communication configured
- ✅ **Email Test Passed** - Verified sending to kibetdan202@gmail.com

## 🚀 Quick Start

### Option 1: Automated Start (Recommended)
```powershell
# Run from project root - starts both servers
.\start-dev.ps1
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm start
```

**Access:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Health Check: http://localhost:5000/api/health

## 📧 Contact Form Features

When someone submits the contact form:

1. ✅ **You receive** - Professional notification email at `kibetdan202@gmail.com`
2. ✅ **Sender receives** - Automatic thank you email with your contact info
3. ✅ **Database saves** - Message stored in Supabase `contact_messages` table
4. ✅ **Easy reply** - Reply-to is set to sender's email

**Email Configuration:**
- Service: Gmail SMTP
- Host: smtp.gmail.com
- Port: 587 (TLS)
- Configured: ✅ App Password active

## 🧪 Testing

### Test Email System
```bash
cd backend
node test-email.js
```

### Test Contact Form
1. Start both servers
2. Open http://localhost:3000
3. Navigate to Contact section
4. Fill and submit form
5. Check kibetdan202@gmail.com inbox

**See detailed testing guide:** `INTEGRATION_TEST.md`

## 🎨 Features

- **Modern UI Design** - Beautiful purple/blue gradient color scheme with cyan accents
- **Floating Image Effect** - Animated profile image with glow effects and floating badges
- **Responsive Design** - Fully responsive across all devices
- **Smooth Animations** - Framer Motion animations throughout
- **Working Contact Form** - Email notifications + database storage
- **Projects Showcase** - Filterable project gallery
- **Skills Section** - Animated skill bars
- **Full Stack** - React frontend with Node.js/Express backend

## 🚀 Tech Stack

### Frontend
- React 18
- Framer Motion (animations)
- React Router DOM
- React Icons
- Axios
- CSS3 with custom properties

### Backend
- Node.js
- Express
- Nodemailer (email functionality)
- CORS
- dotenv

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd dk-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```
   Or manually:
   ```bash
   npm install
   cd client && npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your email credentials:
   ```
   PORT=5000
   NODE_ENV=development
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   ```

4. **Add your profile image**
   - Replace `public/images/profile.jpg` with your actual photo
   - Recommended size: 500x500px or larger (square format)

## 🎯 Running the Application

### Development Mode

**Run both frontend and backend together:**
```bash
npm run dev
```

**Or run separately:**

Frontend (port 3000):
```bash
npm run client
```

Backend (port 5000):
```bash
npm run server
```

### Production Build

```bash
cd client
npm run build
```

## 📁 Project Structure

```
dk-portfolio/
├── client/                 # React frontend
│   ├── public/
│   │   └── images/        # Your profile image goes here
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Navbar.js/css
│   │   │   ├── Hero.js/css
│   │   │   ├── About.js/css
│   │   │   ├── Services.js/css
│   │   │   ├── Projects.js/css
│   │   │   ├── Contact.js/css
│   │   │   └── Footer.js/css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                # Node.js backend
│   ├── routes/
│   │   └── contact.js    # Contact form route
│   └── index.js          # Server entry point
├── package.json          # Root package.json
├── .env.example          # Environment variables template
└── README.md
```

## 🎨 Customization

### Colors
Edit CSS variables in `client/src/index.css`:
```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --accent-cyan: #06b6d4;
  --accent-purple: #8b5cf6;
  /* ... more colors */
}
```

### Content
1. **Personal Information** - Update in each component
2. **Projects** - Edit the `projects` array in `Projects.js`
3. **Skills** - Edit the `skills` array in `About.js`
4. **Services** - Edit the `services` array in `Services.js`

### Email Configuration
For Gmail, you need to:
1. Enable 2-factor authentication
2. Generate an "App Password"
3. Use that password in your `.env` file

## 🌐 Deployment

### Frontend (Vercel/Netlify)
1. Build the client: `cd client && npm run build`
2. Deploy the `client/build` folder

### Backend (Heroku/Railway/Render)
1. Push your code to GitHub
2. Connect your repository to your hosting platform
3. Set environment variables
4. Deploy!

### Full Stack (Vercel)
- Configure `vercel.json` for serverless functions
- Deploy entire project

## 📝 API Endpoints

### POST /api/contact
Submit contact form
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "Hello, I'd like to work with you..."
}
```

### GET /api/health
Check server status

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Change PORT in .env file
PORT=5001
```

**Email not sending:**
- Check your email credentials
- Enable "Less secure app access" or use App Passwords
- Check spam folder

## 📄 License

MIT License - feel free to use this template for your portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**DK**
- Portfolio: [Your Website]
- GitHub: [@yourusername]
- LinkedIn: [Your LinkedIn]

---

Made with ❤️ using React & Node.js
