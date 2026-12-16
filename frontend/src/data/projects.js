// Real project data for DK Portfolio

export const projectsData = [
  {
    id: 1,
    title: 'MzuriTech E-Commerce',
    category: 'Full Stack',
    description: 'A comprehensive e-commerce platform for electronics and computers. Features include product catalog, shopping cart, search functionality, user authentication, and admin dashboard for inventory management.',
    image: '/images/projects/mzuritech.png',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
    github: 'https://github.com/Dunco244/MzuriTechrepo',
    live: 'https://mzuritech.pages.dev',
    features: [
      'Product catalog with categories',
      'Advanced search and filtering',
      'Shopping cart and checkout',
      'User authentication',
      'Admin dashboard',
      'Responsive design'
    ],
    challenges: 'Implementing secure payment integration and optimizing product search performance.',
    results: 'Successfully launched with 1000+ products and handling multiple daily transactions.'
  },
  {
    id: 2,
    title: 'Eden Farm website',
    category: 'Web App',
    description: 'Farm-to-table online ordering platform connecting local farmers with customers. Features real-time inventory, location-based delivery, order tracking, and farmer dashboard.',
    image: '/images/projects/eden-farm.png',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Supabase', 'Google Maps API'],
    github: 'https://github.com/Dunco244/eden-farm',
    live: 'https://eden-farm-frontend.onrender.com',
    features: [
      'Fresh produce catalog',
      'Location-based search',
      'Real-time order tracking',
      'Farmer dashboard',
      'Mobile responsive',
      'Payment integration'
    ],
    challenges: 'Integrating location services and managing real-time inventory updates.',
    results: 'Connected 50+ local farmers with customers, processing orders daily from Bomet County.'
  },
  {
    id: 3,
    title: 'Litein Municipal Board',
    category: 'Web App',
    description: 'Government civic engagement platform for reporting issues and grievances. Citizens can report problems, track resolution progress, access services online, and stay informed about local governance.',
    image: '/images/projects/litein-municipal.png',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Express', 'Material-UI'],
    github: 'https://github.com/Dunco244/MY-PROJECT',
    live: 'https://litein-municipal.pages.dev',
    features: [
      '24/7 issue reporting',
      'Real-time tracking',
      'Staff login portal',
      'Emergency services (999/112)',
      'Multi-category grievances',
      'Status updates'
    ],
    challenges: 'Building a secure system for government data while ensuring accessibility for all citizens.',
    results: 'Improved citizen engagement with 200+ issues reported and tracked monthly.'
  },
  {
    id: 4,
    title: 'MzuriTech E-Commerce v2 ',
    category: 'Full Stack',
    description: 'Enhanced version of the e-commerce platform with improved performance, better UI/UX, and additional features including wishlist, product reviews, and advanced analytics.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop',  // Change to '/images/projects/mzuritech-v2.png' after adding screenshot
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Redux'],
    github: 'https://github.com/Dunco244/MZURITECH-V2',
    live: 'https://mzuritech.pages.dev',
    features: [
      'Enhanced product catalog',
      'Customer reviews and ratings',
      'Wishlist functionality',
      'Order history tracking',
      'Advanced analytics dashboard',
      'Improved mobile experience'
    ],
    challenges: 'Migrating existing data and maintaining backward compatibility while adding new features.',
    results: 'Improved user engagement by 40% with new features and better performance.'
  },
  {
    id: 5,
    title: 'Restaurant Management System',
    category: 'Web App',
    description: 'Complete restaurant management solution with table reservations, menu management, order processing, and staff coordination.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop',  // Change to '/images/projects/novex-restaurant.png' after adding screenshot
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    github: 'https://github.com/Dunco244/Novex-restaurant',
    live: '#',
    features: [
      'Online table reservations',
      'Digital menu management',
      'Real-time order tracking',
      'Staff coordination',
      'Kitchen display system',
      'Customer feedback system'
    ],
    challenges: 'Implementing real-time communication between kitchen, waitstaff, and management.',
    results: 'Streamlined restaurant operations and improved customer satisfaction.'
  },
  {
    id: 6,
    title: 'other websites',
    category: 'Full Stack',
    description: 'Modern, responsive portfolio website showcasing projects and skills. Features include contact form with email notifications, database integration, animations, and admin capabilities.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',  // Change to '/images/projects/portfolio.png' after adding screenshot
    technologies: ['React', 'Node.js', 'Express', 'Supabase', 'Framer Motion'],
    github: 'https://github.com/Dunco244/portfolio',
    live: '#',
    features: [
      'Animated UI with Framer Motion',
      'Contact form with email notifications',
      'Database integration (Supabase)',
      'Responsive design',
      'Project showcase',
      'SEO optimized'
    ],
    challenges: 'Creating smooth animations while maintaining performance and implementing reliable email notifications.',
    results: 'Professional portfolio showcasing skills and projects with functional contact system.'
  }
];

// Project categories
export const categories = ['All', 'Full Stack', 'Web App', 'Mobile', 'UI/UX'];

// Get projects by category
export const getProjectsByCategory = (category) => {
  if (category === 'All') return projectsData;
  return projectsData.filter(project => project.category === category);
};

// Get featured projects
export const getFeaturedProjects = (limit = 3) => {
  return projectsData.slice(0, limit);
};

// Get project by ID
export const getProjectById = (id) => {
  return projectsData.find(project => project.id === parseInt(id));
};
