# 🚀 Supabase Setup Guide for DK Portfolio

Complete step-by-step guide to set up Supabase database for your portfolio website.

## 📋 Prerequisites

- Supabase account (free tier available)
- Your Supabase project URL: `https://hihvoycumabgveasolwp.supabase.co`

## 🎯 Step-by-Step Setup

### Step 1: Access Supabase Dashboard

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Log in with your account
3. Select your project (the one with URL: hihvoycumabgveasolwp.supabase.co)

### Step 2: Create Database Schema

1. In the left sidebar, click on **SQL Editor**
2. Click **New Query** button (top right)
3. Open the file `database/schema.sql` from your project
4. Copy ALL the content from that file
5. Paste it into the Supabase SQL Editor
6. Click **Run** button (or press `Ctrl+Enter`)
7. Wait for success message: "Success. No rows returned"

This creates:
- ✅ 8 tables (projects, services, skills, etc.)
- ✅ Indexes for performance
- ✅ Auto-update triggers
- ✅ Row Level Security policies

### Step 3: Add Sample Data (Optional but Recommended)

1. Still in **SQL Editor**, click **New Query** again
2. Open the file `database/seed.sql` from your project
3. Copy ALL the content
4. Paste it into the SQL editor
5. Click **Run**
6. You should see a table showing counts:
   ```
   Projects count: 6
   Services count: 6
   Skills count: 12
   Testimonials count: 4
   Site settings count: 15
   ```

### Step 4: Get Your API Keys

1. In the left sidebar, click **Settings** (bottom)
2. Click **API** from the settings menu
3. You'll see two important sections:

#### Project URL
Already have: `https://hihvoycumabgveasolwp.supabase.co`

#### API Keys
Copy these two keys:

**anon public key** - Example format:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIs...
```
(This is safe to use in frontend/browser)

**service_role key** - Example format:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIs...
```
(⚠️ NEVER expose this in frontend! Backend only!)

### Step 5: Update Environment Variables

#### Backend Environment (.env in root directory)

1. Copy `.env.example` to `.env`:
   ```cmd
   copy .env.example .env
   ```

2. Open `.env` and update with your keys:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Supabase Configuration
   SUPABASE_URL=https://hihvoycumabgveasolwp.supabase.co
   SUPABASE_ANON_KEY=your_actual_anon_key_here
   SUPABASE_SERVICE_KEY=your_actual_service_role_key_here

   # Email Configuration
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=kibetdan202@gmail.com
   EMAIL_PASSWORD=your_gmail_app_password
   EMAIL_FROM=kibetdan202@gmail.com

   # Frontend URL
   FRONTEND_URL=http://localhost:3000
   ```

#### Frontend Environment (frontend/.env)

1. Copy the example file:
   ```cmd
   cd frontend
   copy .env.example .env
   ```

2. Open `frontend/.env` and update:
   ```env
   REACT_APP_SUPABASE_URL=https://hihvoycumabgveasolwp.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=your_actual_anon_key_here
   REACT_APP_API_URL=http://localhost:5000/api
   ```

### Step 6: Install Supabase Client Libraries

Install dependencies for both backend and frontend:

```cmd
# Install backend dependencies (from root)
npm install

# Install frontend dependencies
cd frontend
npm install
```

This installs `@supabase/supabase-js` in both projects.

### Step 7: Verify Setup

Test that everything works:

1. **Check Database Tables:**
   - In Supabase Dashboard → Table Editor
   - You should see all 8 tables with data

2. **Test Backend Connection:**
   - The backend services are ready in `backend/services/`
   - Start backend: `npm run server`

3. **Test Frontend Connection:**
   - Config file ready at `frontend/src/config/supabase.js`
   - Start frontend: `cd frontend && npm start`

## 📦 What's Been Created

### Database Files
```
database/
├── schema.sql          # Database structure
├── seed.sql           # Sample data
└── README.md          # Database documentation
```

### Backend Files
```
backend/
├── config/
│   └── supabase.js              # Supabase client (service role)
└── services/
    ├── projectService.js        # Project CRUD operations
    └── contactService.js        # Contact message operations
```

### Frontend Files
```
frontend/src/
└── config/
    └── supabase.js              # Supabase client (anon key)
```

### Configuration Files
```
.env.example                     # Backend env template
frontend/.env.example            # Frontend env template
```

## 🔐 Security Notes

### ✅ Safe for Frontend (Browser)
- `REACT_APP_SUPABASE_URL`
- `REACT_APP_SUPABASE_ANON_KEY`
- `REACT_APP_API_URL`

### ⚠️ Backend Only (NEVER in Frontend)
- `SUPABASE_SERVICE_KEY`
- `EMAIL_PASSWORD`
- Any service keys or secrets

### Row Level Security (RLS)
Your database has RLS enabled:
- Public can READ: projects, services, skills, testimonials
- Public can INSERT: contact messages, analytics
- Public CANNOT: update or delete any data
- Admin operations require authentication setup

## 🎨 Database Structure Overview

| Table | Purpose | Key Features |
|-------|---------|--------------|
| **projects** | Portfolio projects | Categories, tech stack, links |
| **services** | Services offered | Icons, technologies |
| **contact_messages** | Contact form | Read/replied tracking |
| **skills** | Technical skills | Levels 0-100, categories |
| **testimonials** | Client reviews | Ratings, featured flag |
| **blog_posts** | Blog articles | Publish status, views |
| **analytics** | Page tracking | Views, referrers |
| **site_settings** | Config values | Key-value pairs |

## 🔄 Next Steps

1. ✅ Database schema created
2. ✅ Sample data loaded
3. ✅ API keys configured
4. ✅ Supabase clients set up
5. ⏭️ **Update backend routes** to use Supabase services
6. ⏭️ **Update frontend components** to fetch from Supabase
7. ⏭️ **Set up image storage** in Supabase Storage
8. ⏭️ **Build admin panel** for content management
9. ⏭️ **Deploy to production**

## 📚 Useful Commands

### View All Projects
```sql
SELECT * FROM projects ORDER BY order_index;
```

### Get Unread Messages
```sql
SELECT * FROM contact_messages WHERE read = false;
```

### Update a Project
```sql
UPDATE projects 
SET title = 'New Title' 
WHERE id = 'project-uuid';
```

### Add New Skill
```sql
INSERT INTO skills (name, level, category, color)
VALUES ('Next.js', 92, 'Frontend', '#000000');
```

## 🆘 Troubleshooting

### Issue: "Missing Supabase environment variables"
- Check `.env` files exist (not just `.env.example`)
- Verify API keys are pasted correctly (no spaces)
- Restart your dev servers after updating .env

### Issue: "permission denied for table"
- Check RLS policies in Supabase Dashboard → Authentication → Policies
- Verify you're using correct key (anon for public, service for admin)

### Issue: Cannot see tables in Supabase
- Ensure `schema.sql` ran without errors
- Check SQL Editor logs for error messages
- Try running schema creation again

### Issue: Frontend can't connect
- Check browser console for errors
- Verify `REACT_APP_` prefix on all frontend env vars
- Restart React dev server after .env changes

## 📞 Support Resources

- [Supabase Docs](https://supabase.com/docs)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript/introduction)
- [Supabase Discord](https://discord.supabase.com)
- Database README: `database/README.md`

## ✨ Features Ready to Use

Once setup is complete, your portfolio will have:

- ✅ Dynamic project showcase
- ✅ Filterable by category
- ✅ Contact form with database storage
- ✅ Skills visualization
- ✅ Client testimonials
- ✅ Service listings
- ✅ Blog capability (future)
- ✅ Analytics tracking
- ✅ Configurable site settings

---

**Need help?** Check the `database/README.md` for detailed database documentation!
