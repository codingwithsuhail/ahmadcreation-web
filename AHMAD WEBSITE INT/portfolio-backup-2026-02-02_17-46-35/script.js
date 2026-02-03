// DOM Elements
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');
const projectLinks = document.querySelectorAll('.project-link');
const contactForm = document.querySelector('.contact-form');

// Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const bars = navToggle.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        if (navMenu.classList.contains('active')) {
            if (index === 0) bar.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            if (index === 1) bar.style.opacity = '0';
            if (index === 2) bar.style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        }
    });
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        
        // Reset hamburger menu
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Project data
const projectData = {
    aiportfolio: {
        title: 'AI-Powered Portfolio Website',
        description: 'Major project 2024 - An intelligent portfolio website that leverages artificial intelligence to provide personalized content recommendations, automated content generation, and adaptive user experiences based on visitor behavior and preferences.',
        features: [
            'AI-driven content personalization and recommendations',
            'Automated portfolio content generation using GPT models',
            'Visitor behavior analysis and adaptive UI',
            'Intelligent project matching based on user interests',
            'AI-powered chatbot for instant visitor assistance',
            'Dynamic skill assessment and career recommendations',
            'Predictive analytics for portfolio optimization',
            'Natural language processing for search and filtering'
        ],
        technologies: ['AI/ML', 'React', 'Python', 'TensorFlow', 'OpenAI API', 'Node.js', 'MongoDB', 'Express'],
        challenges: 'Integrating multiple AI models while maintaining real-time performance and ensuring data privacy. The main challenge was creating a seamless user experience that felt natural rather than robotic.',
        outcome: 'Achieved 95% user satisfaction with personalized content recommendations and 40% increase in visitor engagement time. Selected as best major project of 2024.',
        github: 'https://github.com/ahmadcreation/ai-powered-portfolio',
        live: 'https://ai-portfolio.example.com'
    },
    ecommerce: {
        title: 'E-commerce Website',
        description: 'A comprehensive online shopping platform featuring product catalogs, shopping cart functionality, secure payment processing, user authentication, and an admin dashboard for inventory management.',
        features: [
            'Product catalog with advanced search and filtering',
            'Secure payment integration with Stripe API',
            'User authentication and profile management',
            'Shopping cart with wishlist functionality',
            'Order tracking and notification system',
            'Admin dashboard for inventory and sales analytics',
            'Responsive design for mobile and desktop',
            'SEO optimized product pages'
        ],
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express', 'JWT', 'Redux'],
        challenges: 'Implementing real-time inventory updates and ensuring secure payment processing required careful architecture planning and extensive testing.',
        outcome: 'Successfully launched with 500+ products and processing 100+ orders daily with 99.9% uptime.',
        github: 'https://github.com/ahmadcreation/ecommerce-website',
        live: 'https://ecommerce-demo.example.com'
    },
    social: {
        title: 'Social Media Dashboard',
        description: 'A powerful social media management platform that allows users to manage multiple accounts, schedule posts, analyze performance, and engage with their audience from a single interface.',
        features: [
            'Multi-platform social media integration',
            'Content scheduling and automation',
            'Real-time analytics and reporting',
            'Engagement tracking and monitoring',
            'Team collaboration features',
            'Content calendar with drag-and-drop',
            'AI-powered post suggestions',
            'Custom branding and white-label options'
        ],
        technologies: ['Vue.js', 'Firebase', 'Chart.js', 'Tailwind CSS', 'Node.js', 'Twitter API', 'Facebook API'],
        challenges: 'Handling multiple API integrations and real-time data synchronization across different social media platforms.',
        outcome: 'Helped 200+ businesses increase their social media engagement by an average of 45%.',
        github: 'https://github.com/ahmadcreation/social-media-dashboard',
        live: 'https://social-dashboard.example.com'
    },
    taskmanager: {
        title: 'Task Management System',
        description: 'A collaborative project management tool designed for teams to organize tasks, track progress, and communicate effectively with real-time updates and intuitive drag-and-drop functionality.',
        features: [
            'Real-time collaboration and updates',
            'Drag-and-drop task management',
            'Team communication and chat',
            'Project timelines and Gantt charts',
            'File sharing and document management',
            'Time tracking and productivity analytics',
            'Custom workflows and automation',
            'Mobile app for on-the-go management'
        ],
        technologies: ['Angular', 'Express', 'PostgreSQL', 'Socket.io', 'Docker', 'TypeScript', 'NgRx'],
        challenges: 'Implementing real-time synchronization across multiple users while maintaining data consistency and performance.',
        outcome: 'Adopted by 50+ companies with 1000+ daily active users and 99.5% satisfaction rate.',
        github: 'https://github.com/ahmadcreation/task-management-system',
        live: 'https://taskmanager.example.com'
    },
    weather: {
        title: 'Weather Forecast App',
        description: 'A beautiful and intuitive weather application that provides accurate forecasts, interactive weather maps, severe weather alerts, and personalized weather insights based on user location.',
        features: [
            'Location-based weather forecasts',
            'Interactive weather maps with layers',
            'Severe weather alerts and notifications',
            '7-day and hourly forecasts',
            'Air quality and UV index information',
            'Weather history and trends',
            'Multiple location support',
            'Offline mode with cached data'
        ],
        technologies: ['JavaScript', 'Weather API', 'Geolocation API', 'CSS3', 'Chart.js', 'PWA', 'Service Workers'],
        challenges: 'Optimizing performance for real-time weather data updates and ensuring accuracy across different geographical locations.',
        outcome: 'Serving 10,000+ daily users with 4.8-star rating on app stores.',
        github: 'https://github.com/ahmadcreation/weather-app',
        live: 'https://weather-app.example.com'
    },
    blog: {
        title: 'Blog Platform',
        description: 'A modern blogging platform with a rich text editor, SEO optimization, content management system, and social sharing features designed for content creators and digital publishers.',
        features: [
            'Rich text editor with markdown support',
            'SEO optimization tools and analytics',
            'Content scheduling and automation',
            'Multi-author collaboration',
            'Social media integration and sharing',
            'Comment system with moderation',
            'Email newsletter integration',
            'Performance analytics and insights'
        ],
        technologies: ['Next.js', 'Markdown', 'SEO', 'CMS', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        challenges: 'Implementing SEO best practices and optimizing page load speed for content-heavy pages.',
        outcome: 'Hosted 500+ blogs with 2M+ monthly visitors and average page load time under 2 seconds.',
        github: 'https://github.com/ahmadcreation/blog-platform',
        live: 'https://blog-platform.example.com'
    },
    portfolio: {
        title: 'Portfolio Template',
        description: 'A stunning, responsive portfolio template featuring multiple layout options, dark mode support, smooth animations, and customizable sections perfect for developers, designers, and creative professionals.',
        features: [
            'Multiple layout options and themes',
            'Dark/light mode toggle',
            'Smooth animations and transitions',
            'Fully responsive design',
            'SEO optimized structure',
            'Contact form with validation',
            'Social media integration',
            'Easy customization and deployment'
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'SEO', 'Animation', 'Git'],
        challenges: 'Creating a flexible template that works across different industries while maintaining performance and accessibility.',
        outcome: 'Downloaded 10,000+ times and used by professionals in 50+ countries.',
        github: 'https://github.com/ahmadcreation/portfolio-template',
        live: 'https://portfolio-template.example.com'
    }
};

// Open project modal
projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = link.dataset.project;
        const project = projectData[projectId];
        
        if (project) {
            modalBody.innerHTML = `
                <h2>${project.title}</h2>
                <p class="project-description">${project.description}</p>
                
                <div class="project-section">
                    <h3>Key Features</h3>
                    <ul class="feature-list">
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="project-section">
                    <h3>Technologies Used</h3>
                    <div class="tech-tags">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
                
                <div class="project-section">
                    <h3>Challenges & Solutions</h3>
                    <p>${project.challenges}</p>
                </div>
                
                <div class="project-section">
                    <h3>Outcome</h3>
                    <p>${project.outcome}</p>
                </div>
                
                <div class="project-links">
                    <a href="${project.github}" class="btn btn-secondary" target="_blank">
                        <i class="fab fa-github"></i> View Code
                    </a>
                    <a href="${project.live}" class="btn btn-primary" target="_blank">
                        <i class="fas fa-external-link-alt"></i> Live Demo
                    </a>
                </div>
            `;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Contact form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Simple validation
    if (!name || !email || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    contactForm.reset();
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #6366f1, #8b5cf6)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.glass-card, .hero-title, .hero-subtitle, .hero-description');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Animate skill bars when they come into view
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 200);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => skillObserver.observe(bar));
});

// Parallax effect for floating shapes
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.floating-shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    // Disabled typing animation as it breaks HTML tags
    // The text will display immediately with proper styling
});

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Particle System
    new ParticleSystem();
    
    // 3D Card Effects
    new Card3DEffect();
    
    // Skills Typing Animation
    new SkillsTypingAnimation();
    
    // Animated Progress Bars
    new AnimatedProgressBars();
    
    // Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
        });
    });
});

// Add hover effect to project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Download CV functionality
document.querySelectorAll('.btn-secondary').forEach(btn => {
    if (btn.textContent.includes('Download CV')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('CV download started!', 'success');
            // In a real implementation, this would trigger a file download
            setTimeout(() => {
                const link = document.createElement('a');
                link.href = '#'; // Replace with actual CV file path
                link.download = 'Tyrone_Brooks_CV.pdf';
                link.click();
            }, 1000);
        });
    }
});
