// =============================================
// KHADEEJAH NUHAA - BIOTECH PORTFOLIO
// Main JavaScript v1.0
// =============================================

// ---- Typing animation roles ----
const roles = [
  "Biotechnology Researcher",
  "ML & Bioinformatics Enthusiast",
  "Drug-Microbiome Analyst",
  "Healthcare Innovator",
  "Computational Biology Student"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
  const el = document.getElementById('typing-role');
  if (!el) return;
  
  const current = roles[roleIndex];
  
  if (isDeleting) {
    el.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    el.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }
  
  let delay = isDeleting ? 60 : 90;
  
  if (!isDeleting && charIndex === current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }
  
  setTimeout(typeRole, delay);
}

// ---- Custom Cursor ----
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  }
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  if (cursorFollower) {
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
  }
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .project-card, .glass-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor) { cursor.style.width = '20px'; cursor.style.height = '20px'; }
    if (cursorFollower) { cursorFollower.style.width = '50px'; cursorFollower.style.height = '50px'; cursorFollower.style.borderColor = 'rgba(16,185,129,0.8)'; }
  });
  el.addEventListener('mouseleave', () => {
    if (cursor) { cursor.style.width = '12px'; cursor.style.height = '12px'; }
    if (cursorFollower) { cursorFollower.style.width = '36px'; cursorFollower.style.height = '36px'; cursorFollower.style.borderColor = 'rgba(16,185,129,0.5)'; }
  });
});

// ---- Loading Screen ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
    
    // Start typing
    setTimeout(typeRole, 500);
    
    // Start counter animations
    startCounters();
  }, 2200);
});

// ---- Scroll Progress ----
const scrollBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = (scrollTop / docHeight) * 100;
  if (scrollBar) scrollBar.style.width = pct + '%';
  
  // Navbar
  const nav = document.getElementById('navbar');
  if (nav) {
    if (scrollTop > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  
  // Reveal elements
  revealOnScroll();
  
  // Active nav link
  updateActiveNav();
  
  // Skill bar animations
  animateSkillBars();
});

// ---- Scroll Reveal ----
function revealOnScroll() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  els.forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    const delay = el.dataset.delay || 0;
    if (rect.top < window.innerHeight * 0.88) {
      setTimeout(() => el.classList.add('visible'), delay);
    }
  });
}

// Initial reveal
setTimeout(revealOnScroll, 100);

// ---- Active Nav ----
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, #mobile-menu a');
  
  let current = '';
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 100 && rect.bottom >= 100) {
      current = section.id;
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// ---- Mobile Menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ---- Animated Counters ----
function startCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();
    
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      counter.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ---- Skill Bars ----
let skillBarsAnimated = false;
function animateSkillBars() {
  if (skillBarsAnimated) return;
  const skillSection = document.getElementById('skills');
  if (!skillSection) return;
  const rect = skillSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.8) {
    skillBarsAnimated = true;
    document.querySelectorAll('.skill-bar-fill').forEach((bar, i) => {
      setTimeout(() => bar.classList.add('animated'), i * 100);
    });
  }
}

// ---- tsParticles Molecular Background ----
(function initParticles() {
  if (typeof tsParticles === 'undefined') return;
  
  tsParticles.load("tsparticles", {
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    particles: {
      number: { value: 60, density: { enable: true, area: 1000 } },
      color: { value: ["#10b981", "#2dd4bf", "#34d399", "#6ee7b7"] },
      shape: {
        type: ["circle", "triangle"],
      },
      opacity: {
        value: 0.25,
        random: { enable: true, minimumValue: 0.05 },
        animation: { enable: true, speed: 0.8, minimumValue: 0.05, sync: false }
      },
      size: {
        value: { min: 1, max: 4 },
        random: true,
        animation: { enable: true, speed: 1.5, minimumValue: 0.5, sync: false }
      },
      links: {
        enable: true,
        distance: 140,
        color: "#10b981",
        opacity: 0.08,
        width: 1,
        triangles: { enable: false }
      },
      move: {
        enable: true,
        speed: 0.6,
        direction: "none",
        random: true,
        straight: false,
        outModes: { default: "bounce" }
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: "grab" },
        onClick: { enable: true, mode: "push" },
        resize: true
      },
      modes: {
        grab: { distance: 140, links: { opacity: 0.3 } },
        push: { quantity: 4 }
      }
    },
    detectRetina: true
  });
})();

// ---- DNA Helix SVG Animation ----
function createDNAHelix() {
  const container = document.getElementById('dna-helix');
  if (!container) return;
  
  const svg = container.querySelector('svg');
  if (!svg) return;
  
  const width = 80;
  const height = 500;
  const amplitude = 25;
  const periods = 4;
  const nodeCount = 28;
  
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);
  
  // Generate strand paths
  function strandPath(offset) {
    let d = '';
    for (let i = 0; i <= 100; i++) {
      const y = (i / 100) * height;
      const x = width / 2 + amplitude * Math.sin((i / 100) * periods * 2 * Math.PI + offset);
      if (i === 0) d += `M ${x} ${y}`;
      else d += ` L ${x} ${y}`;
    }
    return d;
  }
  
  // Strand 1
  const s1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  s1.setAttribute('d', strandPath(0));
  s1.setAttribute('stroke', '#10b981');
  s1.setAttribute('stroke-width', '2');
  s1.setAttribute('fill', 'none');
  s1.setAttribute('opacity', '0.8');
  svg.appendChild(s1);
  
  // Strand 2
  const s2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  s2.setAttribute('d', strandPath(Math.PI));
  s2.setAttribute('stroke', '#2dd4bf');
  s2.setAttribute('stroke-width', '2');
  s2.setAttribute('fill', 'none');
  s2.setAttribute('opacity', '0.8');
  svg.appendChild(s2);
  
  // Rungs (base pairs)
  const colors = ['#10b981', '#2dd4bf', '#34d399', '#6ee7b7'];
  for (let i = 0; i < nodeCount; i++) {
    const t = i / (nodeCount - 1);
    const y = t * height;
    const x1 = width / 2 + amplitude * Math.sin(t * periods * 2 * Math.PI);
    const x2 = width / 2 + amplitude * Math.sin(t * periods * 2 * Math.PI + Math.PI);
    
    // Rung line
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y);
    line.setAttribute('stroke', colors[i % colors.length]);
    line.setAttribute('stroke-width', '1');
    line.setAttribute('opacity', '0.3');
    svg.appendChild(line);
    
    // Node 1
    const n1 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    n1.setAttribute('cx', x1);
    n1.setAttribute('cy', y);
    n1.setAttribute('r', '3');
    n1.setAttribute('fill', colors[i % colors.length]);
    n1.setAttribute('opacity', '0.7');
    svg.appendChild(n1);
    
    // Node 2
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    n2.setAttribute('cx', x2);
    n2.setAttribute('cy', y);
    n2.setAttribute('r', '3');
    n2.setAttribute('fill', colors[(i + 2) % colors.length]);
    n2.setAttribute('opacity', '0.7');
    svg.appendChild(n2);
  }
  
  // Animate
  let animOffset = 0;
  function animateDNA() {
    animOffset += 0.015;
    s1.setAttribute('d', strandPath(animOffset));
    s2.setAttribute('d', strandPath(animOffset + Math.PI));
    
    const nodes = svg.querySelectorAll('circle, line');
    nodes.forEach((node, idx) => {
      const i = Math.floor(idx / 3);
      const t = i / (nodeCount - 1);
      const y = t * height;
      const x1 = width / 2 + amplitude * Math.sin(t * periods * 2 * Math.PI + animOffset);
      const x2 = width / 2 + amplitude * Math.sin(t * periods * 2 * Math.PI + Math.PI + animOffset);
      
      if (node.tagName === 'line') {
        node.setAttribute('x1', x1);
        node.setAttribute('x2', x2);
      } else if (idx % 3 === 1) {
        node.setAttribute('cx', x1);
      } else if (idx % 3 === 2) {
        node.setAttribute('cx', x2);
      }
    });
    
    requestAnimationFrame(animateDNA);
  }
  animateDNA();
}

// ---- Project Modal ----
const projectData = {
  1: {
    title: "ML Model for Drug-Microbiome Interaction Prediction",
    icon: "🧬",
    badge: "Top 9 Department",
    description: `A cutting-edge machine learning model developed using Python (Google Colab) to predict interactions between drugs and the human gut microbiome. This project sits at the intersection of computational biology and personalized medicine.`,
    methodology: [
      "Data collection from gut microbiome databases",
      "Feature engineering using molecular descriptors",
      "Model training with Python ML libraries",
      "Validation and prediction pipeline development"
    ],
    outcomes: [
      "Selected among Top 9 projects at department level",
      "Focused on personalized medicine applications",
      "Demonstrates capability for drug-microbiome interaction prediction"
    ],
    technologies: ["Python", "Google Colab", "Machine Learning", "Bioinformatics", "Data Analysis"],
    domain: "Healthcare & Computational Biology",
    status: "On-Going"
  },
  2: {
    title: "Image-based Breed Recognition for Cattle & Buffaloes of India",
    icon: "🐄",
    badge: "SIH Top 45 in REC",
    description: `An innovative computer vision project that uses image analysis to identify and classify cattle and buffalo breeds native to India. Shortlisted among the Top 45 teams within REC in the Smart India Hackathon (SIH) internal round.`,
    methodology: [
      "Image dataset collection of Indian cattle breeds",
      "Deep learning model for image classification",
      "Breed feature extraction and analysis",
      "Model evaluation and optimization"
    ],
    outcomes: [
      "Shortlisted in SIH Internal Hackathon (Top 45 teams in REC)",
      "Strong application in Agriculture and rural development",
      "Supports FoodTech and livestock management"
    ],
    technologies: ["Computer Vision", "Deep Learning", "Python", "Image Processing"],
    domain: "Agriculture, FoodTech & Rural Development",
    status: "On-Going"
  },
  3: {
    title: "App for Food Expiry Management",
    icon: "🥗",
    badge: "Sustainability",
    description: `A mobile application focused on improving sustainability by helping users track food expiry dates and manage resources efficiently. Addresses the global issue of food waste through smart technology.`,
    methodology: [
      "User research on food management habits",
      "App design for expiry tracking",
      "Notification system for expiry alerts",
      "Sustainability impact assessment"
    ],
    outcomes: [
      "Reduces household food waste",
      "Improves resource management",
      "Contributes to sustainable living goals"
    ],
    technologies: ["App Development", "UI/UX Design", "Sustainability Technology"],
    domain: "Sustainability & Food Technology",
    status: "On-Going"
  },
  4: {
    title: "Formulation & Development of Cosmetics from Raphanus Sativus Leaves",
    icon: "🌿",
    badge: "Poster at SRM",
    description: `A laboratory-based research project investigating the cosmetic potential of Raphanus Sativus (radish) leaves. This project combines traditional phytochemistry with modern cosmetic science, resulting in a poster presentation at SRM University's National Conference on Cosmetics & Cosmeceuticals.`,
    methodology: [
      "Extraction of bioactive compounds from Raphanus Sativus leaves",
      "Phytochemical screening and analysis",
      "Cosmetic formulation development",
      "Product characterization and testing"
    ],
    outcomes: [
      "Presented as Poster at SRM University",
      "National Conference on Cosmetics & Cosmeceuticals",
      "Demonstrates plant-based cosmetic innovation"
    ],
    technologies: ["Phytochemistry", "Cosmetic Formulation", "Laboratory Research", "Natural Product Chemistry"],
    domain: "Cosmetic Science & Phytochemistry",
    status: "Research Complete"
  }
};

function openModal(id) {
  const data = projectData[id];
  if (!data) return;
  
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');
  
  content.innerHTML = `
    <div class="modal-header">
      <div class="modal-title-row">
        <div class="modal-icon">${data.icon}</div>
        <div>
          <div class="modal-badge">${data.badge}</div>
          <h2 class="modal-title">${data.title}</h2>
          <div class="modal-domain">${data.domain}</div>
        </div>
      </div>
      <button class="modal-close" onclick="closeModal()" aria-label="Close">✕</button>
    </div>
    
    <div class="modal-body">
      <p class="modal-description">${data.description}</p>
      
      <div class="modal-status">
        <span class="modal-status-badge ${data.status === 'On-Going' ? 'status-active' : 'status-done'}">
          ${data.status === 'On-Going' ? '🔬 On-Going Research' : '✅ ' + data.status}
        </span>
      </div>
      
      <div class="modal-section">
        <h3 class="modal-section-title">⚗️ Methodology</h3>
        <ul class="modal-list">
          ${data.methodology.map(m => `<li>${m}</li>`).join('')}
        </ul>
      </div>
      
      <div class="modal-section">
        <h3 class="modal-section-title">🏆 Outcomes & Impact</h3>
        <ul class="modal-list outcome-list">
          ${data.outcomes.map(o => `<li>${o}</li>`).join('')}
        </ul>
      </div>
      
      <div class="modal-section">
        <h3 class="modal-section-title">🔧 Technologies & Methods</h3>
        <div class="modal-tags">
          ${data.technologies.map(t => `<span class="modal-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
  
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('project-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'project-modal') closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ---- Smooth scroll for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  });
});

// ---- Contact form handler ----
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = '✅ Message Sent!';
  btn.style.background = 'linear-gradient(135deg, #065f46, #0d9488)';
  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

// ---- Init on DOM load ----
document.addEventListener('DOMContentLoaded', () => {
  createDNAHelix();
  setTimeout(revealOnScroll, 200);
});
