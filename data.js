// Mock Data for the Portfolio

const DATA = {
  hero: {
    name: 'A7med Abde7hamid',
    title: "Hi, I'm",
    subtitle: 'Front-End Developer & AI Specialist',
    description: 'I craft beautiful, intelligent web experiences that merge cutting-edge technology with exceptional user interfaces.',
    profile_image: 'profile.jpg',
    cta_primary_text: 'View My Work',
    cta_primary_link: '#projects',
    cta_secondary_text: 'Get In Touch',
    cta_secondary_link: '#contact',
    cv_button_text: 'Download CV',
    cv_file: 'resume.pdf',
  },
  projects: [
    {
      id: 1,
      title: 'AI Interface Dashboard',
      description: 'A futuristic dashboard for managing AI models and visualizing data streams.',
      technologies: ['React', 'Tailwind', 'AI/ML', 'Data Viz'],
      image_url: 'images/projects/ai-interface.jpg',
      live_url: '#',
      github_url: '#',
      is_featured: true
    },
    {
      id: 2,
      title: 'Modern Web Dashboard',
      description: 'A comprehensive analytics dashboard with real-time updates and interactive charts.',
      technologies: ['React', 'TypeScript', 'Chart.js', 'Supabase'],
      image_url: 'images/projects/web-dashboard.jpg',
      live_url: '#',
      github_url: '#',
      is_featured: true
    },
    {
      id: 3,
      title: 'Responsive Design System',
      description: 'A scalable design system for enterprise applications with dark mode support.',
      technologies: ['CSS3', 'Tailwind', 'Storybook', 'Figma'],
      image_url: 'images/projects/responsive-design.jpg',
      live_url: '#',
      github_url: '#',
      is_featured: true
    },
    {
      id: 4,
      title: 'Design Gallery',
      description: 'A curated gallery of UI/UX design patterns and interactions.',
      technologies: ['React', 'Framer Motion', 'Grid'],
      image_url: 'images/projects/design-gallery.jpg',
      live_url: '#',
      github_url: '#',
      is_featured: false
    },
    {
      id: 5,
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration and inventory management.',
      technologies: ['Next.js', 'Stripe', 'MongoDB', 'Node.js'],
      image_url: 'images/projects/ecommerce-platform.jpg',
      live_url: '#',
      github_url: '#',
      is_featured: false
    },
    {
      id: 6,
      title: 'ML Model Trainer',
      description: 'Interactive web application for training and deploying machine learning models.',
      technologies: ['Python', 'TensorFlow', 'Flask', 'Docker'],
      image_url: 'images/projects/ml-trainer.jpg',
      live_url: '#',
      github_url: '#',
      is_featured: false
    }
  ],
  skills: [
    { id: 1, name: 'React.js', category: 'Frontend', proficiency: 95 },
    { id: 2, name: 'TypeScript', category: 'Frontend', proficiency: 90 },
    { id: 3, name: 'Tailwind CSS', category: 'Frontend', proficiency: 95 },
    { id: 4, name: 'Next.js', category: 'Frontend', proficiency: 85 },
    { id: 5, name: 'Machine Learning', category: 'AI/ML', proficiency: 80 },
    { id: 6, name: 'Python', category: 'AI/ML', proficiency: 85 },
    { id: 7, name: 'TensorFlow', category: 'AI/ML', proficiency: 75 },
    { id: 8, name: 'Git & GitHub', category: 'Tools', proficiency: 90 },
    { id: 9, name: 'Supabase', category: 'Tools', proficiency: 85 },
    { id: 10, name: 'Figma', category: 'Tools', proficiency: 80 }
  ],
  experiences: [
    { title: 'Front-End Developer', company: 'Freelance', period: '2022 - Present', desc: 'Building modern web applications using React, TypeScript, and TailwindCSS' },
    { title: 'AI Integration Specialist', company: 'Projects', period: '2023 - Present', desc: 'Integrating AI/ML models into web applications for enhanced user experiences' },
  ],
  education: [
    { degree: 'Computer Science Studies', school: 'University', period: '2020 - Present', desc: 'Focus on software engineering and artificial intelligence' },
  ],
  certificates: [
    { 
      id: 1, 
      name: 'Professional Achievement', 
      issuer: 'Industry Academy', 
      issue_date: '2024-01-15', 
      image_url: 'images/certificates/cert1.jpg',
      credential_url: '#'
    },
    { 
      id: 2, 
      name: 'Digital Transformation', 
      issuer: 'MIT Professional Education', 
      issue_date: '2024-03-10', 
      image_url: 'images/certificates/cert2.jpg',
      credential_url: '#'
    },
    { 
      id: 3, 
      name: 'Excellence Award', 
      issuer: 'Tech Institute', 
      issue_date: '2024-05-20', 
      image_url: 'images/certificates/cert3.jpg',
      credential_url: '#'
    }
  ],
  testimonials: [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart',
      image_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      content: 'Ahmed delivered exceptional work on our web application. His attention to detail and technical expertise exceeded our expectations.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Product Manager, InnovateCo',
      image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      content: 'Working with Ahmed was a great experience. He understood our requirements perfectly and delivered a stunning, responsive website.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Founder, DesignHub',
      image_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      content: 'Ahmed is a talented developer who brings creativity and professionalism to every project. Highly recommended!',
      rating: 5,
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'CTO, DataFlow',
      image_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      content: 'The AI integration Ahmed implemented for our platform was outstanding. He has deep knowledge of both frontend and AI technologies.',
      rating: 5,
    },
  ],
  socials: [
    { platform: 'tiktok', url: 'https://www.tiktok.com/@a7medweb?_r=1&_t=ZS-92WTIKdUhE2', label: 'TikTok' },
    { platform: 'youtube', url: 'https://youtube.com/@fikracode?si=0g8e45mYAX5arqZe', label: 'YouTube' },
    { platform: 'instagram', url: 'https://www.instagram.com/a7medabde7hamid?igsh=YWV3NGcxbGljYXE0', label: 'Instagram' },
    { platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61577086149880', label: 'Facebook' },
    { platform: 'linkedin', url: 'https://www.linkedin.com/in/ahmed-abdelhamid-611993393?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
    { platform: 'github', url: 'https://github.com/A7medAbde7hamid', label: 'GitHub' },
  ]
};