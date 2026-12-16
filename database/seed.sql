-- Seed Data for DK Portfolio
-- Run this after schema.sql to populate initial data

-- ============================================
-- SEED PROJECTS
-- ============================================
INSERT INTO projects (title, category, description, image_url, technologies, github_url, live_url, featured, order_index) VALUES
('E-Commerce Platform', 'Full Stack', 'A full-featured e-commerce platform with payment integration, user authentication, and admin dashboard.', 
 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop', 
 '["React", "Node.js", "MongoDB", "Stripe"]'::jsonb, 
 'https://github.com/dunkankibet', 'https://demo.dkportfolio.com', true, 1),

('Social Media Dashboard', 'Web App', 'Analytics dashboard for social media platforms with real-time data visualization and reporting.', 
 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop', 
 '["React", "D3.js", "Firebase"]'::jsonb, 
 'https://github.com/dunkankibet', 'https://demo.dkportfolio.com', true, 2),

('Fitness Tracking App', 'Mobile', 'Mobile application for tracking workouts, calories, and fitness goals with social features.', 
 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop', 
 '["React Native", "Redux", "Node.js"]'::jsonb, 
 'https://github.com/dunkankibet', 'https://demo.dkportfolio.com', false, 3),

('Restaurant Website', 'UI/UX', 'Modern restaurant website with online ordering, table reservations, and menu management.', 
 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop', 
 '["Figma", "React", "Tailwind"]'::jsonb, 
 'https://github.com/dunkankibet', 'https://demo.dkportfolio.com', false, 4),

('Task Management System', 'Full Stack', 'Collaborative task management tool with team features, real-time updates, and project tracking.', 
 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop', 
 '["Vue.js", "Express", "PostgreSQL"]'::jsonb, 
 'https://github.com/dunkankibet', 'https://demo.dkportfolio.com', false, 5),

('Weather Application', 'Web App', 'Weather forecast app with location-based data, interactive maps, and 7-day predictions.', 
 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop', 
 '["React", "Weather API", "Leaflet"]'::jsonb, 
 'https://github.com/dunkankibet', 'https://demo.dkportfolio.com', false, 6);

-- ============================================
-- SEED SERVICES
-- ============================================
INSERT INTO services (title, description, icon, technologies, order_index, active) VALUES
('Web Development', 'Creating responsive and dynamic websites using modern frameworks like React, Vue, and Angular with clean, maintainable code.', 
 'FaCode', '["React", "Vue.js", "Angular", "Next.js"]'::jsonb, 1, true),

('Mobile Development', 'Building cross-platform mobile applications with React Native and Flutter for iOS and Android platforms.', 
 'FaMobile', '["React Native", "Flutter", "iOS", "Android"]'::jsonb, 2, true),

('Backend Development', 'Developing robust server-side applications and RESTful APIs using Node.js, Express, and various databases.', 
 'FaServer', '["Node.js", "Express", "MongoDB", "PostgreSQL"]'::jsonb, 3, true),

('UI/UX Design', 'Designing intuitive and engaging user interfaces with focus on user experience, accessibility, and modern design principles.', 
 'FaPalette', '["Figma", "Adobe XD", "Sketch", "Photoshop"]'::jsonb, 4, true),

('Performance Optimization', 'Optimizing web applications for maximum speed and efficiency, ensuring fast load times and smooth user experience.', 
 'FaRocket', '["Lighthouse", "Webpack", "Vite", "CDN"]'::jsonb, 5, true),

('DevOps & Deployment', 'Setting up CI/CD pipelines, containerization, and cloud deployment for scalable and reliable applications.', 
 'FaCogs', '["Docker", "AWS", "Azure", "GitHub Actions"]'::jsonb, 6, true);

-- ============================================
-- SEED SKILLS
-- ============================================
INSERT INTO skills (name, level, category, color, order_index) VALUES
('React', 95, 'Frontend', '#61dafb', 1),
('Node.js', 90, 'Backend', '#68a063', 2),
('TypeScript', 88, 'Language', '#3178c6', 3),
('MongoDB', 85, 'Database', '#4db33d', 4),
('Python', 82, 'Language', '#3776ab', 5),
('UI/UX Design', 90, 'Design', '#ff61f6', 6),
('JavaScript', 95, 'Language', '#f7df1e', 7),
('Express.js', 88, 'Backend', '#000000', 8),
('PostgreSQL', 83, 'Database', '#336791', 9),
('Docker', 80, 'DevOps', '#2496ed', 10),
('AWS', 78, 'Cloud', '#ff9900', 11),
('Git', 92, 'Tools', '#f05032', 12);

-- ============================================
-- SEED TESTIMONIALS
-- ============================================
INSERT INTO testimonials (client_name, client_title, client_company, message, rating, featured, order_index) VALUES
('Sarah Johnson', 'CEO', 'TechStart Inc', 
 'Duncan delivered an outstanding e-commerce platform that exceeded our expectations. His attention to detail and technical expertise is remarkable.', 
 5, true, 1),

('Michael Chen', 'Product Manager', 'Digital Solutions', 
 'Working with Duncan was a pleasure. He understood our requirements perfectly and delivered a high-quality product on time.', 
 5, true, 2),

('Emily Rodriguez', 'Marketing Director', 'Creative Agency', 
 'The website Duncan built for us has significantly improved our online presence. Highly recommended!', 
 5, false, 3),

('James Wilson', 'Startup Founder', 'FitTrack', 
 'Duncan''s mobile app development skills are top-notch. Our fitness app has received excellent user feedback.', 
 5, false, 4);

-- ============================================
-- SEED SITE SETTINGS
-- ============================================
INSERT INTO site_settings (key, value, type, description) VALUES
('site_name', 'Duncan Kibet Portfolio', 'string', 'Website name'),
('site_tagline', 'Full Stack Developer & Designer', 'string', 'Main tagline'),
('email', 'kibetdan202@gmail.com', 'string', 'Contact email'),
('phone', '+254 718 010 222', 'string', 'Contact phone'),
('location', 'Nairobi & Kericho, Kenya', 'string', 'Location'),
('github_url', 'https://github.com/dunkankibet', 'string', 'GitHub profile URL'),
('linkedin_url', 'https://linkedin.com/in/dunkankibet', 'string', 'LinkedIn profile URL'),
('twitter_url', 'https://twitter.com/dunkankibet', 'string', 'Twitter profile URL'),
('years_experience', '5', 'number', 'Years of experience'),
('projects_completed', '50', 'number', 'Total projects completed'),
('happy_clients', '30', 'number', 'Number of happy clients'),
('resume_url', '/files/duncan_kibet_cv.pdf', 'string', 'CV/Resume download URL'),
('availability', 'true', 'boolean', 'Available for work'),
('meta_description', 'Duncan Kibet - Full Stack Developer specializing in React, Node.js, and modern web technologies. Building exceptional digital experiences.', 'string', 'SEO meta description'),
('meta_keywords', 'full stack developer, web developer, react developer, nodejs developer, portfolio', 'string', 'SEO keywords');

-- Verify data
SELECT 'Projects count:' as info, COUNT(*)::text as count FROM projects
UNION ALL
SELECT 'Services count:', COUNT(*)::text FROM services
UNION ALL
SELECT 'Skills count:', COUNT(*)::text FROM skills
UNION ALL
SELECT 'Testimonials count:', COUNT(*)::text FROM testimonials
UNION ALL
SELECT 'Site settings count:', COUNT(*)::text FROM site_settings;
