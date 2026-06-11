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
  
  tsParticles.load("particles-canvas", {
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    particles: {
      number: { value: 60, density: { enable: true, value_area: 1000 } },
      color: { value: ["#10b981", "#2dd4bf", "#818cf8"] },
      links: {
        color: "#10b981",
        distance: 150,
        enable: true,
        opacity: 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        random: true,
        straight: false,
        outModes: { default: "bounce" }
      },
      size: {
        value: 3,
        random: true
      },
      opacity: {
        value: 0.5,
        random: true
      }
    },
    interactivity: {
      detectsOn: "canvas",
      events: {
        onHover: { enable: true, mode: "grab" },
        resize: true
      },
      modes: {
        grab: { distance: 200, links: { opacity: 0.5 } }
      }
    },
    retina_detect: true
  });
})();
