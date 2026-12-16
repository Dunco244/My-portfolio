# Database Setup Guide for DK Portfolio

## Supabase Database Schema

This directory contains the database schema and seed data for your portfolio website using Supabase (PostgreSQL).

### 📋 Database Structure

The database includes the following tables:

1. **projects** - Store portfolio projects
2. **services** - Services you offer
3. **contact_messages** - Messages from contact form
4. **skills** - Your technical skills with proficiency levels
5. **testimonials** - Client testimonials/reviews
6. **blog_posts** - Blog articles (for future use)
7. **analytics** - Page view tracking
8. **site_settings** - Configurable site settings

### 🚀 Setup Instructions

#### Step 1: Access Supabase Dashboard

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Log in to your account
3. Select your project or create a new one

#### Step 2: Run Schema SQL

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire content of `schema.sql`
4. Paste it into the SQL editor
5. Click **Run** to execute
6. Wait for confirmation that all tables were created

#### Step 3: Run Seed Data (Optional)

1. Still in the **SQL Editor**, create another new query
2. Copy the entire content of `seed.sql`
3. Paste it into the SQL editor
4. Click **Run** to populate with sample data
5. You should see a verification count at the end

#### Step 4: Get Your Connection Details

1. Go to **Settings** → **API** in Supabase dashboard
2. Copy the following:
   - **Project URL**: Your Supabase URL (already have: https://hihvoycumabgveasolwp.supabase.co)
   - **anon/public key**: For client-side access
   - **service_role key**: For server-side operations (keep secret!)

#### Step 5: Update Environment Variables

Create/update your `.env` files:

**Backend (.env in root):**
```env
SUPABASE_URL=https://hihvoycumabgveasolwp.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_KEY=your_service_role_key_here
PORT=5000
```

**Frontend (frontend/.env):**
```env
REACT_APP_SUPABASE_URL=https://hihvoycumabgveasolwp.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_anon_key_here
REACT_APP_API_URL=http://localhost:5000/api
```

### 📊 Table Descriptions

#### Projects Table
Stores your portfolio projects with images, tech stack, and links.
- Auto-generates UUID
- Supports filtering by category
- Featured flag for highlighting best work
- JSON array for technologies

#### Services Table
Lists services you offer to clients.
- Icon name for UI rendering
- Technologies as JSON array
- Active/inactive flag
- Custom ordering

#### Contact Messages Table
Stores messages from contact form.
- Tracks read/replied status
- Captures IP and user agent for security
- Automatically timestamps messages

#### Skills Table
Your technical skills with proficiency levels.
- Level from 0-100
- Color codes for UI
- Category grouping
- Custom ordering

#### Testimonials Table
Client reviews and feedback.
- Rating from 1-5 stars
- Optional project reference
- Featured flag for homepage
- Client details with photo

### 🔐 Security (Row Level Security)

The schema includes RLS policies:

✅ **Public can:**
- Read all projects, services, skills, testimonials
- Read published blog posts
- Insert contact messages
- Insert analytics data

❌ **Public cannot:**
- Modify or delete any data
- Read unpublished blog posts
- Access admin functions

For admin operations, you'll need to:
1. Set up Supabase Authentication
2. Create admin user accounts
3. Add policies for authenticated users with admin role

### 📝 Sample Queries

**Get all projects by category:**
```sql
SELECT * FROM projects 
WHERE category = 'Full Stack' 
ORDER BY order_index;
```

**Get featured projects:**
```sql
SELECT * FROM projects 
WHERE featured = true 
ORDER BY order_index 
LIMIT 3;
```

**Get unread contact messages:**
```sql
SELECT * FROM contact_messages 
WHERE read = false 
ORDER BY created_at DESC;
```

**Get skills by category:**
```sql
SELECT * FROM skills 
WHERE category = 'Frontend' 
ORDER BY level DESC;
```

### 🔄 Updating Data

You can update data through:

1. **Supabase Dashboard** - Table Editor (manual updates)
2. **SQL Editor** - Run UPDATE/INSERT queries
3. **API** - Use Supabase client library in your app
4. **Admin Panel** - Build a custom admin interface (recommended)

### 📦 Installing Supabase Client

**For Backend:**
```bash
npm install @supabase/supabase-js
```

**For Frontend:**
```bash
cd frontend
npm install @supabase/supabase-js
```

### 🔗 Useful Links

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase Storage](https://supabase.com/docs/guides/storage) - For uploading images

### 💡 Next Steps

1. ✅ Run schema.sql in Supabase
2. ✅ Run seed.sql for sample data
3. ✅ Get API keys from Supabase
4. ✅ Update .env files
5. ⏭️ Install Supabase client libraries
6. ⏭️ Create Supabase service in backend
7. ⏭️ Update frontend to fetch data from Supabase
8. ⏭️ Set up image storage for project images
9. ⏭️ Build admin panel for content management

### 🆘 Troubleshooting

**Issue: "permission denied" errors**
- Check RLS policies are correctly set up
- Verify you're using the correct API key

**Issue: "relation does not exist" errors**
- Ensure schema.sql ran successfully
- Check table names match exactly (case-sensitive)

**Issue: Cannot insert data**
- Check RLS policies allow insertion
- Verify required fields are provided
- Check data types match schema

### 📧 Support

If you need help with database setup:
- Check Supabase docs
- Visit Supabase Discord community
- Review SQL execution logs in Supabase dashboard
