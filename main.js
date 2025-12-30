// Main JavaScript Logic

// --- State Management ---
const state = {
  isDark: true,
  currentRoute: 'home',
  projects: DATA.projects,
  skills: DATA.skills,
  certificates: DATA.certificates,
  testimonials: DATA.testimonials,
  socials: DATA.socials,
};

// --- DOM Elements ---
let app, themeToggle, mobileMenuBtn, mobileMenu, scrollProgress, backToTopBtn;

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  // Initialize DOM elements
  app = document.getElementById('app');
  themeToggle = document.getElementById('theme-toggle');
  mobileMenuBtn = document.getElementById('mobile-menu-btn');
  mobileMenu = document.getElementById('mobile-menu');
  scrollProgress = document.getElementById('scroll-progress');
  backToTopBtn = document.getElementById('back-to-top');
  
  initTheme();
  initCanvas();
  initRouter();
  initScrollSpy();
  initScrollProgress();
  initBackToTop();
  lucide.createIcons();
  
  // Mobile Menu Toggle
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenu.classList.contains('hidden') ? 'menu' : 'x';
    // Re-render icon
    mobileMenuBtn.innerHTML = `<i data-lucide="${icon}" class="w-6 h-6"></i>`;
    lucide.createIcons();
  });
});

window.closeMobileMenu = () => {
  mobileMenu.classList.add('hidden');
  mobileMenuBtn.innerHTML = `<i data-lucide="menu" class="w-6 h-6"></i>`;
  lucide.createIcons();
};

// --- Theme Logic ---
function initTheme() {
  if (!themeToggle) {
    themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
  }
  
  const savedTheme = localStorage.getItem('theme');
  state.isDark = savedTheme ? savedTheme === 'dark' : true;
  applyTheme();

  themeToggle.addEventListener('click', () => {
    state.isDark = !state.isDark;
    localStorage.setItem('theme', state.isDark ? 'dark' : 'light');
    applyTheme();
    // Update canvas colors if needed (handled in canvas loop)
  });
}

function applyTheme() {
  const html = document.documentElement;
  if (state.isDark) {
    html.classList.add('dark');
    html.classList.remove('light');
  } else {
    html.classList.add('light');
    html.classList.remove('dark');
  }
  // Update blob colors
  const blobs = document.querySelectorAll('.gradient-blob');
  if (state.isDark) {
    blobs[0].className = 'gradient-blob w-96 h-96 top-0 left-0 animate-float bg-cyan-500';
    blobs[1].className = 'gradient-blob w-80 h-80 bottom-20 right-10 animate-float-delayed bg-royal-600';
    blobs[2].className = 'gradient-blob w-64 h-64 top-1/2 left-1/3 animate-float bg-purple-500';
  } else {
    blobs[0].className = 'gradient-blob w-96 h-96 top-0 left-0 animate-float bg-cyan-300';
    blobs[1].className = 'gradient-blob w-80 h-80 bottom-20 right-10 animate-float-delayed bg-royal-300';
    blobs[2].className = 'gradient-blob w-64 h-64 top-1/2 left-1/3 animate-float bg-purple-300';
  }
}

// --- Router ---
function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  // Small delay to ensure DOM is fully ready
  setTimeout(() => {
    handleRoute(); // Initial load
  }, 0);
}

function handleRoute() {
  if (!app) {
    app = document.getElementById('app');
    if (!app) return; // If still not available, exit
  }
  
  const hash = window.location.hash.slice(1) || 'home';
  state.currentRoute = hash;
  
  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('data-page') === hash) {
      link.classList.add('text-[var(--primary)]', 'bg-[var(--bg-glass)]');
      link.classList.remove('text-[var(--text-secondary)]');
    } else {
      link.classList.remove('text-[var(--primary)]', 'bg-[var(--bg-glass)]');
      link.classList.add('text-[var(--text-secondary)]');
    }
  });

  // Render content
  app.innerHTML = '';
  window.scrollTo(0, 0);
  
  switch(hash) {
    case 'home': renderHome(); break;
    case 'about': renderAbout(); break;
    case 'projects': renderProjects(); break;
    case 'skills': renderSkills(); break;
    case 'certificates': renderCertificates(); break;
    case 'contact': renderContact(); break;
    default: renderHome();
  }
  
  lucide.createIcons();
  if (window.observeElements) observeElements(); // Re-attach observer
}

// --- Components ---

function createProjectCard(project) {
  return `
    <div class="glass-card overflow-hidden group transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-[var(--glow-color)] scroll-reveal">
      <div class="aspect-video bg-gradient-to-br from-cyan-500/20 to-royal-500/20 relative overflow-hidden">
        <img 
          src="${project.image_url}" 
          alt="${project.title}" 
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onerror="this.style.display='none'"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
        <div class="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
          <a href="${project.live_url}" target="_blank" class="btn-primary !py-2 !px-4 transform hover:scale-110 transition-transform text-sm">
            <i data-lucide="external-link" class="w-4 h-4 mr-2"></i> Live
          </a>
          <a href="${project.github_url}" target="_blank" class="btn-primary !py-2 !px-4 !bg-slate-700 transform hover:scale-110 transition-transform text-sm">
            <i data-lucide="github" class="w-4 h-4 mr-2"></i> Code
          </a>
        </div>
      </div>
      <div class="p-6 relative">
        <div class="absolute top-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] group-hover:w-full transition-all duration-500"></div>
        <h3 class="text-xl font-semibold mb-2 group-hover:text-[var(--primary)] transition-colors duration-300 text-[var(--text-primary)]">
          ${project.title}
        </h3>
        <p class="text-sm mb-4 line-clamp-2 text-[var(--text-secondary)]">
          ${project.description}
        </p>
        <div class="flex flex-wrap gap-2">
          ${project.technologies.map(tech => `
            <span class="text-xs px-3 py-1 rounded-full font-mono transition-all duration-300 hover:scale-105 bg-[var(--bg-glass)] text-[var(--primary)]">
              ${tech}
            </span>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// --- Page Renderers ---

function renderHome() {
  if (!app) {
    app = document.getElementById('app');
    if (!app) return;
  }
  
  if (!DATA || !DATA.hero) {
    console.error('DATA not loaded');
    return;
  }
  
  const hero = DATA.hero;
  const featuredProjects = state.projects.filter(p => p.is_featured).slice(0, 3);
  
  app.innerHTML = `
    <!-- Hero Section -->
    <section class="relative container mx-auto px-4 min-h-[90vh] flex items-center">
        <div class="relative z-10 grid lg:grid-cols-2 gap-12 items-center w-full">
            <div class="fade-in-up">
                <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card !p-2 !px-4 mb-6">
                    <i data-lucide="sparkles" class="w-4 h-4 text-[var(--primary)]"></i>
                    <span class="text-sm text-[var(--text-secondary)]">${hero.subtitle}</span>
                </div>
                
                <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight text-[var(--text-primary)]">
                    ${hero.title} <span class="bg-gradient-to-r from-cyan-500 to-royal-500 bg-clip-text text-transparent">${hero.name}</span>
                </h1>
                
                <p class="text-xl mb-8 max-w-2xl text-[var(--text-secondary)]">
                    ${hero.description}
                </p>
                
                <div class="flex flex-wrap gap-4 mb-8">
                    <a href="${hero.cta_primary_link}" class="btn-primary">
                        ${hero.cta_primary_text} <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
                    </a>
                    <a href="${hero.cta_secondary_link}" class="btn-primary !bg-transparent border-2 border-[var(--primary)] text-[var(--primary)] !text-[var(--primary)] hover:!bg-[var(--primary)] hover:!text-white">
                        ${hero.cta_secondary_text}
                    </a>
                    <a href="${hero.cv_file}" download class="btn-primary !bg-transparent border-2 border-[var(--accent)] text-[var(--accent)] !text-[var(--accent)] hover:!bg-[var(--accent)] hover:!text-white">
                        <i data-lucide="download" class="w-4 h-4 mr-2"></i> ${hero.cv_button_text}
                    </a>
                </div>

                <div class="flex items-center gap-6 text-sm text-[var(--text-secondary)]">
                    <div class="flex items-center gap-2">
                        <i data-lucide="eye" class="w-4 h-4 text-[var(--primary)]"></i>
                        <span>12,500+ Page Views</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <i data-lucide="code-2" class="w-4 h-4 text-[var(--primary)]"></i>
                        <span>${state.projects.length}+ Projects</span>
                    </div>
                </div>
            </div>

            <!-- Profile Image -->
            <div class="fade-in-up hidden lg:flex justify-center" style="animation-delay: 0.2s">
                <div class="relative">
                    <div class="absolute inset-0 -m-4 rounded-full border-2 border-cyan-500/20 animate-spin-slow"></div>
                    <div class="absolute inset-0 -m-8 rounded-full border border-royal-500/10"></div>
                    <div class="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-royal-500/20 rounded-full blur-2xl"></div>
                    
                    <div class="relative w-80 h-80 rounded-full overflow-hidden glass-card !p-1">
                        <img src="${hero.profile_image}" alt="${hero.name}" class="w-full h-full object-cover rounded-full">
                    </div>
                    
                    <div class="absolute -right-4 top-1/4 glass-card !p-3 animate-bounce-slow">
                        <i data-lucide="code-2" class="w-6 h-6 text-[var(--primary)]"></i>
                    </div>
                    <div class="absolute -left-4 bottom-1/4 glass-card !p-3 animate-bounce-slow" style="animation-delay: 0.5s">
                        <i data-lucide="brain" class="w-6 h-6 text-[var(--primary)]"></i>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="container mx-auto px-4 py-16">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 scroll-reveal">
            <div class="glass-card p-6 text-center">
                <div class="text-3xl font-bold text-[var(--primary)] mb-2">12,500+</div>
                <div class="text-sm text-[var(--text-secondary)]">Page Views</div>
            </div>
            <div class="glass-card p-6 text-center">
                <div class="text-3xl font-bold text-[var(--primary)] mb-2">${state.projects.length}+</div>
                <div class="text-sm text-[var(--text-secondary)]">Projects Completed</div>
            </div>
            <div class="glass-card p-6 text-center">
                <div class="text-3xl font-bold text-[var(--primary)] mb-2">3+</div>
                <div class="text-sm text-[var(--text-secondary)]">Years Experience</div>
            </div>
            <div class="glass-card p-6 text-center">
                <div class="text-3xl font-bold text-[var(--primary)] mb-2">50+</div>
                <div class="text-sm text-[var(--text-secondary)]">Happy Clients</div>
            </div>
        </div>
    </section>

    <!-- Featured Projects -->
    <section class="container mx-auto px-4 py-24">
        <div class="text-center mb-12 scroll-reveal">
            <h2 class="text-4xl font-bold mb-4 text-[var(--text-primary)]">My Work</h2>
            <p class="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">Here are some of my recent projects that showcase my skills in front-end development and AI integration.</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            ${featuredProjects.map(p => createProjectCard(p)).join('')}
        </div>
        <div class="text-center">
            <a href="#projects" class="btn-primary">
                View All Projects <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
            </a>
        </div>
    </section>

    <!-- Skills Ticker -->
    <section class="py-16 overflow-hidden">
        <div class="flex gap-8 animate-scroll whitespace-nowrap">
            ${[...state.skills, ...state.skills].map(s => `
                <div class="glass-card !p-4 flex items-center gap-3">
                    <i data-lucide="brain" class="w-5 h-5 text-[var(--primary)]"></i>
                    <span class="font-medium text-[var(--text-primary)]">${s.name}</span>
                </div>
            `).join('')}
        </div>
    </section>

    <!-- Testimonials -->
    <section class="container mx-auto px-4 py-24">
        <div class="text-center mb-12 scroll-reveal">
            <h2 class="text-4xl font-bold mb-4 text-[var(--text-primary)]">What Clients Say</h2>
            <p class="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">Hear from clients who have worked with me on various projects.</p>
        </div>
        <div id="testimonial-container" class="max-w-4xl mx-auto glass-card p-8 md:p-12 relative overflow-hidden scroll-reveal">
            <!-- Injected by RenderTestimonials logic -->
        </div>
    </section>

    <!-- Newsletter Section -->
    <section class="container mx-auto px-4 py-24">
        <div class="max-w-2xl mx-auto glass-card p-12 text-center scroll-reveal">
            <h3 class="text-3xl font-bold mb-4 text-[var(--text-primary)]">Stay Updated</h3>
            <p class="text-lg mb-8 text-[var(--text-secondary)]">Stay updated with my latest work and get insights into modern web development and AI integration.</p>
            <form onsubmit="handleNewsletterSubmit(event)" class="space-y-6">
                <div class="flex flex-col sm:flex-row gap-4">
                    <input 
                        type="email" 
                        placeholder="Enter your email address"
                        required
                        class="flex-1 px-6 py-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] focus:outline-none focus:border-[var(--primary)] transition-colors text-[var(--text-primary)] text-lg"
                    >
                    <button type="submit" class="btn-primary px-8 py-4 text-lg">
                        Subscribe <i data-lucide="arrow-right" class="w-5 h-5 ml-2"></i>
                    </button>
                </div>
                <p class="text-sm text-[var(--text-secondary)]">No spam, unsubscribe at any time.</p>
            </form>
        </div>
    </section>

    <!-- CTA -->
    <section class="container mx-auto px-4 py-24">
        <div class="glass-card p-12 text-center scroll-reveal-scale">
            <h2 class="text-3xl font-bold mb-4 text-[var(--text-primary)]">Let's Work Together</h2>
            <p class="mb-8 text-[var(--text-secondary)]">Have a project in mind? Let's create something amazing.</p>
            <a href="#contact" class="btn-primary">
                Start a Conversation <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
            </a>
        </div>
    </section>
  `;
  
  renderTestimonials();
}

function renderAbout() {
  const exp = DATA.experiences;
  const edu = DATA.education;
  
  app.innerHTML = `
    <div class="container mx-auto px-4 py-16">
      <h1 class="text-4xl md:text-5xl font-bold mb-8 fade-in-up text-[var(--text-primary)]">About Me</h1>
      
      <div class="grid lg:grid-cols-3 gap-8 mb-16">
        <div class="lg:col-span-2 glass-card p-8 fade-in-up" style="animation-delay: 0.1s">
          <h2 class="text-2xl font-semibold mb-4 text-[var(--text-primary)]">My Journey</h2>
          <p class="mb-4 text-[var(--text-secondary)]">
            I am a passionate Front-End Developer with expertise in React, TypeScript, and AI/ML integration. 
            My journey in tech started with a curiosity about how websites work, which evolved into a deep 
            passion for creating beautiful, performant web applications.
          </p>
          <p class="mb-6 text-[var(--text-secondary)]">
            Today, I specialize in building modern web experiences that blend cutting-edge technology with 
            exceptional user interfaces. My background in AI allows me to create intelligent applications 
            that provide unique value to users.
          </p>
          <a href="${DATA.hero.cv_file}" download class="btn-primary inline-flex items-center gap-2 transition-all hover:scale-105">
            <i data-lucide="download" class="w-4 h-4"></i> Download My Resume
          </a>
        </div>
        
        <div class="glass-card p-8 fade-in-up" style="animation-delay: 0.2s">
          <h3 class="text-xl font-semibold mb-4 text-[var(--text-primary)]">Quick Facts</h3>
          <div class="space-y-4 text-[var(--text-secondary)]">
            <div class="flex items-center gap-3">
              <i data-lucide="map-pin" class="w-5 h-5 text-[var(--primary)]"></i>
              <span>Based in Egypt</span>
            </div>
            <div class="flex items-center gap-3">
              <i data-lucide="briefcase" class="w-5 h-5 text-[var(--primary)]"></i>
              <span>3+ Years Experience</span>
            </div>
            <div class="flex items-center gap-3">
              <i data-lucide="award" class="w-5 h-5 text-[var(--primary)]"></i>
              <span>10+ Projects Completed</span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <div class="fade-in-up" style="animation-delay: 0.3s">
          <h2 class="text-2xl font-semibold mb-6 flex items-center gap-3 text-[var(--text-primary)]">
            <i data-lucide="briefcase" class="text-[var(--primary)]"></i> Experience
          </h2>
          <div class="space-y-4">
            ${exp.map(e => `
              <div class="glass-card p-6 scroll-reveal">
                <div class="flex justify-between items-start mb-2">
                  <h3 class="font-semibold text-[var(--text-primary)]">${e.title}</h3>
                  <span class="text-sm px-3 py-1 rounded-full bg-[var(--bg-glass)] text-[var(--primary)]">${e.period}</span>
                </div>
                <p class="text-sm mb-2 text-[var(--primary)]">${e.company}</p>
                <p class="text-sm text-[var(--text-secondary)]">${e.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="fade-in-up" style="animation-delay: 0.4s">
          <h2 class="text-2xl font-semibold mb-6 flex items-center gap-3 text-[var(--text-primary)]">
            <i data-lucide="graduation-cap" class="text-[var(--primary)]"></i> Education
          </h2>
          <div class="space-y-4">
             ${edu.map(e => `
              <div class="glass-card p-6 scroll-reveal">
                <div class="flex justify-between items-start mb-2">
                  <h3 class="font-semibold text-[var(--text-primary)]">${e.degree}</h3>
                  <span class="text-sm px-3 py-1 rounded-full bg-[var(--bg-glass)] text-[var(--primary)]">${e.period}</span>
                </div>
                <p class="text-sm mb-2 text-[var(--primary)]">${e.school}</p>
                <p class="text-sm text-[var(--text-secondary)]">${e.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderProjects() {
  const categories = ['All', ...new Set(state.projects.flatMap(p => p.technologies).slice(0, 5))];
  
  app.innerHTML = `
    <div class="container mx-auto px-4 py-16">
      <h1 class="text-4xl md:text-5xl font-bold mb-4 fade-in-up text-[var(--text-primary)]">My Projects</h1>
      <p class="text-lg mb-8 fade-in-up text-[var(--text-secondary)]" style="animation-delay: 0.1s">
        A collection of projects showcasing my skills in front-end development and AI integration.
      </p>

      <div class="flex flex-wrap gap-2 mb-12 fade-in-up" style="animation-delay: 0.2s" id="project-filters">
        <button class="px-4 py-2 rounded-full text-sm font-medium transition-all bg-[var(--primary)] text-white" data-filter="All">All Projects</button>
        ${categories.slice(1).map(cat => `
          <button class="px-4 py-2 rounded-full text-sm font-medium transition-all glass-card hover:bg-[var(--bg-glass-hover)] text-[var(--text-secondary)]" data-filter="${cat}">${cat}</button>
        `).join('')}
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8" id="projects-grid">
        ${state.projects.map(p => createProjectCard(p)).join('')}
      </div>
    </div>
  `;

  // Add filter logic
  const buttons = document.querySelectorAll('#project-filters button');
  const grid = document.getElementById('projects-grid');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update buttons
      buttons.forEach(b => {
        b.className = 'px-4 py-2 rounded-full text-sm font-medium transition-all glass-card hover:bg-[var(--bg-glass-hover)] text-[var(--text-secondary)]';
      });
      btn.className = 'px-4 py-2 rounded-full text-sm font-medium transition-all bg-[var(--primary)] text-white';
      
      const filter = btn.getAttribute('data-filter');
      const filtered = filter === 'All' 
        ? state.projects 
        : state.projects.filter(p => p.technologies.includes(filter));
      
      grid.innerHTML = filtered.map(p => createProjectCard(p)).join('');
      lucide.createIcons();
      if (window.observeElements) observeElements();
    });
  });
}

function renderSkills() {
  const grouped = state.skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});
  
  const categoryIcons = { 'Frontend': 'code-2', 'AI/ML': 'brain', 'Tools': 'wrench' };

  app.innerHTML = `
    <div class="container mx-auto px-4 py-16">
      <h1 class="text-4xl md:text-5xl font-bold mb-4 fade-in-up text-[var(--text-primary)]">Skills & Expertise</h1>
      <div class="grid md:grid-cols-2 gap-8 mb-16">
        ${Object.entries(grouped).map(([category, skills], i) => `
          <div class="glass-card p-8 fade-in-up" style="animation-delay: ${0.1 * i}s">
            <h2 class="text-xl font-semibold mb-6 flex items-center gap-3 text-[var(--text-primary)]">
              <i data-lucide="${categoryIcons[category] || 'code'}" class="text-[var(--primary)]"></i>
              ${category}
            </h2>
            ${skills.map(skill => `
              <div class="mb-4">
                <div class="flex justify-between mb-2">
                  <span class="font-medium text-[var(--text-primary)]">${skill.name}</span>
                  <span class="text-sm text-[var(--text-secondary)]">${skill.proficiency}%</span>
                </div>
                <div class="h-2 rounded-full bg-[var(--border-glass)]">
                  <div class="skill-bar" style="width: ${skill.proficiency}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCertificates() {
  app.innerHTML = `
    <div class="container mx-auto px-4 py-16">
      <h1 class="text-4xl md:text-5xl font-bold mb-4 fade-in-up text-[var(--text-primary)]">Certificates</h1>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${state.certificates.map((cert, i) => `
          <div class="glass-card p-6 fade-in-up hover:scale-105 transition-transform cursor-pointer" style="animation-delay: ${0.1 * i}s" onclick="openCertModal(${cert.id})">
            <img src="${cert.image_url}" alt="${cert.name}" class="w-full h-40 object-cover rounded-xl mb-4">
            <h3 class="text-xl font-semibold mb-2 text-[var(--text-primary)]">${cert.name}</h3>
            <p class="text-sm text-[var(--text-secondary)]">${cert.issuer} - ${cert.issue_date}</p>
          </div>
        `).join('')}
      </div>
    </div>
    <div id="cert-modal" class="fixed inset-0 z-[60] hidden items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <!-- Modal content injected -->
    </div>
  `;
}

window.openCertModal = (id) => {
  const cert = state.certificates.find(c => c.id === id);
  const modal = document.getElementById('cert-modal');
  modal.innerHTML = `
    <div class="glass-card max-w-2xl w-full p-8 relative animate-scale-in">
      <button onclick="document.getElementById('cert-modal').classList.add('hidden'); document.getElementById('cert-modal').classList.remove('flex')" class="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--bg-glass)]">
        <i data-lucide="x" class="w-6 h-6"></i>
      </button>
      <img src="${cert.image_url}" alt="${cert.name}" class="w-full rounded-xl mb-6">
      <h2 class="text-2xl font-bold mb-2 text-[var(--text-primary)]">${cert.name}</h2>
      <p class="mb-4 text-[var(--text-secondary)]">Issued by ${cert.issuer} on ${cert.issue_date}</p>
      ${cert.credential_url ? `
        <a href="${cert.credential_url}" target="_blank" class="btn-primary">
          Verify Credential <i data-lucide="external-link" class="w-4 h-4 ml-2"></i>
        </a>
      ` : ''}
    </div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
};

function renderContact() {
  app.innerHTML = `
    <div class="container mx-auto px-4 py-16">
      <h1 class="text-4xl md:text-5xl font-bold mb-4 fade-in-up text-[var(--text-primary)]">Get In Touch</h1>
      
      <div class="grid lg:grid-cols-2 gap-12">
        <div class="fade-in-up" style="animation-delay: 0.2s">
          <form onsubmit="handleContactSubmit(event)" class="glass-card p-8">
            <div class="mb-6">
              <label class="block text-sm font-medium mb-2 text-[var(--text-primary)]">Your Name</label>
              <input type="text" required class="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] focus:outline-none focus:border-[var(--primary)] transition-colors text-[var(--text-primary)]" placeholder="John Doe">
            </div>
            <div class="mb-6">
              <label class="block text-sm font-medium mb-2 text-[var(--text-primary)]">Email Address</label>
              <input type="email" required class="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] focus:outline-none focus:border-[var(--primary)] transition-colors text-[var(--text-primary)]" placeholder="john@example.com">
            </div>
            <div class="mb-6">
              <label class="block text-sm font-medium mb-2 text-[var(--text-primary)]">Message</label>
              <textarea required rows="5" class="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] focus:outline-none focus:border-[var(--primary)] transition-colors resize-none text-[var(--text-primary)]" placeholder="Tell me about your project..."></textarea>
            </div>
            <button type="submit" class="btn-primary w-full justify-center">
              Send Message <i data-lucide="send" class="w-4 h-4 ml-2"></i>
            </button>
          </form>
        </div>

        <div class="fade-in-up" style="animation-delay: 0.3s">
          <div class="glass-card p-8 mb-8">
            <h2 class="text-xl font-semibold mb-6 text-[var(--text-primary)]">Contact Information</h2>
            <div class="space-y-4">
              <a href="mailto:A7medAbde7hamid@gmail.com" class="flex items-center gap-4 p-4 rounded-xl hover:bg-[var(--bg-glass)] transition-colors">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center bg-[var(--bg-glass)]">
                  <i data-lucide="mail" class="w-6 h-6 text-[var(--primary)]"></i>
                </div>
                <div>
                  <p class="text-sm text-[var(--text-secondary)]">Email</p>
                  <p class="font-medium text-[var(--text-primary)]">A7medAbde7hamid@gmail.com</p>
                </div>
              </a>
            </div>
          </div>
          
          <div class="glass-card p-8">
            <h2 class="text-xl font-semibold mb-6 text-[var(--text-primary)]">Follow Me</h2>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-4">
              ${state.socials.map(s => `
                <a href="${s.url}" target="_blank" class="w-14 h-14 rounded-xl flex items-center justify-center transition-all hover:scale-110 bg-[var(--bg-glass)] text-[var(--primary)]" title="${s.label}">
                   ${getSocialIcon(s.platform)}
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function getSocialIcon(platform) {
  const icons = {
    'github': '<i data-lucide="github" class="w-6 h-6"></i>',
    'linkedin': '<i data-lucide="linkedin" class="w-6 h-6"></i>',
    'facebook': '<i data-lucide="facebook" class="w-6 h-6"></i>',
    'instagram': '<i data-lucide="instagram" class="w-6 h-6"></i>',
    'youtube': '<i data-lucide="youtube" class="w-6 h-6"></i>',
    'tiktok': '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>',
  };
  return icons[platform] || '<i data-lucide="link" class="w-6 h-6"></i>';
}

window.handleContactSubmit = (e) => {
  e.preventDefault();
  const form = e.target;
  form.innerHTML = `
    <div class="text-center py-12">
      <i data-lucide="check-circle" class="w-16 h-16 mx-auto mb-4 text-[var(--primary)]"></i>
      <h2 class="text-2xl font-bold mb-4 text-[var(--text-primary)]">Message Sent!</h2>
      <p class="text-[var(--text-secondary)]">Thank you for reaching out. I'll get back to you soon.</p>
    </div>
  `;
  lucide.createIcons();
};

window.handleNewsletterSubmit = (e) => {
  e.preventDefault();
  const form = e.target;
  form.innerHTML = `
    <div class="text-center py-8">
      <i data-lucide="check-circle" class="w-12 h-12 mx-auto mb-4 text-[var(--primary)]"></i>
      <h3 class="text-xl font-bold mb-2 text-[var(--text-primary)]">Subscribed!</h3>
      <p class="text-[var(--text-secondary)]">Thanks for subscribing to updates.</p>
    </div>
  `;
  lucide.createIcons();
};

// --- Testimonials Logic ---
let testimonialIndex = 0;
function renderTestimonials() {
  const container = document.getElementById('testimonial-container');
  if (!container) return;
  
  const t = state.testimonials[testimonialIndex];
  
  container.innerHTML = `
    <i data-lucide="quote" class="absolute top-4 left-4 opacity-10 w-20 h-20 text-[var(--primary)]"></i>
    <div class="relative z-10 fade-in">
        <div class="flex items-center gap-1 justify-center mb-6">
            ${Array(t.rating).fill(0).map(() => `<i data-lucide="star" class="w-5 h-5 fill-[var(--primary)] text-[var(--primary)]"></i>`).join('')}
        </div>
        <p class="text-lg md:text-xl text-center mb-8 leading-relaxed text-[var(--text-secondary)]">"${t.content}"</p>
        <div class="flex items-center justify-center gap-4">
            <img src="${t.image_url}" alt="${t.name}" class="w-14 h-14 rounded-full object-cover border-2 border-[var(--primary)]">
            <div class="text-left">
                <p class="font-semibold text-[var(--text-primary)]">${t.name}</p>
                <p class="text-sm text-[var(--text-secondary)]">${t.role}</p>
            </div>
        </div>
    </div>
    <div class="flex items-center justify-center gap-4 mt-8">
        <button onclick="changeTestimonial(-1)" class="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-glass)] border border-[var(--border-glass)] hover:scale-110 transition-transform">
            <i data-lucide="chevron-left" class="w-5 h-5 text-[var(--text-primary)]"></i>
        </button>
        <button onclick="changeTestimonial(1)" class="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-glass)] border border-[var(--border-glass)] hover:scale-110 transition-transform">
            <i data-lucide="chevron-right" class="w-5 h-5 text-[var(--text-primary)]"></i>
        </button>
    </div>
  `;
  lucide.createIcons();
}

window.changeTestimonial = (dir) => {
  testimonialIndex = (testimonialIndex + dir + state.testimonials.length) % state.testimonials.length;
  renderTestimonials();
};


// --- Background Animation (Canvas) ---
function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }
  
  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor(window.innerWidth * 0.03), 60);
    for(let i=0; i<count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        color: Math.random() * 60 + 200, // Hue
        alpha: Math.random() * 0.5 + 0.2
      });
    }
  }
  
  function animate() {
    // Gradient Background
    const time = Date.now() * 0.0001;
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    
    if(state.isDark) {
      gradient.addColorStop(0, `hsla(${220 + Math.sin(time)*20}, 60%, 8%, 1)`);
      gradient.addColorStop(1, `hsla(${260 + Math.cos(time)*20}, 50%, 12%, 1)`);
    } else {
       gradient.addColorStop(0, `hsla(${210 + Math.sin(time)*10}, 30%, 97%, 1)`);
       gradient.addColorStop(1, `hsla(${200 + Math.sin(time*1.5)*10}, 35%, 96%, 1)`);
    }
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw Particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI*2);
      ctx.fillStyle = `hsla(${p.color}, ${state.isDark ? '70%' : '60%'}, ${state.isDark ? '60%' : '45%'}, ${p.alpha})`;
      ctx.fill();
      
      p.x += p.vx;
      p.y += p.vy;
      
      if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if(p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
    
    // Connections
    const maxDist = 120;
    particles.forEach((p, i) => {
      for(let j=i+1; j<particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if(dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          const alpha = (1 - dist/maxDist) * (state.isDark ? 0.15 : 0.1);
          ctx.strokeStyle = state.isDark 
            ? `rgba(100, 150, 255, ${alpha})`
            : `rgba(8, 145, 178, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });
    
    requestAnimationFrame(animate);
  }
  
  window.addEventListener('resize', resize);
  resize();
  animate();
}

// --- Utilities ---

function initScrollSpy() {
  // Intersection Observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  
  window.observeElements = () => {
    document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale').forEach(el => observer.observe(el));
  };
}

function initScrollProgress() {
  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('scroll-progress').style.width = scrolled + "%";
    
    // Back to top
    if(winScroll > 500) {
      document.getElementById('back-to-top').classList.remove('opacity-0', 'translate-y-10');
    } else {
      document.getElementById('back-to-top').classList.add('opacity-0', 'translate-y-10');
    }
  });
}

function initBackToTop() {
  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
// --- Loader ---
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  setTimeout(() => {
    loader.classList.add('opacity-0', 'pointer-events-none');
  }, 800);
});