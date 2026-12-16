# Backend API - DK Portfolio

Express.js backend API for the DK Portfolio website.

## 📁 Structure

```
backend/
├── config/
│   └── supabase.js      # Supabase client configuration
├── routes/
│   └── contact.js       # Contact form API routes
├── services/
│   ├── projectService.js    # Project CRUD operations
│   └── contactService.js    # Contact message operations
├── .env                 # Environment variables
├── index.js             # Express server entry point
└── package.json         # Dependencies and scripts
```

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Configure Environment
Copy `.env.example` to `.env` and update with your values:
```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_key
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_password
EMAIL_FROM=your_email@gmail.com
FRONTEND_URL=http://localhost:3000
```

### Run Development Server
```bash
npm run dev
```

Server will start on `http://localhost:5000`

## 📡 API Endpoints

### Health Check
```
GET /api/health
```

### Contact Form
```
POST /api/contact
```

## 🔧 Technologies

- **Express.js** - Web framework
- **Supabase** - Database and backend services
- **Nodemailer** - Email sending
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variable management

## 📝 Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

## 🔗 Related

- Main project: `../`
- Frontend: `../frontend/`
- Database: `../database/`
